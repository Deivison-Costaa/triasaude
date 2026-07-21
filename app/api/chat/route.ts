import { google } from '@ai-sdk/google'
import { convertToModelMessages, streamText, type UIMessage } from 'ai'
import type { HealthData } from '@/lib/user-context'

// Permite respostas em streaming por até 30 segundos.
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

export async function POST(req: Request) {
  const {
    messages,
    healthData,
  }: { messages: UIMessage[]; healthData?: HealthData | null } =
    await req.json()

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: buildSystem(healthData),
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}
