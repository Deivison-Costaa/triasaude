'use client'

import { HeartPulse, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { DUR, EASE_OUT } from '@/lib/motion'

const bubbleVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
}

/**
 * Substitui o antigo PNG do hero: composição CSS/DOM pura com um
 * mini-preview de chat em glass e dois chips flutuantes.
 */
export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-[4/3.4] w-full max-w-md">
      {/* Painel de fundo: gradiente de marca a 10% + dot grid */}
      <div
        aria-hidden
        className="brand-gradient-bg absolute inset-0 rounded-3xl opacity-10 dark:opacity-20"
      />
      <div
        aria-hidden
        className="absolute inset-0 rounded-3xl opacity-[0.15] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px] text-foreground"
      />

      {/* Mini-preview de chat em glass */}
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: DUR.micro, delayChildren: 0.3 }}
        className="absolute inset-6 flex flex-col justify-center gap-3 rounded-2xl border border-white/50 bg-card/70 p-5 shadow-[var(--shadow-soft)] backdrop-blur-xl dark:border-white/10 dark:bg-card/60 dark:shadow-[var(--glow)]"
      >
        <motion.div
          variants={bubbleVariants}
          transition={{ duration: DUR.enter, ease: EASE_OUT }}
          className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          Estou com febre e dor de cabeça
        </motion.div>

        <motion.div
          variants={bubbleVariants}
          transition={{ duration: DUR.enter, ease: EASE_OUT }}
          className="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2 text-sm text-foreground"
        >
          Entendi. Há quanto tempo a febre começou e você já mediu a
          temperatura?
        </motion.div>

        <motion.div
          variants={bubbleVariants}
          transition={{ duration: DUR.enter, ease: EASE_OUT }}
          className="inline-flex w-fit items-center gap-2 rounded-full bg-level-2/15 px-3 py-1.5 text-xs font-semibold text-level-2"
        >
          Nível: Amarelo — procure uma UBS
        </motion.div>
      </motion.div>

      {/* Chips flutuantes */}
      <div
        style={shouldReduceMotion ? undefined : { animation: 'float-soft 6s ease-in-out infinite' }}
        className="absolute -left-4 top-6 flex items-center gap-2 rounded-full border border-white/50 bg-card/80 px-3 py-2 text-xs font-medium text-foreground shadow-[var(--shadow-soft)] backdrop-blur-xl dark:border-white/10"
      >
        <HeartPulse className="size-4 text-primary" />
        72 bpm
      </div>

      <div
        style={
          shouldReduceMotion
            ? undefined
            : { animation: 'float-soft 6s ease-in-out infinite', animationDelay: '-3s' }
        }
        className="absolute -right-4 bottom-8 flex items-center gap-2 rounded-full border border-white/50 bg-card/80 px-3 py-2 text-xs font-medium text-foreground shadow-[var(--shadow-soft)] backdrop-blur-xl dark:border-white/10"
      >
        <MapPin className="size-4 text-primary" />
        UBS a 1,2 km
      </div>
    </div>
  )
}
