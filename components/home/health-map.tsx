'use client'

import { useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { Clock, Loader2, LocateFixed, MapPin, Navigation, Phone, Search } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  directionsUrl,
  FACILITIES,
  FACILITIES_DATE,
  FACILITY_META,
  nearestFirst,
  searchFacilities,
  type FacilityType,
  type Position,
} from '@/lib/facilities'

const ALL_TYPES = Object.keys(FACILITY_META) as FacilityType[]
const PAGE_SIZE = 10

const MapInner = dynamic(() => import('@/components/home/map-inner'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-muted">
      <Loader2 className="size-6 animate-spin text-primary" />
    </div>
  ),
})

export function HealthMap() {
  const [activeTypes, setActiveTypes] = useState<FacilityType[]>(ALL_TYPES)
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState<Position | null>(null)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [limit, setLimit] = useState(PAGE_SIZE)

  // O cartão de urgência do chat abre o mapa já filtrado: /?unidades=emergencia#mapa
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('unidades')?.split(',') ?? []
    const types = ALL_TYPES.filter((t) => wanted.includes(t))
    if (types.length > 0) setActiveTypes(types)
  }, [])

  function toggle(type: FacilityType) {
    setActiveTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
    setLimit(PAGE_SIZE)
  }

  function locate() {
    if (!navigator.geolocation) {
      setLocationError('Seu navegador não informa a localização. Busque pelo bairro.')
      return
    }
    setLocating(true)
    setLocationError(null)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition({ lat: coords.latitude, lng: coords.longitude })
        setLimit(PAGE_SIZE)
        setLocating(false)
      },
      () => {
        setLocationError('Não foi possível obter sua localização. Busque pelo bairro.')
        setLocating(false)
      },
      { timeout: 10_000, maximumAge: 300_000 },
    )
  }

  const visible = useMemo(
    () => searchFacilities(FACILITIES.filter((f) => activeTypes.includes(f.type)), query),
    [activeTypes, query],
  )
  const results = useMemo(
    () => (position ? nearestFirst(visible, position) : visible.map((facility) => ({ facility, km: null }))),
    [visible, position],
  )

  const [year, month, day] = FACILITIES_DATE.split('-')

  return (
    <section id="mapa" className="scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-8 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Unidades de saúde
          </span>
          <h2 className="text-balance font-serif text-3xl font-bold tracking-tight">
            Encontre atendimento perto de você
          </h2>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            {FACILITIES.length} unidades públicas de João Pessoa - PB. Use sua localização para ver as
            mais próximas ou busque pelo nome ou bairro.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mb-5 flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button type="button" onClick={locate} disabled={locating}>
              {locating ? <Loader2 className="size-4 animate-spin" /> : <LocateFixed className="size-4" />}
              {position ? 'Atualizar minha localização' : 'Ver as mais próximas de mim'}
            </Button>
            <div className="relative sm:w-80">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setLimit(PAGE_SIZE)
                }}
                aria-label="Buscar unidade por nome ou bairro"
                placeholder="Nome ou bairro"
                className="pl-9"
              />
            </div>
          </div>
          <p role="status" className="text-sm text-muted-foreground empty:hidden">
            {locationError ??
              (position
                ? 'Distâncias em linha reta. Sua localização é usada só neste navegador.'
                : '')}
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_TYPES.map((type) => {
              const active = activeTypes.includes(type)
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggle(type)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-transparent bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:bg-muted'
                  }`}
                  aria-pressed={active}
                >
                  <span
                    className="size-2.5 rounded-full ring-1 ring-white"
                    style={{ backgroundColor: FACILITY_META[type].color }}
                  />
                  {FACILITY_META[type].label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Wrapper do mapa anima SÓ opacity — nunca transform/scale no container Leaflet.
              `isolate` prende os z-index do Leaflet: sem isso o mapa cobre o cabeçalho e os diálogos. */}
          <Reveal
            y={0}
            className="isolate h-[420px] overflow-hidden rounded-3xl border border-border shadow-sm lg:h-[560px]"
          >
            <MapInner facilities={visible} position={position} />
          </Reveal>

          <div className="flex max-h-[560px] flex-col gap-3 overflow-y-auto pr-1">
            {results.length === 0 && (
              <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                {activeTypes.length === 0
                  ? 'Nenhum filtro ativo. Toque em um tipo de unidade acima.'
                  : 'Nenhuma unidade encontrada. Tente outro nome ou bairro.'}
              </p>
            )}
            {results.slice(0, limit).map(({ facility: f, km }) => {
              const meta = FACILITY_META[f.type]
              return (
                <article
                  key={f.id}
                  className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold leading-snug">{f.name}</h3>
                    <span
                      className="mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-medium text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      {meta.label}
                    </span>
                  </div>
                  {f.note && <p className="mt-1 text-sm font-medium text-foreground/80">{f.note}</p>}
                  <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {f.address}
                    </li>
                    {f.phone && (
                      <li className="flex items-center gap-2">
                        <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                        <a href={`tel:+55${f.phone.replace(/\D/g, '')}`} className="hover:underline">
                          {f.phone}
                        </a>
                      </li>
                    )}
                    <li className="flex items-center gap-2">
                      <Clock className="size-4 shrink-0 text-primary" aria-hidden />
                      {f.hours}
                    </li>
                  </ul>
                  <a
                    href={directionsUrl(f)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <Navigation className="size-4" aria-hidden />
                    Como chegar
                    {km !== null && (
                      <span className="text-muted-foreground">
                        · {km.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km
                      </span>
                    )}
                  </a>
                </article>
              )
            })}
            {results.length > limit && (
              <Button type="button" variant="outline" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                Mostrar mais ({results.length - limit})
              </Button>
            )}
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Fonte: CNES/Ministério da Saúde, consultado em {day}/{month}/{year}. Confirme horário e telefone
          antes de sair de casa; em emergência, ligue 192.
        </p>
      </div>
    </section>
  )
}
