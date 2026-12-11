// Regera lib/unidades.json a partir do CNES (Ministério da Saúde):
//   node scripts/atualizar-unidades.mjs
// Fonte: https://apidadosabertos.saude.gov.br — unidades públicas de João Pessoa.
import { writeFileSync } from 'node:fs'

const API = 'https://apidadosabertos.saude.gov.br/cnes/estabelecimentos'
const JOAO_PESSOA = 250750

/** Códigos CNES de hospitais e policlínicas do SUS (o resto da categoria é privado). */
const CURADAS = {
  // Emergência de portas abertas
  2593262: { type: 'emergencia', name: 'Hospital de Emergência e Trauma Senador Humberto Lucena', note: 'Emergência e trauma' },
  2399628: { type: 'emergencia', name: 'Complexo Hospitalar de Mangabeira (Ortotrauma)', note: 'Ortopedia e trauma' },
  2400324: { type: 'emergencia', name: 'Hospital Edson Ramalho', note: 'Adulto' },
  2399318: { type: 'emergencia', name: 'Hospital Infantil Arlinda Marques', note: 'Crianças' },
  2399636: { type: 'emergencia', name: 'Hospital Municipal Valentina', note: 'Crianças' },
  // Hospitais de referência
  2400243: { type: 'hospital', name: 'Hospital Universitário Lauro Wanderley (HULW/UFPB)', note: 'Atendimento encaminhado' },
  2399555: { type: 'hospital', name: 'Hospital Municipal Santa Isabel', note: 'Atendimento encaminhado' },
  2399644: { type: 'hospital', name: 'Instituto Cândida Vargas', note: 'Maternidade' },
  2707527: { type: 'hospital', name: 'Hospital da Mulher Dona Creuza Pires', note: 'Saúde da mulher' },
  2399717: { type: 'hospital', name: 'Complexo Clementino Fraga', note: 'Doenças infecciosas' },
  2399067: { type: 'hospital', name: 'Complexo Psiquiátrico Juliano Moreira', note: 'Saúde mental' },
  // Policlínicas municipais
  2398915: { type: 'policlinica', name: 'Policlínica Municipal Cristo' },
  2399229: { type: 'policlinica', name: 'Policlínica Municipal de Mandacaru' },
  2399253: { type: 'policlinica', name: 'Policlínica Municipal das Praias' },
  2399970: { type: 'policlinica', name: 'Policlínica Municipal Jaguaribe' },
  3442063: { type: 'policlinica', name: 'Policlínica Municipal Mangabeira' },
  5631742: { type: 'policlinica', name: 'Policlínica Municipal da Pessoa Idosa' },
  // UPAs
  6940315: { type: 'emergencia', name: 'UPA Oceania' },
  7561792: { type: 'emergencia', name: 'UPA Valentina (Célio Pires de Sá)' },
  9132686: { type: 'emergencia', name: 'UPA Cruz das Armas (Augusto Almeida Filho)' },
  9601473: { type: 'emergencia', name: 'UPA Bancários (Dr. Luiz Lindbergh Farias)' },
}

/**
 * Coordenadas do CNES que estão erradas (a mais de 2 km do bairro da unidade;
 * conferência com o OpenStreetMap em 11/12/2026). `null` = não aparece no mapa,
 * só na lista, com o endereço.
 */
const COORDENADAS = {
  2399644: [-7.12594, -34.87554], // Av. Coremas
  2399873: [-7.12354, -34.84788], // R. Saffa Said Abel da Cunha
  3063712: [-7.20346, -34.85548], // R. São Luiz
  3446247: [-7.20717, -34.83362], // R. Oscar Lopes Machado
  2399229: null,
  3014304: null,
  3063380: null,
  3063658: null,
  4961412: null,
  5819830: null,
}

const HORARIOS = {
  '03': 'Manhã e tarde, de segunda a sexta',
  '02': 'Somente à tarde, de segunda a sexta',
  '04': 'Manhã, tarde e noite',
  '06': '24 horas',
}

// O CNES vem em maiúsculas e sem acentos.
const ACENTOS = Object.fromEntries(
  `Água Aliança América Américo Antônio Armênio Bancários Bispo Canaã Céu Conceição Cordão Cuiá Esperança
   Espaço Estações Estevão Félix Flávio Funcionários Grotão Indústrias Ipês Jardim João José Júlia Júlio Luís
   Luiz Mãe Mecânico Mudança Município Nazaré Olívio Otávio Padre Praça Presidente Professora Róger São Saúde
   Sebastião Tambaú Tambauzinho Tambiá Timbó Treze União Universitária Vândalo Verão Água Áurea Médici Manaíra
   Ação Antônia Araújo Célio Cristovão Expedicionários Gonçalves Guimarães Hélio Inácio Leão Lúcia Magalhães
   Mário Maurício Moisés Nóbrega Paraíba Rogério Sérgio Sítio Tarcísio Vinícius Virgínia Ortência`
    .split(/\s+/)
    .map((p) => [semAcento(p), p]),
)
const CORRECOES = {
  'JD CID UNIVERSSITARI': 'JARDIM CIDADE UNIVERSITARIA', 'JD CIDADE UNIVERSIT': 'JARDIM CIDADE UNIVERSITARIA',
  'JARDIM CIDADE UNIVER': 'JARDIM CIDADE UNIVERSITARIA', 'JOSE AMRICO': 'JOSE AMERICO',
  'CIDADE DOS COLIBIRS': 'CIDADE DOS COLIBRIS', 'DAS INDUSTRIAS': 'BAIRRO DAS INDUSTRIAS',
  'BAIRRO DAS INDUSTRIA': 'BAIRRO DAS INDUSTRIAS', NOVAIS: 'BAIRRO DOS NOVAIS',
}

function semAcento(s) {
  return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

function titulo(s) {
  return s
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((p, i) => {
      if (/^(usf|upa|caps|capsi|ad|av|[ivx]+)$/.test(p) && !(p === 'av')) return p.toUpperCase()
      if (i > 0 && /^(d[aeo]s?|e|em|para|a|o)$/.test(p)) return p
      const acentuada = ACENTOS[semAcento(p)]
      return acentuada ?? p[0].toUpperCase() + p.slice(1)
    })
    .join(' ')
}

/** Só devolve telefones plausíveis: 8 dígitos (fixo) ou 9 começando com 9 (celular). */
function telefone(bruto) {
  let d = (bruto ?? '').replace(/\D/g, '').replace(/^0/, '')
  if (d.length >= 10 && d.startsWith('83')) d = d.slice(2)
  if (/^[2-5]\d{7}$/.test(d)) return `(83) ${d.slice(0, 4)}-${d.slice(4)}`
  if (/^9\d{8}$/.test(d)) return `(83) ${d.slice(0, 5)}-${d.slice(5)}`
  return null
}

async function buscar(tipo) {
  const todas = []
  for (let offset = 0; ; offset += 20) {
    const url = `${API}?codigo_municipio=${JOAO_PESSOA}&codigo_tipo_unidade=${tipo}&status=1&limit=20&offset=${offset}`
    const r = await fetch(url, { signal: AbortSignal.timeout(30_000) })
    if (!r.ok) throw new Error(`CNES respondeu ${r.status} em ${url}`)
    const { estabelecimentos } = await r.json()
    todas.push(...estabelecimentos)
    if (estabelecimentos.length < 20) return todas
  }
}

function converter(x) {
  const curada = CURADAS[x.codigo_cnes]
  const ubs = x.codigo_tipo_unidade === 2 && /^(USF|CENTRO DE SAUDE)/.test(x.nome_fantasia)
  const caps = x.codigo_tipo_unidade === 70
  if (!curada && !ubs && !caps) return null

  const rua = titulo(x.endereco_estabelecimento)
  const numero = /^\d+$/.test(x.numero_estabelecimento ?? '') ? x.numero_estabelecimento : 'S/N'
  const bairro = titulo(CORRECOES[x.bairro_estabelecimento] ?? x.bairro_estabelecimento)
  const coordenadas =
    x.codigo_cnes in COORDENADAS
      ? COORDENADAS[x.codigo_cnes]
      : [x.latitude_estabelecimento_decimo_grau, x.longitude_estabelecimento_decimo_grau].map((c) => +c.toFixed(5))
  return {
    id: x.codigo_cnes,
    name: titulo(x.nome_fantasia).replace('Atencao Psicosocial', 'Atenção Psicossocial').replace(/^Centro de Atenção Psicossocial/, 'CAPS'),
    type: ubs ? 'ubs' : 'caps',
    address: `${rua}, ${numero}, ${bairro}`,
    phone: telefone(x.numero_telefone_estabelecimento),
    hours: HORARIOS[x.codigo_identificador_turno_atendimento] ?? 'Consulte o horário na unidade',
    lat: coordenadas?.[0] ?? null,
    lng: coordenadas?.[1] ?? null,
    ...curada,
  }
}

const ORDEM = ['emergencia', 'hospital', 'policlinica', 'caps', 'ubs']
const brutas = (await Promise.all([2, 4, 5, 7, 70, 73].map(buscar))).flat()
const unidades = brutas
  .map(converter)
  .filter(Boolean)
  .sort((a, b) => ORDEM.indexOf(a.type) - ORDEM.indexOf(b.type) || a.name.localeCompare(b.name, 'pt-BR'))

const faltando = Object.keys(CURADAS).filter((id) => !unidades.some((u) => u.id === Number(id)))
if (faltando.length) throw new Error(`Unidades curadas que sumiram do CNES: ${faltando.join(', ')}`)

const saida = new URL('../lib/unidades.json', import.meta.url)
writeFileSync(saida, JSON.stringify({ consultadoEm: new Date().toISOString().slice(0, 10), unidades }, null, 1) + '\n')
console.log(`${unidades.length} unidades gravadas; ${unidades.filter((u) => u.lat === null).length} sem ponto no mapa.`)
