'use client'

import Link from 'next/link'
import { House, Building2, Siren, ArrowUpRight, Phone } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { DUR, EASE_OUT, STAGGER } from '@/lib/motion'
import { cn } from '@/lib/utils'
import type { UrgencyPayload } from '@/lib/triage-engine'

const LEVEL_STYLES = {
  1: {
    icon: House,
    border: 'border-level-1/30',
    bg: 'bg-level-1/10',
    tile: 'bg-level-1/15 text-level-1',
    accent: 'text-level-1',
  },
  2: {
    icon: Building2,
    border: 'border-level-2/30',
    bg: 'bg-level-2/10',
    tile: 'bg-level-2/15 text-level-2',
    accent: 'text-level-2',
  },
  3: {
    icon: Siren,
    border: 'border-level-3/30',
    bg: 'bg-level-3/10',
    tile: 'bg-level-3/15 text-level-3',
    accent: 'text-level-3',
  },
} as const

/**
 * Renderiza a part `data-urgency` emitida por `runTriage` ao final de uma
 * triagem: card colorido pelos tokens de nível, ícone, título, lista de
 * orientações (reveal por linha) e link para o mapa de unidades.
 */
export function UrgencyCard({ urgency }: { urgency: UrgencyPayload }) {
  const shouldReduceMotion = useReducedMotion()
  const style = LEVEL_STYLES[urgency.level]
  const Icon = style.icon

  const listVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : STAGGER.lines },
    },
  }

  const itemVariants: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }
    : {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE_OUT } },
      }

  return (
    <div
      className={cn(
        // `isolate`: sem ele o fundo colorido (-z-10) fica atrás do fundo da página.
        'relative isolate mt-1 overflow-hidden rounded-2xl border-l-4 p-4 sm:p-5',
        style.border,
      )}
    >
      <motion.div
        aria-hidden
        className={cn('absolute inset-0 -z-10 origin-left', style.bg)}
        initial={shouldReduceMotion ? { opacity: 0 } : { scaleX: 0 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { scaleX: 1 }}
        transition={{ duration: DUR.enter, ease: EASE_OUT }}
      />

      <div className="flex items-start gap-3">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl',
            style.tile,
          )}
          aria-hidden
        >
          <Icon className="size-5" />
        </span>

        <div className="min-w-0 flex-1">
          <p className={cn('text-sm font-semibold', style.accent)}>{urgency.title}</p>

          <motion.ul
            className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-foreground/80"
            initial="hidden"
            animate="visible"
            variants={listVariants}
          >
            {urgency.advice.map((item) => (
              <motion.li key={item} className="flex gap-2" variants={itemVariants}>
                <span
                  aria-hidden
                  className={cn('mt-1.5 size-1 shrink-0 rounded-full bg-current', style.accent)}
                />
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            {urgency.phone && (
              <a
                href={`tel:${urgency.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-level-3 px-4 py-2 text-sm font-semibold text-white dark:text-black"
              >
                <Phone className="size-4" aria-hidden />
                Ligar {urgency.phone} {urgency.phone === '192' ? '(SAMU)' : '(CVV)'}
              </a>
            )}
            {urgency.facility !== 'casa' && (
              <Link
                href={urgency.facility === 'upa' ? '/?unidades=emergencia#mapa' : '/?unidades=ubs,policlinica#mapa'}
                className={cn(
                  'group inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline',
                  style.accent,
                )}
              >
                Ver unidades no mapa
                <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
