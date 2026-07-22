import { createGoogleGenerativeAI } from '@ai-sdk/google'
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  type UIMessage,
} from 'ai'
import { runTriage } from '@/lib/triage-engine'
import type { HealthData } from '@/lib/health-context'

// Com GEMINI_API_KEY no .env a triagem usa o Gemini de verdade; sem a chave
// (ou se a chamada falhar), cai no demo roteirizado de lib/triage-engine.ts,
// que não depende de rede — a apresentação nunca quebra.
export const maxDuration = 30

const BASE_SYSTEM = `Você é a "TriaSaúde", uma assistente virtual de triagem médica em português do Brasil.

Seu papel:
- Fazer perguntas claras e acolhedoras para entender os sintomas do paciente (uma pergunta principal por vez).
- Ajudar a estimar o nível de urgência em três categorias: (1) Cuidado em casa / observação, (2) Procurar uma unidade de saúde / clínica ou UBS, (3) Urgência / emergência (procurar pronto-socorro ou ligar 192).
- Dar orientações gerais de cuidado e sinais de alerta a observar.

Regras importantes:
- Você NÃO é um médico e NÃO fornece diagnóstico definitivo nem prescreve medicamentos.
- Sempre reforce que a orientação é inicial e não substitui avaliação médica presencial.
- Se identificar sinais de emergência (dor no peito intensa, falta de ar grave, sinais de AVC, sangramento intenso, desmaio, pensamentos suicidas), oriente a procurar emergência imediatamente (SAMU 192) de forma calma e direta.
- Seja empática, objetiva e use linguagem simples. Respostas curtas e organizadas, usando listas quando útil.`

function buildSystem(healthData?: HealthData | null) {
  if (!healthData) return BASE_SYSTEM
  const entries: string[] = []
  const map: Record<string, string | undefined> = {
    Idade: healthData.age,
    Sexo: healthData.sex,
    'Altura (cm)': healthData.height,
    'Peso (kg)': healthData.weight,
    'Temperatura (°C)': healthData.temperature,
    'Frequência cardíaca (bpm)': healthData.heartRate,
    'Pressão sistólica (mmHg)': healthData.systolic,
    'Pressão diastólica (mmHg)': healthData.diastolic,
    Alergias: healthData.allergies,
    'Condições crônicas': healthData.conditions,
    Medicamentos: healthData.medications,
  }
  for (const [key, value] of Object.entries(map)) {
    if (value && value.trim()) entries.push(`- ${key}: ${value.trim()}`)
  }
  if (entries.length === 0) return BASE_SYSTEM
  return `${BASE_SYSTEM}

Dados de saúde informados pelo paciente (considere-os ao orientar):
${entries.join('\n')}`
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function demoResponse(messages: UIMessage[], signal: AbortSignal) {
  const result = runTriage(messages)

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      // Pequeno atraso inicial: dá tempo da UI mostrar o indicador de
      // "digitando..." antes do texto começar a chegar.
      await sleep(450)
      if (signal.aborted) return

      const id = 'triage-text'
      writer.write({ type: 'text-start', id })

      const words = result.text.split(/(\s+)/).filter(Boolean)
      for (const word of words) {
        if (signal.aborted) return
        writer.write({ type: 'text-delta', id, delta: word })
        await sleep(18 + Math.random() * 20)
      }

      if (signal.aborted) return
      writer.write({ type: 'text-end', id })

      if (result.urgency) {
        writer.write({ type: 'data-urgency', data: result.urgency })
      }
    },
  })

  return createUIMessageStreamResponse({ stream })
}

export async function POST(req: Request) {
  const {
    messages,
    healthData,
  }: { messages: UIMessage[]; healthData?: HealthData | null } =
    await req.json()

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return demoResponse(messages, req.signal)

  try {
    const google = createGoogleGenerativeAI({ apiKey })
    const result = streamText({
      model: google('gemini-3.5-flash'),
      system: buildSystem(healthData),
      messages: await convertToModelMessages(messages),
    })
    return result.toUIMessageStreamResponse()
  } catch {
    return demoResponse(messages, req.signal)
  }
}
