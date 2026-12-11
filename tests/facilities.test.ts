import { describe, expect, test } from 'vitest'
import { directionsUrl, FACILITIES, nearestFirst, searchFacilities, type Facility } from '@/lib/facilities'

const unidade = (id: number, extra: Partial<Facility>): Facility => ({
  id, name: `U${id}`, type: 'ubs', address: 'Rua X, 1, Centro', phone: null, hours: '', lat: -7.12, lng: -34.86, ...extra,
})

describe('mais próximas primeiro', () => {
  const perto = unidade(1, { lat: -7.101, lng: -34.84 })
  const longe = unidade(2, { lat: -7.2, lng: -34.84 })
  const semPonto = unidade(3, { lat: null, lng: null })

  test('ordena pela distância e deixa no fim quem não tem coordenada', () => {
    const r = nearestFirst([semPonto, longe, perto], { lat: -7.1, lng: -34.84 })
    expect(r.map((x) => x.facility.id)).toEqual([1, 2, 3])
    expect(r[2].km).toBeNull()
  })

  test('a distância está em quilômetros', () => {
    // 0,1 grau de latitude = 11,1 km
    const [r] = nearestFirst([longe], { lat: -7.1, lng: -34.84 })
    expect(r.km).toBeCloseTo(11.1, 1)
  })
})

describe('busca por nome ou bairro', () => {
  const lista = [unidade(1, { name: 'USF Timbó I' }), unidade(2, { address: 'Rua Y, 2, Bancários' })]
  test('ignora acentos e maiúsculas', () => {
    expect(searchFacilities(lista, 'timbo').map((u) => u.id)).toEqual([1])
    expect(searchFacilities(lista, 'BANCARIOS').map((u) => u.id)).toEqual([2])
  })
  test('busca vazia devolve tudo', () => {
    expect(searchFacilities(lista, '  ')).toHaveLength(2)
  })
})

describe('como chegar', () => {
  test('usa a coordenada quando ela existe', () => {
    expect(directionsUrl(unidade(1, { lat: -7.1, lng: -34.8 }))).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=-7.1%2C-34.8',
    )
  })
  test('sem coordenada, usa nome e endereço', () => {
    expect(directionsUrl(unidade(1, { name: 'USF A', lat: null, lng: null }))).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=USF%20A%2C%20Rua%20X%2C%201%2C%20Centro%2C%20Jo%C3%A3o%20Pessoa%20-%20PB',
    )
  })
})

describe('dados das unidades', () => {
  test('todo ponto do mapa cai dentro de João Pessoa', () => {
    const fora = FACILITIES.filter(
      (u) => u.lat !== null && u.lng !== null && (u.lat < -7.27 || u.lat > -7.04 || u.lng < -34.98 || u.lng > -34.78),
    )
    expect(fora).toEqual([])
  })
  test('a UPA Cruz das Armas fica em Cruz das Armas (estava a 4 km do lugar)', () => {
    const upa = FACILITIES.find((u) => u.name.startsWith('UPA Cruz das Armas'))!
    const [{ km }] = nearestFirst([upa], { lat: -7.14328, lng: -34.89118 })
    expect(km).toBeLessThan(0.3)
  })
})
