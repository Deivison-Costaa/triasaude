'use client'

import { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { MapPin, Phone, Clock, Loader2 } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { STAGGER, SPRING } from '@/lib/motion'
import {
  FACILITIES,
  FACILITY_META,
  type FacilityType,
} from '@/lib/facilities'

const ALL_TYPES: FacilityType[] = ['hospital', 'trauma', 'clinica', 'ubs']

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
  const shouldReduceMotion = useReducedMotion()

  function toggle(type: FacilityType) {
    setActiveTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type],
    )
  }

  const visible = useMemo(
    () => FACILITIES.filter((f) => activeTypes.includes(f.type)),
    [activeTypes],
  )

  // Stagger mais curto (linhas de lista) e sem transform quando reduced motion.
  const listVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: {}, visible: { transition: { staggerChildren: STAGGER.lines } } }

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
            Hospitais, unidades de trauma, clínicas e UBS na sua região. Filtre
            por tipo de atendimento.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mb-5 flex flex-wrap gap-2">
          {ALL_TYPES.map((type) => {
            const active = activeTypes.includes(type)
            return (
              <motion.button
                key={type}
                type="button"
                onClick={() => toggle(type)}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-transparent bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:bg-muted'
                }`}
                aria-pressed={active}
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: FACILITY_META[type].color }}
                />
                {FACILITY_META[type].label}
              </motion.button>
            )
          })}
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Wrapper do mapa anima SÓ opacity — nunca transform/scale no container Leaflet. */}
          <Reveal
            y={0}
            className="h-[420px] overflow-hidden rounded-3xl border border-border shadow-sm"
          >
            <MapInner activeTypes={activeTypes} />
          </Reveal>

          <RevealGroup
            key={activeTypes.join(',')}
            variants={listVariants}
            className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1"
          >
            {visible.length === 0 && (
              <RevealItem className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                Nenhum filtro ativo. Toque em um tipo de unidade acima para
                vê-las no mapa.
              </RevealItem>
            )}
            {visible.map((f) => {
              const meta = FACILITY_META[f.type]
              return (
                <RevealItem key={f.id}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={SPRING}
                    className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold leading-snug">{f.name}</h3>
                      <span
                        className="mt-1 shrink-0 rounded-full px-2 py-0.5 text-xs font-medium text-white"
                        style={{ backgroundColor: meta.color }}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <MapPin className="size-4 shrink-0 text-primary" />
                        {f.address}
                      </li>
                      <li className="flex items-center gap-2">
                        <Phone className="size-4 shrink-0 text-primary" />
                        {f.phone}
                      </li>
                      <li className="flex items-center gap-2">
                        <Clock className="size-4 shrink-0 text-primary" />
                        {f.hours}
                      </li>
                    </ul>
                  </motion.article>
                </RevealItem>
              )
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
