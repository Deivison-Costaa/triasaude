export type FacilityType = 'hospital' | 'trauma' | 'clinica' | 'ubs'

export type Facility = {
  id: number
  name: string
  type: FacilityType
  address: string
  phone: string
  hours: string
  lat: number
  lng: number
}

export const FACILITY_META: Record<
  FacilityType,
  { label: string; color: string }
> = {
  hospital: { label: 'Hospital', color: '#d64541' },
  trauma: { label: 'Trauma / UPA', color: '#df8f2d' },
  clinica: { label: 'Clínica', color: '#4a7fc1' },
  ubs: { label: 'Unidade Básica (UBS)', color: '#2f9e97' },
}

// Unidades reais de saúde de João Pessoa - PB.
export const FACILITIES: Facility[] = [
  {
    id: 1,
    name: 'Hospital de Emergência e Trauma Senador Humberto Lucena (Hospital de Trauma)',
    type: 'hospital',
    address: 'Rua Orestes Lisboa, S/N, Pedro Gondim, João Pessoa - PB, 58031-090',
    phone: '(83) 3216-5700',
    hours: '24 horas',
    lat: -7.1255,
    lng: -34.8558,
  },
  {
    id: 2,
    name: 'Hospital Municipal Santa Isabel',
    type: 'hospital',
    address: 'Praça Caldas Brandão, S/N, Tambiá, João Pessoa - PB',
    phone: '(83) 3214-1819',
    hours:
      'Atendimento ambulatorial seg. a sex., 7h às 19h; assistência hospitalar 24 horas para internados',
    lat: -7.1155,
    lng: -34.8635,
  },
  {
    id: 3,
    name: 'Hospital Universitário Lauro Wanderley (HULW/UFPB)',
    type: 'hospital',
    address: 'Rua Tabelião Estanislau Eloy, 585, Castelo Branco, João Pessoa - PB, 58050-585',
    phone: '(83) 3206-0600',
    hours: '24 horas',
    lat: -7.138,
    lng: -34.846,
  },
  {
    id: 4,
    name: 'UPA Oceania',
    type: 'trauma',
    address: 'Avenida Governador Flávio Ribeiro Coutinho, S/N, Manaíra, João Pessoa - PB',
    phone: '(83) 3214-9287',
    hours: '24 horas',
    lat: -7.098,
    lng: -34.829,
  },
  {
    id: 5,
    name: 'UPA Cruz das Armas (Augusto Almeida Filho)',
    type: 'trauma',
    address: 'Avenida Cruz das Armas, 1280, Cruz das Armas, João Pessoa - PB, 58085-000',
    phone: '(83) 3214-3078',
    hours: '24 horas',
    lat: -7.108,
    lng: -34.879,
  },
  {
    id: 6,
    name: 'UPA Valentina (Célio Pires de Sá)',
    type: 'trauma',
    address: 'Rua Estevão Lopes Galvão, S/N, Valentina de Figueiredo, João Pessoa - PB',
    phone: '(83) 3237-7452',
    hours: '24 horas',
    lat: -7.199,
    lng: -34.851,
  },
  {
    id: 7,
    name: 'UPA-E Dr. Luiz Lindbergh Farias (Bancários)',
    type: 'trauma',
    address: 'Rua Empresário João Rodrigues Alves, S/N, Bancários, João Pessoa - PB, 58033-455',
    phone: '',
    hours:
      '24 horas - emergência/urgência clínica, pediátrica e ortopédica (entorses, luxações e fraturas sem indicação cirúrgica)',
    lat: -7.158,
    lng: -34.842,
  },
  {
    id: 8,
    name: 'Policlínica Municipal Cristo',
    type: 'clinica',
    address: 'Rua Olívio de Almeida Guerra, S/N, Cristo, João Pessoa - PB, 58071-430',
    phone: '(83) 3214-2622',
    hours: 'Segunda a sexta-feira, 7h às 11h e 13h às 17h',
    lat: -7.131,
    lng: -34.881,
  },
  {
    id: 9,
    name: 'Policlínica Municipal Jaguaribe',
    type: 'clinica',
    address: 'Rua Alberto de Brito, S/N, Jaguaribe, João Pessoa - PB',
    phone: '(83) 98172-5633',
    hours: 'Segunda a sexta-feira, 7h às 11h e 13h às 17h',
    lat: -7.105,
    lng: -34.858,
  },
  {
    id: 10,
    name: 'Policlínica Municipal da Pessoa Idosa (CAISI)',
    type: 'clinica',
    address:
      'Praça Caldas Brandão, S/N, Jardim das Acácias - Tambiá (anexo ao Hospital Municipal Santa Isabel), João Pessoa - PB',
    phone: '(83) 3214-2863',
    hours: 'Segunda a sexta-feira, 7h às 11h e 13h às 17h',
    lat: -7.1155,
    lng: -34.8635,
  },
  {
    id: 11,
    name: 'USF Mangabeira Integrada',
    type: 'ubs',
    address: 'Rua Milton Santa Cruz, S/N, Mangabeira, João Pessoa - PB',
    phone: '',
    hours: 'Segunda a sexta-feira, 7h às 11h e 12h às 16h',
    lat: -7.171,
    lng: -34.8395,
  },
  {
    id: 12,
    name: 'USF Caminho do Sol Integrada',
    type: 'ubs',
    address: 'Rua Coronel Francisco Monteiro, S/N, Valentina, João Pessoa - PB, 58064-275',
    phone: '',
    hours: 'Segunda a sexta-feira, 7h às 11h e 12h às 16h',
    lat: -7.202,
    lng: -34.854,
  },
  {
    id: 13,
    name: 'USF Aliança Integrada (Mangabeira / Cristo Rei)',
    type: 'ubs',
    address: 'Rua Neli Pessoa de Melo, S/N, Mangabeira, João Pessoa - PB',
    phone: '',
    hours: 'Segunda a sexta-feira, 7h às 11h e 12h às 16h',
    lat: -7.168,
    lng: -34.843,
  },
  {
    id: 14,
    name: 'USF Eucalipto Integrada (Bancários)',
    type: 'ubs',
    address: 'Rua Rodrigo Euclides Oliveira, S/N, Bancários, João Pessoa - PB',
    phone: '',
    hours: 'Segunda a sexta-feira, 7h às 11h e 12h às 16h',
    lat: -7.1615,
    lng: -34.8405,
  },
  {
    id: 15,
    name: 'USF São José Integrada (Manaíra)',
    type: 'ubs',
    address: 'Rua Vigolvino Florentino da Costa, S/N, Manaíra, João Pessoa - PB',
    phone: '',
    hours: 'Segunda a sexta-feira, 7h às 11h e 12h às 16h',
    lat: -7.102,
    lng: -34.833,
  },
]
