import {
  createUIMessageStream,
  createUIMessageStreamResponse,
  type UIMessage,
} from 'ai'
import { runTriage } from '@/lib/triage-engine'

// Demo roteirizado: nenhuma chamada a LLM é feita. `runTriage` é uma função
// pura/stateless que recalcula a resposta a partir do histórico de
// mensagens a cada requisição (ver lib/triage-engine.ts).
export const maxDuration = 30

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = runTriage(messages)

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      // Pequeno atraso inicial: dá tempo da UI mostrar o indicador de
      // "digitando..." antes do texto começar a chegar.
      await sleep(450)
      if (req.signal.aborted) return

      const id = 'triage-text'
      writer.write({ type: 'text-start', id })

      const words = result.text.split(/(\s+)/).filter(Boolean)
      for (const word of words) {
        if (req.signal.aborted) return
        writer.write({ type: 'text-delta', id, delta: word })
        await sleep(18 + Math.random() * 20)
      }

      if (req.signal.aborted) return
      writer.write({ type: 'text-end', id })

      if (result.urgency) {
        writer.write({ type: 'data-urgency', data: result.urgency })
      }
    },
  })

  return createUIMessageStreamResponse({ stream })
}
