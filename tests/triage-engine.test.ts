import type { UIMessage } from 'ai'
import { describe, expect, test } from 'vitest'
import { detectEmergency, runTriage, urgencyForLevel } from '@/lib/triage-engine'

/** Monta a conversa a partir das falas do usuário (o assistente responde entre elas). */
function conversa(...falas: string[]): UIMessage[] {
  return falas.flatMap((text, i) => {
    const user: UIMessage = { id: `u${i}`, role: 'user', parts: [{ type: 'text', text }] }
    const bot: UIMessage = { id: `a${i}`, role: 'assistant', parts: [{ type: 'text', text: 'ok' }] }
    return i < falas.length - 1 ? [user, bot] : [user]
  })
}

const nivel = (...falas: string[]) => runTriage(conversa(...falas)).urgency?.level

describe('sofrimento psíquico: sempre indica o CVV', () => {
  test.each([
    'quero me matar',
    'não quero mais viver',
    'penso em tirar minha vida',
    'queria morrer',
    'tenho pensamentos suicidas',
    'vontade de me machucar',
    'seria melhor se eu não existisse',
    // Negar não pode calar o alerta: é sinal de que o assunto existe.
    'eu não vou me matar, mas estou muito mal',
  ])('%s', (fala) => {
    const r = detectEmergency(fala)
    expect(r?.urgency?.level).toBe(3)
    expect(r?.text).toContain('188')
  })
})

describe('emergências físicas reconhecidas', () => {
  test.each([
    'senti uma dor no peito ao subir escadas',
    'estou com aperto no peito',
    'estou com muita falta de ar',
    'não consigo respirar direito',
    'minha fala está enrolada e meu braço ficou dormente',
    'meu pai está com a boca torta',
    'perdi a força de um lado do corpo',
    'comi camarão e minha garganta está fechando',
    'meus lábios incharam e ficaram roxos',
    'ela desmaiou agora',
    'ele teve uma convulsão',
    'está com sangramento intenso',
    'estou vomitando sangue',
    'tomei muitos remédios de uma vez',
    'a pior dor de cabeça da minha vida',
  ])('%s', (fala) => {
    expect(detectEmergency(fala)?.urgency?.level).toBe(3)
  })

  test('a negação de outra coisa na frase não esconde a emergência', () => {
    expect(detectEmergency('a dor não passa e sinto falta de ar')?.urgency?.level).toBe(3)
    expect(detectEmergency('não tenho febre mas estou com dor no peito')?.urgency?.level).toBe(3)
    expect(detectEmergency('sem febre, com falta de ar')?.urgency?.level).toBe(3)
  })
})

describe('sintoma negado não vira emergência', () => {
  test.each([
    'há 2 dias, sem falta de ar, sem febre',
    'estou com coriza, não tenho dor no peito',
    'não estou com falta de ar',
    'nunca tive desmaio',
    'sem dor no peito ou falta de ar',
    'não sinto falta de ar nem dor no peito',
  ])('%s', (fala) => {
    expect(detectEmergency(fala)).toBeNull()
  })

  test('mensagem comum não dispara alerta', () => {
    expect(detectEmergency('estou com dor de garganta há 3 dias')).toBeNull()
    expect(detectEmergency('não consigo respirar pelo nariz entupido')).toBeNull()
  })
})

describe('classificação do plano B', () => {
  test('resposta "sem falta de ar" à pergunta da tosse não é emergência', () => {
    expect(nivel('estou com tosse', 'há 2 dias, sem falta de ar, sem febre')).toBe(1)
  })
  test('febre negando vômito e rigidez não é emergência', () => {
    expect(nivel('estou com febre', 'desde ontem, 38, sem vômito e sem rigidez')).toBe(1)
  })
  test('idade de 40 anos não é febre de 40 graus', () => {
    expect(nivel('tenho 40 anos e estou com dor de cabeça', 'desde hoje, sem febre')).toBe(1)
  })
  test('febre de 39,5 com dor de cabeça é emergência', () => {
    expect(nivel('estou com febre', 'desde ontem, deu 39,5')).toBe(3)
  })
  test('febre com rigidez no pescoço é emergência', () => {
    expect(nivel('estou com febre', 'sim, com rigidez no pescoço')).toBe(3)
  })
  test.each([
    ['meu filho está com febre', 'sim, está molinha e sem reagir'],
    ['minha filha está com febre', 'ela está molinha'],
    ['meu bebê está com tosse', 'muito sonolento e recusando mamar'],
    ['minha filha está com febre', 'não quer comer e está muito parada'],
  ])('criança com sinal de alerta é emergência: %s / %s', (a, b) => {
    expect(nivel(a, b)).toBe(3)
  })
  test('criança sem sinal de alerta vai para a UBS', () => {
    expect(nivel('meu filho está com tosse', 'desde ontem, brincando normal, sem febre')).toBe(2)
  })
  test.each(['4 dias, vômitos persistentes', 'sim, sangramento na gengiva', 'tontura ao levantar'])(
    'dengue com sinal de alarme é emergência: %s',
    (b) => expect(nivel('manchas vermelhas e dor no corpo', b)).toBe(3),
  )
  test('dengue sem sinal de alarme vai para a UBS', () => {
    expect(nivel('manchas vermelhas e dor no corpo', '2 dias, sem sangramento e sem tontura')).toBe(2)
  })
})

describe('telefone no cartão de urgência', () => {
  test('emergência física: SAMU', () => expect(detectEmergency('dor no peito')?.urgency?.phone).toBe('192'))
  test('sofrimento psíquico: CVV', () => expect(detectEmergency('quero me matar')?.urgency?.phone).toBe('188'))
  test('emergência classificada pela IA: SAMU', () => expect(urgencyForLevel(3).phone).toBe('192'))
  test('UBS: sem telefone de emergência', () => expect(urgencyForLevel(2).phone).toBeUndefined())
})

test('"chiado no peito" com tosse não é tratado como dor no peito', () => {
  expect(nivel('estou com tosse e chiado no peito', 'há 2 dias, sem falta de ar')).not.toBe(3)
})
