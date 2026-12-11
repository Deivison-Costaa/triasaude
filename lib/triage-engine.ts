import type { UIMessage } from 'ai'

/**
 * Motor de triagem determinístico e stateless. Tem dois papéis no chat:
 *
 * 1. `detectEmergency`: roda ANTES da IA em toda mensagem. Emergências recebem
 *    orientação imediata, sem esperar (nem depender de) uma resposta do Gemini.
 * 2. `runTriage`: plano B completo, quando a IA está indisponível.
 *
 * Não há chamada a LLM: a cada requisição, `runTriage` recebe o histórico
 * completo de mensagens e recalcula do zero em que "estágio" da conversa o
 * usuário está, a partir das palavras-chave presentes nas mensagens do
 * usuário. Isso torna o motor previsível (bom para demonstração) e sem
 * necessidade de guardar estado no servidor entre requisições.
 */

export type UrgencyLevel = 1 | 2 | 3

export type UrgencyPayload = {
  level: UrgencyLevel
  title: string
  advice: string[]
  facility: 'casa' | 'ubs' | 'upa'
  /** Telefone de emergência a oferecer no cartão. */
  phone?: '192' | '188'
}

export type TriageResult = {
  text: string
  urgency?: UrgencyPayload
}

const DISCLAIMER =
  'Orientação inicial e educativa. Não substitui avaliação médica presencial. Em emergências, ligue 192 (SAMU).'

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}

function textOf(message: UIMessage): string {
  return message.parts
    .map((part) => ('text' in part && part.type === 'text' ? part.text : ''))
    .join(' ')
    .trim()
}

// ---------------------------------------------------------------------------
// Negação — "sem falta de ar" não é "falta de ar".
//
// A regra é estreita de propósito: só considera negado quando, entre a palavra
// de negação e o sintoma, há apenas verbos de ligação ou uma lista de sintomas
// com "ou". Qualquer outra coisa ("a dor não passa e sinto falta de ar") conta
// como sintoma presente — na dúvida, é melhor alertar.
// ---------------------------------------------------------------------------

const LINKING =
  '(?:tenho|tive|tem|teve|sinto|sente|senti|sentindo|estou|esta|com|ha|houve|nenhum|nenhuma|qualquer|mais|de|muita|muito)'
const SYMPTOM_WORD =
  '(?:febre|vomitos?|dor|dores|no|na|de|peito|falta|ar|tontura|sangramentos?|rigidez|pescoco|tosse|desmaios?|manchas?|coriza|enjoo|nauseas?|calafrios?|cabeca|corpo|barriga|aperto)'
const NEGATED_BEFORE = new RegExp(
  `\\b(?:nao|sem|nem|nunca)\\s+(?:${LINKING}\\s+)*(?:(?:${SYMPTOM_WORD}\\s+)+ou\\s+)*$`,
)

/** O padrão aparece no texto (já normalizado) sem estar negado? */
function has(text: string, pattern: RegExp): boolean {
  for (const match of text.matchAll(new RegExp(pattern.source, 'g'))) {
    if (!NEGATED_BEFORE.test(text.slice(0, match.index))) return true
  }
  return false
}

/** Maior temperatura corporal citada, ignorando idades, durações e pesos. */
function highestTemperature(text: string): number {
  const found = text.matchAll(
    /\b(3[4-9]|4[0-2])(?:[.,](\d))?\b(?!\s*(?:anos?|dias?|horas?|meses|semanas?|minutos?|min\b|kg|quilos?))/g,
  )
  return Math.max(0, ...[...found].map((m) => Number(`${m[1]}.${m[2] ?? 0}`)))
}

function bulletList(items: string[]): string {
  return items.map((item) => `- ${item}`).join('\n')
}

// ---------------------------------------------------------------------------
// Red flags — qualquer turno do usuário que bata com um destes padrões
// interrompe o fluxo normal e força uma resposta de nível 3 imediata.
// ---------------------------------------------------------------------------

// Aqui a negação NÃO é considerada: "não vou me matar" já pede acolhimento.
const SUICIDE_FLAGS =
  /suicid|me (?:machucar|matar|mato)\b|(?:tirar|acabar com) (?:a )?minha (?:propria )?vida|nao (?:quero|aguento) (?:mais )?viver|(?:quero|queria|vontade de|penso em|pensando em) morrer|(?:queria|quero) estar mort|eu nao existisse/

const RED_FLAGS: RegExp[] = [
  // Coração e respiração
  /\b(?:dor|dores|aperto|pressao|pontadas?)\b[^.,;!?\n]{0,20}\bno peito/,
  /falta de ar/,
  /nao (?:consigo|consegue|estou conseguindo|esta conseguindo) respirar(?! pelo nariz)/,
  /dificuldade (?:para|pra|de|em) respirar(?! pelo nariz)/,
  // Consciência
  /desmai|desacordad|inconsciente|perde[ur]? a consciencia/,
  /convuls/,
  // AVC
  /\bavc\b|(?:boca|rosto) tort[ao]/,
  /fala (?:esta |ficou )?(?:enrolada|arrastada|embolada)/,
  /(?:fraqueza|forca|dormencia|dormente|formigamento)[^.,;!?\n]{0,15}\bum (?:dos )?lado/,
  /pior dor de cabeca da (?:minha )?vida/,
  // Sangramento
  /sangramento (?:muito )?(?:intenso|forte)|sangrando muito|hemorragia/,
  /(?:vomit\w*|tossindo) (?:com )?sangue/,
  // Alergia grave
  /garganta (?:esta |ta )?fecha/,
  /(?:labios?|lingua) (?:\w+ )?(?:inch|rox)/,
  // Intoxicação
  /overdose|envenen/,
  /tom(?:ei|ou) (?:muitos?|varios|todos os|um monte de) (?:remedio|comprimido|medicamento)/,
]

/**
 * Procura sinais de emergência numa mensagem do usuário. Devolve a resposta
 * pronta (texto + cartão de nível 3) ou `null` se não houver sinal.
 */
export function detectEmergency(message: string): TriageResult | null {
  const text = normalize(message)
  if (SUICIDE_FLAGS.test(text)) return buildSuicideResponse()
  if (RED_FLAGS.some((flag) => has(text, flag))) return buildRedFlagResponse()
  return null
}

function buildRedFlagResponse(): TriageResult {
  const advice = [
    'Não fique sozinho(a) — peça ajuda a alguém por perto.',
    'Não coma nem beba nada até ser avaliado(a).',
    'Se possível, leve documentos e a lista de medicamentos que você usa.',
  ]
  return {
    text: [
      'Pelo que você descreveu, isso pode ser uma emergência médica.',
      '',
      '**Procure o pronto-socorro mais próximo agora ou ligue para o SAMU: 192.**',
      '',
      'Enquanto isso:',
      bulletList(advice),
      '',
      DISCLAIMER,
    ].join('\n'),
    urgency: {
      level: 3,
      title: 'Emergência — procure ajuda agora',
      advice,
      facility: 'upa',
      phone: '192',
    },
  }
}

function buildSuicideResponse(): TriageResult {
  const advice = [
    'Ligue para o CVV: 188 — ligação gratuita e sigilosa, 24 horas por dia.',
    'O CVV também atende por chat e e-mail em cvv.org.br.',
    'Se estiver em risco imediato, ligue 192 ou vá a um pronto-socorro.',
  ]
  return {
    text: [
      'Sinto muito que você esteja passando por um momento tão difícil. Você não precisa enfrentar isso sozinho(a).',
      '',
      '**Fale agora com alguém: CVV 188, gratuito e sigiloso, 24 horas por dia.**',
      '',
      bulletList(advice),
      '',
      'Orientação inicial e educativa. Não substitui avaliação médica ou psicológica presencial.',
    ].join('\n'),
    urgency: {
      level: 3,
      title: 'Você não está sozinho(a)',
      advice,
      facility: 'upa',
      phone: '188',
    },
  }
}

// ---------------------------------------------------------------------------
// Tópicos reconhecidos
// ---------------------------------------------------------------------------

type TopicId =
  | 'febre'
  | 'garganta'
  | 'tosse'
  | 'barriga'
  | 'crianca'
  | 'dengue'
  | 'ansiedade'

type Topic = {
  id: TopicId
  label: string
  keywords: RegExp
  followUps: string[]
  classify: (text: string) => UrgencyLevel
  extraAdvice: Partial<Record<UrgencyLevel, string[]>>
}

const TOPICS: Record<TopicId, Topic> = {
  febre: {
    id: 'febre',
    label: 'febre e/ou dor de cabeça',
    keywords: /febre|dor de cabeca|cefaleia/,
    followUps: [
      'Há quanto tempo você está com esses sintomas?',
      'Já mediu a temperatura? Qual foi o valor aproximado?',
      'Sente rigidez no pescoço, vômitos ou muita sensibilidade à luz?',
    ],
    classify: (t) => {
      if (has(t, /rigidez|vomit/) || highestTemperature(t) >= 39) return 3
      if (has(t, /3 dias|semana|piorando|muito forte/)) return 2
      return 1
    },
    extraAdvice: {
      3: [
        'Rigidez no pescoço, vômitos ou febre muito alta junto com dor de cabeça merecem avaliação imediata.',
      ],
    },
  },
  garganta: {
    id: 'garganta',
    label: 'dor de garganta',
    keywords: /garganta|engolir/,
    followUps: [
      'Há quanto tempo você está com dor de garganta?',
      'Notou placas brancas, pus ou manchas na garganta?',
      'Está com febre alta ou muita dificuldade para engolir?',
    ],
    classify: (t) => (has(t, /placas|\bpus\b|febre alta|nao consigo engolir/) ? 2 : 1),
    extraAdvice: {},
  },
  tosse: {
    id: 'tosse',
    label: 'tosse, coriza ou sintomas gripais',
    keywords: /tosse|coriza|gripe|resfriado|nariz|chiado/,
    followUps: [
      'Há quantos dias você está com esses sintomas?',
      'A tosse vem acompanhada de falta de ar ou chiado no peito?',
      'Está com febre junto com a tosse?',
    ],
    classify: (t) => (has(t, /chiado|mais de uma semana/) ? 2 : 1),
    extraAdvice: {},
  },
  barriga: {
    id: 'barriga',
    label: 'dor abdominal',
    keywords: /barriga|abdominal|estomago/,
    followUps: [
      'Onde dói mais forte — lado direito, esquerdo, ou é uma dor difusa?',
      'Há quanto tempo começou e a dor tem piorado?',
      'Você notou vômito com sangue ou fezes muito escuras?',
    ],
    classify: (t) => {
      if (has(t, /lado direito|forte|fezes (?:muito )?(?:escuras|pretas)/)) return 3
      if (has(t, /2 dias|piorando/)) return 2
      return 1
    },
    extraAdvice: {
      3: [
        'Dor abdominal forte, principalmente do lado direito, ou vômito com sangue exigem avaliação imediata.',
      ],
    },
  },
  crianca: {
    id: 'crianca',
    label: 'sintomas em criança ou bebê',
    keywords: /filho|filha|crianca|bebe/,
    followUps: [
      'Há quanto tempo a criança está com esses sintomas?',
      'Ela está com febre alta, muito parada/sonolenta ou recusando mamar ou comer?',
      'Você notou a criança "molinha", sem reagir como de costume?',
    ],
    classify: (t) =>
      has(
        t,
        /febre alta|molinh[ao]|sem reagir|nao reage|sonolent|prostrad|muito (?:parad|quiet)|nao (?:quer|esta) (?:mamar|mamando|comer|comendo)|recus\w+ (?:a )?(?:mamar|comer)/,
      ) || highestTemperature(t) >= 39
        ? 3
        : 2,
    extraAdvice: {
      2: [
        'Crianças pequenas podem piorar rápido — não hesite em buscar ajuda se algo mudar.',
      ],
      3: [
        'Recusa em mamar/comer, muita sonolência ou "corpo mole" em crianças pequenas são sinais de alerta importantes.',
      ],
    },
  },
  dengue: {
    id: 'dengue',
    label: 'sintomas compatíveis com dengue, zika ou chikungunya',
    keywords: /mosquito|manchas|dor no corpo|dor atras dos olhos/,
    followUps: [
      'Há quantos dias você está com febre ou esses sintomas?',
      'Notou manchas vermelhas na pele ou sangramento (gengiva, nariz)?',
      'Sente dor abdominal forte, vômitos persistentes ou tontura ao levantar?',
    ],
    classify: (t) =>
      has(t, /sangr|vomitos? persistentes?|tontura|dor abdominal forte/) ? 3 : 2,
    extraAdvice: {
      2: [
        'Beba bastante líquido e evite anti-inflamatórios ou AAS; prefira paracetamol.',
        'Fique atento(a) a sinais de alarme: sangramentos, dor abdominal forte, vômitos persistentes ou tontura.',
      ],
      3: [
        'Sangramentos, dor abdominal forte ou tontura ao levantar podem indicar dengue grave — procure ajuda agora.',
      ],
    },
  },
  ansiedade: {
    id: 'ansiedade',
    label: 'ansiedade, tristeza ou dificuldade para dormir',
    keywords: /ansiedade|triste|panico|dormir/,
    followUps: [
      'Há quanto tempo você vem se sentindo assim?',
      'Isso tem afetado seu sono, apetite ou suas atividades do dia a dia?',
      'Você tem um profissional ou alguém de confiança com quem pode conversar sobre isso?',
    ],
    classify: (t) => (has(t, /toda hora|todos os dias|piorando|nao consigo/) ? 2 : 1),
    extraAdvice: {
      1: [
        'Se quiser conversar com alguém agora, o CVV atende de graça pelo 188, 24h por dia.',
      ],
      2: [
        'O CVV atende de graça e em sigilo pelo 188 (24h) — vale a pena conversar com alguém agora.',
      ],
    },
  },
}

// Ordem de detecção: "criança/bebê" é um sinal forte e deve ser checado antes
// dos tópicos de sintoma genéricos (ex.: "meu filho com tosse" deve cair em
// `crianca`, não em `tosse`).
const DETECTION_ORDER: TopicId[] = [
  'crianca',
  'febre',
  'garganta',
  'tosse',
  'barriga',
  'dengue',
  'ansiedade',
]

function detectTopic(text: string): Topic | null {
  for (const id of DETECTION_ORDER) {
    const topic = TOPICS[id]
    if (topic.keywords.test(text)) return topic
  }
  return null
}

// ---------------------------------------------------------------------------
// Veredito por nível
// ---------------------------------------------------------------------------

const LEVEL_META: Record<
  UrgencyLevel,
  { title: string; facility: 'casa' | 'ubs' | 'upa'; verdict: string; unit: string }
> = {
  1: {
    title: 'Cuidado em casa',
    facility: 'casa',
    verdict: 'Cuidados em casa e observação por 48 horas.',
    unit: '',
  },
  2: {
    title: 'Procure uma UBS ou clínica',
    facility: 'ubs',
    verdict: 'Procurar uma UBS ou clínica nos próximos dias.',
    unit: 'No mapa da página inicial você encontra UBSs e clínicas próximas.',
  },
  3: {
    title: 'Emergência — procure ajuda agora',
    facility: 'upa',
    verdict: 'Emergência — procure o pronto-socorro mais próximo agora ou ligue 192.',
    unit: 'No mapa da página inicial você também encontra hospitais e prontos-socorros próximos.',
  },
}

function baseAdvice(level: UrgencyLevel): string[] {
  if (level === 1) {
    return [
      'Hidrate-se bem e descanse.',
      'Observe os sintomas por 48 horas.',
      'Se algo mudar ou piorar, procure atendimento.',
    ]
  }
  if (level === 2) {
    return [
      'Agende atendimento em uma UBS ou clínica nos próximos dias.',
      'Continue observando os sintomas e mantenha-se hidratado(a).',
      'Evite se automedicar sem orientação profissional.',
    ]
  }
  return [
    'Procure o pronto-socorro mais próximo agora.',
    'Se os sintomas piorarem no caminho, ligue para o SAMU: 192.',
    'Se estiver se sentindo muito mal, não dirija — peça ajuda a alguém.',
  ]
}

/** Cartão de urgência de um nível; sem `advice`, usa as orientações gerais. */
export function urgencyForLevel(level: UrgencyLevel, advice = baseAdvice(level)): UrgencyPayload {
  const { title, facility } = LEVEL_META[level]
  return { level, title, advice, facility, ...(level === 3 && { phone: '192' as const }) }
}

function adviceFor(topic: Topic, level: UrgencyLevel): string[] {
  return [...baseAdvice(level), ...(topic.extraAdvice[level] ?? [])]
}

// ---------------------------------------------------------------------------
// Construtores de resposta por estágio
// ---------------------------------------------------------------------------

function buildFallback(): TriageResult {
  return {
    text: [
      'Oi! Sou a assistente de triagem da TriaSaúde. Pode me contar o que você está sentindo?',
      '',
      'Por exemplo: "Estou com dor de cabeça e febre desde ontem" ou "Meu filho está com tosse e coriza".',
    ].join('\n'),
  }
}

function buildStage1(topic: Topic): TriageResult {
  return {
    text: [
      'Entendo, obrigado por compartilhar. Para te ajudar melhor, preciso entender um pouco mais sobre o que você está sentindo:',
      '',
      bulletList(topic.followUps),
    ].join('\n'),
  }
}

function buildFinalAssessment(topic: Topic, level: UrgencyLevel): TriageResult {
  const meta = LEVEL_META[level]
  const advice = adviceFor(topic, level)
  const lines = [
    `Pelo que você descreveu, o quadro é compatível com ${topic.label}.`,
    '',
    `**${meta.verdict}**`,
    '',
    'O que fazer agora:',
    bulletList(advice),
  ]
  if (meta.unit) lines.push('', meta.unit)
  lines.push('', DISCLAIMER)

  return {
    text: lines.join('\n'),
    urgency: urgencyForLevel(level, advice),
  }
}

function buildFollowSupport(topic: Topic, level: UrgencyLevel): TriageResult {
  const meta = LEVEL_META[level]
  return {
    text: [
      'Entendido, obrigado por atualizar.',
      '',
      `Mantenho a recomendação anterior: **${meta.verdict}**`,
      '',
      'Se os sintomas mudarem ou piorarem, procure atendimento o quanto antes.',
      '',
      'Se quiser, descreva outro sintoma para uma nova triagem.',
    ].join('\n'),
  }
}

// ---------------------------------------------------------------------------
// Motor principal
// ---------------------------------------------------------------------------

export function runTriage(messages: UIMessage[]): TriageResult {
  const userTexts = messages.filter((m) => m.role === 'user').map(textOf)
  if (userTexts.length === 0) return buildFallback()

  const normalizedTexts = userTexts.map(normalize)

  // Sinais de alerta valem em qualquer turno e têm prioridade máxima.
  const emergency = detectEmergency(userTexts[userTexts.length - 1])
  if (emergency) return emergency

  // Encontra o "início" do tópico atual: a primeira mensagem do usuário que
  // reconhece um tópico. Se, depois de uma triagem já concluída (estágio >= 2
  // atingido), o usuário introduz um tópico diferente, o início é deslocado
  // para reiniciar a triagem no estágio 1.
  let anchor = -1
  let topic: Topic | null = null

  for (let i = 0; i < normalizedTexts.length; i += 1) {
    const detected = detectTopic(normalizedTexts[i])
    if (anchor === -1) {
      if (detected) {
        anchor = i
        topic = detected
      }
      continue
    }
    if (detected && topic && detected.id !== topic.id && i - anchor >= 2) {
      anchor = i
      topic = detected
    }
  }

  if (anchor === -1 || !topic) return buildFallback()

  const stage = normalizedTexts.length - anchor

  if (stage === 1) {
    return buildStage1(topic)
  }

  // A classificação usa o texto da mensagem que abriu o tópico + a primeira
  // resposta às perguntas de acompanhamento — o mesmo par de mensagens é
  // reutilizado em estágios posteriores para manter o veredito consistente.
  const combined = normalizedTexts.slice(anchor, anchor + 2).join(' ')
  const level = topic.classify(combined)

  if (stage === 2) {
    return buildFinalAssessment(topic, level)
  }

  return buildFollowSupport(topic, level)
}
