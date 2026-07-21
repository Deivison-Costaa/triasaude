import type { UIMessage } from 'ai'

/**
 * Motor de triagem determinístico e stateless usado pelo demo de chat.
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

function matchesAny(text: string, patterns: string[]): boolean {
  return patterns.some((pattern) => text.includes(pattern))
}

function bulletList(items: string[]): string {
  return items.map((item) => `- ${item}`).join('\n')
}

// ---------------------------------------------------------------------------
// Red flags — qualquer turno do usuário que bata com um destes padrões
// interrompe o fluxo normal e força uma resposta de nível 3 imediata.
// ---------------------------------------------------------------------------

const SUICIDE_FLAGS = ['suicid', 'me machucar']

const RED_FLAGS = [
  'dor no peito',
  'aperto no peito',
  'falta de ar',
  'nao consigo respirar',
  'desmai',
  'avc',
  'boca torta',
  'fraqueza de um lado',
  'sangramento intenso',
  'convuls',
]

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
  | 'peito'
  | 'barriga'
  | 'crianca'
  | 'dengue'
  | 'ansiedade'

type Topic = {
  id: TopicId
  label: string
  keywords: RegExp
  /** Tópicos "instant" pulam a fase de perguntas e vão direto ao veredito. */
  instant?: boolean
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
      if (/rigidez|vomito|39|40/.test(t)) return 3
      if (/3 dias|semana|piorando|muito forte/.test(t)) return 2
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
    classify: (t) => (/placas|pus|febre alta|nao consigo engolir/.test(t) ? 2 : 1),
    extraAdvice: {},
  },
  tosse: {
    id: 'tosse',
    label: 'tosse, coriza ou sintomas gripais',
    keywords: /tosse|coriza|gripe|resfriado|nariz/,
    followUps: [
      'Há quantos dias você está com esses sintomas?',
      'A tosse vem acompanhada de falta de ar ou chiado no peito?',
      'Está com febre junto com a tosse?',
    ],
    classify: (t) => (/falta de ar|chiado|mais de uma semana/.test(t) ? 2 : 1),
    extraAdvice: {},
  },
  peito: {
    id: 'peito',
    label: 'dor ou desconforto no peito',
    keywords: /peito/,
    instant: true,
    followUps: [],
    classify: () => 3,
    extraAdvice: {
      3: [
        'Qualquer dor ou aperto no peito deve ser avaliado imediatamente, mesmo que pareça leve.',
      ],
    },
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
      if (/lado direito|forte|vomito com sangue/.test(t)) return 3
      if (/2 dias|piorando/.test(t)) return 2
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
    classify: (t) => (/febre alta|nao esta mamando|molinho/.test(t) ? 3 : 2),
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
      /sangramento|vomito persistente|tontura|dor abdominal forte/.test(t) ? 3 : 2,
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
    classify: (t) => (/toda hora|todos os dias|piorando|nao consigo/.test(t) ? 2 : 1),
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

// Ordem de detecção: "criança/bebê" e "peito" são sinais fortes e devem ser
// checados antes dos tópicos de sintoma genéricos (ex.: "meu filho com tosse"
// deve cair em `crianca`, não em `tosse`).
const DETECTION_ORDER: TopicId[] = [
  'crianca',
  'peito',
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
    urgency: {
      level,
      title: meta.title,
      advice,
      facility: meta.facility,
    },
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
  const last = normalizedTexts[normalizedTexts.length - 1]

  // Sinais de alerta valem em qualquer turno e têm prioridade máxima.
  if (matchesAny(last, SUICIDE_FLAGS)) return buildSuicideResponse()
  if (matchesAny(last, RED_FLAGS)) return buildRedFlagResponse()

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

  if (topic.instant) {
    return buildFinalAssessment(topic, topic.classify(normalizedTexts[anchor]))
  }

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
