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

// Dados de exemplo (região de São Paulo) para demonstração do mapa.
export const FACILITIES: Facility[] = [
  {
    id: 1,
    name: 'Hospital Central Santa Clara',
    type: 'hospital',
    address: 'Av. Paulista, 1500 - Bela Vista',
    phone: '(11) 3000-1000',
    hours: '24 horas',
    lat: -23.5615,
    lng: -46.6559,
  },
  {
    id: 2,
    name: 'UPA 24h Zona Norte',
    type: 'trauma',
    address: 'R. das Palmeiras, 320 - Santana',
    phone: '(11) 3200-4500',
    hours: '24 horas',
    lat: -23.5045,
    lng: -46.6255,
  },
  {
    id: 3,
    name: 'Pronto-Socorro do Trauma Leste',
    type: 'trauma',
    address: 'Av. Aricanduva, 5000 - Tatuapé',
    phone: '(11) 3400-7788',
    hours: '24 horas',
    lat: -23.5405,
    lng: -46.5525,
  },
  {
    id: 4,
    name: 'Clínica Vida Saudável',
    type: 'clinica',
    address: 'R. Augusta, 900 - Consolação',
    phone: '(11) 3555-2020',
    hours: 'Seg a Sáb, 7h às 20h',
    lat: -23.5545,
    lng: -46.6605,
  },
  {
    id: 5,
    name: 'UBS Jardim das Flores',
    type: 'ubs',
    address: 'R. dos Girassóis, 45 - Vila Mariana',
    phone: '(11) 3777-1212',
    hours: 'Seg a Sex, 7h às 17h',
    lat: -23.5895,
    lng: -46.6345,
  },
  {
    id: 6,
    name: 'Hospital Regional Oeste',
    type: 'hospital',
    address: 'Av. Faria Lima, 2200 - Pinheiros',
    phone: '(11) 3900-3300',
    hours: '24 horas',
    lat: -23.5765,
    lng: -46.6895,
  },
  {
    id: 7,
    name: 'Clínica Bem-Estar Sul',
    type: 'clinica',
    address: 'Av. Ibirapuera, 1100 - Moema',
    phone: '(11) 3222-8080',
    hours: 'Seg a Sex, 8h às 19h',
    lat: -23.6055,
    lng: -46.6635,
  },
  {
    id: 8,
    name: 'UBS Vila Nova',
    type: 'ubs',
    address: 'R. do Bosque, 78 - Barra Funda',
    phone: '(11) 3111-4040',
    hours: 'Seg a Sex, 7h às 17h',
    lat: -23.5265,
    lng: -46.6665,
  },
]
