import dados from '@/lib/unidades.json'

export type FacilityType = 'emergencia' | 'hospital' | 'policlinica' | 'caps' | 'ubs'

export type Facility = {
  /** Código CNES da unidade. */
  id: number
  name: string
  type: FacilityType
  /** Público ou especialidade, quando não é atendimento geral. */
  note?: string
  address: string
  phone: string | null
  hours: string
  /** `null` quando a coordenada oficial não é confiável: fica fora do mapa. */
  lat: number | null
  lng: number | null
}

export type Position = { lat: number; lng: number }

export const FACILITY_META: Record<FacilityType, { label: string; color: string }> = {
  emergencia: { label: 'Emergência 24h', color: '#c2360c' },
  hospital: { label: 'Hospital de referência', color: '#a21c5b' },
  policlinica: { label: 'Policlínica', color: '#2f67b1' },
  caps: { label: 'Saúde mental (CAPS)', color: '#6d4bc3' },
  ubs: { label: 'Unidade básica (USF)', color: '#0f766e' },
}

/**
 * Unidades públicas de João Pessoa - PB, do CNES (Ministério da Saúde).
 * Para atualizar: `node scripts/atualizar-unidades.mjs`.
 */
export const FACILITIES = dados.unidades as Facility[]
export const FACILITIES_DATE = dados.consultadoEm

const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export function searchFacilities(list: Facility[], query: string): Facility[] {
  const q = normalize(query.trim())
  return q ? list.filter((f) => normalize(`${f.name} ${f.address}`).includes(q)) : list
}

/** Distância em linha reta, em quilômetros (fórmula de haversine). */
function distanceKm(a: Position, b: Position): number {
  const rad = (deg: number) => (deg * Math.PI) / 180
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

export function nearestFirst(list: Facility[], from: Position): Array<{ facility: Facility; km: number | null }> {
  return list
    .map((facility) => ({
      facility,
      km: facility.lat !== null && facility.lng !== null
        ? distanceKm(from, { lat: facility.lat, lng: facility.lng })
        : null,
    }))
    .sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity))
}

/** Rota no Google Maps até a unidade. */
export function directionsUrl(f: Facility): string {
  const destination =
    f.lat !== null && f.lng !== null ? `${f.lat},${f.lng}` : `${f.name}, ${f.address}, João Pessoa - PB`
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}
