import { createUIMessageStream, createUIMessageStreamResponse, type UIMessage } from 'ai'
import type { HealthData } from '@/lib/health-context'
import { detectEmergency, runTriage, urgencyForLevel, type UrgencyLevel } from '@/lib/triage-engine'

/** Fonte de texto da IA: recebe um sinal de cancelamento e devolve os pedaços. */
export type TextSource = (signal: AbortSignal) => AsyncIterable<string>

// ---------------------------------------------------------------------------
// Validação do pedido
// ---------------------------------------------------------------------------

const MAX_MESSAGES = 60
const MAX_MESSAGE_CHARS = 4000
const MAX_FIELD_CHARS = 300

const HEALTH_FIELDS = [
  'age', 'sex', 'height', 'weight', 'temperature', 'systolic',
  'diastolic', 'heartRate', 'allergies', 'conditions', 'medications',
] as const satisfies ReadonlyArray<keyof HealthData>

export type ChatRequest = { messages: UIMessage[]; healthData: HealthData | null }

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Valida e limpa o corpo do POST. Devolve `null` se o pedido for inválido. */
export function parseChatBody(body: unknown): ChatRequest | null {
  if (!isObject(body) || !Array.isArray(body.messages)) return null
  if (body.messages.length === 0 || body.messages.length > MAX_MESSAGES) return null

  const messages: UIMessage[] = []
  for (const [i, raw] of body.messages.entries()) {
    if (!isObject(raw) || !Array.isArray(raw.parts)) return null
    // Só papéis de conversa: um "system" vindo do cliente reescreveria as regras.
    if (raw.role !== 'user' && raw.role !== 'assistant') return null

    const text = raw.parts
      .filter((p): p is { type: 'text'; text: string } =>
        isObject(p) && p.type === 'text' && typeof p.text === 'string')
      .map((p) => p.text)
      .join('')
    if (raw.role === 'user' && text.length > MAX_MESSAGE_CHARS) return null
    if (!text.trim()) {
      if (raw.role === 'user') return null
      continue // resposta do assistente interrompida antes de ter texto
    }
    messages.push({ id: String(raw.id ?? i), role: raw.role, parts: [{ type: 'text', text }] })
  }
  if (messages.at(-1)?.role !== 'user') return null

  return { messages, healthData: parseHealthData(body.healthData) }
}

function parseHealthData(raw: unknown): HealthData | null {
  if (!isObject(raw)) return null
  const data: HealthData = {}
  for (const field of HEALTH_FIELDS) {
    const value = raw[field]
    if (typeof value === 'string' && value.trim()) data[field] = value.trim().slice(0, MAX_FIELD_CHARS)
  }
  return Object.keys(data).length > 0 ? data : null
}

// ---------------------------------------------------------------------------
// Marca de urgência — a IA termina a orientação com `[[urgencia:N]]`
// ---------------------------------------------------------------------------

const COMPLETE_MARK = /^\[\[\s*urg[eê]ncia\s*:\s*([123])\s*\]\]/i
/** Começo que ainda pode virar uma marca quando chegar o resto. */
const PARTIAL_MARK = /^\[(?:\[[^\[\]]{0,20}\]?)?$/

/** Separa a marca de urgência do texto, mesmo que ela chegue em pedaços. */
function createMarkReader() {
  let buffer = ''
  let level: UrgencyLevel | undefined

  function read(delta: string, final: boolean): string {
    buffer += delta
    let out = ''
    while (buffer) {
      const start = buffer.indexOf('[')
      if (start === -1) {
        out += buffer
        buffer = ''
        break
      }
      out += buffer.slice(0, start)
      buffer = buffer.slice(start)

      const mark = buffer.match(COMPLETE_MARK)
      if (mark) {
        level = Number(mark[1]) as UrgencyLevel
        buffer = buffer.slice(mark[0].length)
      } else if (!final && PARTIAL_MARK.test(buffer)) {
        break // espera o próximo pedaço
      } else {
        out += '['
        buffer = buffer.slice(1)
      }
    }
    return out
  }

  return { push: (d: string) => read(d, false), end: () => read('', true), level: () => level }
}

// ---------------------------------------------------------------------------
// Resposta
// ---------------------------------------------------------------------------

type ChatResponseOptions = {
  messages: UIMessage[]
  signal: AbortSignal
  /** IAs em ordem de preferência. Vazio (sem chave): responde só com o motor local. */
  sources: TextSource[]
  /** Espera máxima pelo primeiro texto de cada IA antes de passar para a próxima. */
  firstChunkTimeoutMs?: number
  /** Ritmo de "digitação" do motor local. */
  typingDelayMs?: number
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Responde a uma mensagem do chat, nesta ordem:
 * 1. sinal de emergência → orientação imediata, sem esperar a IA;
 * 2. IA, na ordem de `sources`: a próxima entra se a anterior falhar, demorar ou
 *    não devolver texto;
 * 3. se nenhuma responder → motor de triagem local.
 */
export function chatResponse({
  messages,
  signal,
  sources,
  firstChunkTimeoutMs = 7_000,
  typingDelayMs = 12,
}: ChatResponseOptions): Response {
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      const id = 'triage-text'
      let started = false
      const write = (delta: string) => {
        if (!delta) return
        if (!started) writer.write({ type: 'text-start', id })
        started = true
        writer.write({ type: 'text-delta', id, delta })
      }
      const end = () => started && writer.write({ type: 'text-end', id })

      const lastText = messages.at(-1)!.parts.map((p) => (p.type === 'text' ? p.text : '')).join(' ')
      const emergency = detectEmergency(lastText)
      if (emergency) {
        write(emergency.text)
        end()
        writer.write({ type: 'data-urgency', data: emergency.urgency })
        return
      }

      for (const source of sources) {
        const reader = createMarkReader()
        const timeout = new AbortController()
        const timer = setTimeout(() => timeout.abort(new Error('tempo esgotado')), firstChunkTimeoutMs)
        let failure: unknown
        try {
          for await (const delta of source(AbortSignal.any([signal, timeout.signal]))) {
            clearTimeout(timer)
            write(reader.push(delta))
          }
          write(reader.end())
        } catch (error) {
          failure = error
        } finally {
          clearTimeout(timer)
        }
        if (signal.aborted) return
        if (failure) console.error('[chat] falha na IA:', failure instanceof Error ? failure.message : failure)

        if (started) {
          if (failure) write('\n\n_A resposta foi interrompida. Envie sua mensagem de novo para continuar._')
          end()
          const level = reader.level()
          if (level) writer.write({ type: 'data-urgency', data: urgencyForLevel(level) })
          return
        }
      }

      const local = runTriage(messages)
      for (const word of local.text.split(/(\s+)/)) {
        if (signal.aborted) return
        write(word)
        if (typingDelayMs) await sleep(typingDelayMs)
      }
      end()
      if (local.urgency) writer.write({ type: 'data-urgency', data: local.urgency })
    },
  })

  return createUIMessageStreamResponse({ stream })
}
