'use client'

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'motion/react'
import { DUR, EASE_OUT, STAGGER, VIEWPORT } from '@/lib/motion'

type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number
  y?: number
}

/**
 * Entrada única (fade + translateY) disparada por `whileInView`.
 * Reduced motion: só opacity, sem transform.
 */
export function Reveal({ delay = 0, y = 24, className, children, ...props }: RevealProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.enter, ease: EASE_OUT, delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER.cards } },
}

const groupVariantsReduced: Variants = {
  hidden: {},
  visible: {},
}

type RevealGroupProps = HTMLMotionProps<'div'>

/**
 * Contêiner de stagger. Por padrão anima via `whileInView` (once).
 * Para sequências no load (ex.: hero acima da dobra), passe
 * `initial="hidden"` e `animate="visible"` explicitamente — eles
 * têm prioridade sobre o comportamento padrão de whileInView.
 */
export function RevealGroup({
  className,
  children,
  initial,
  animate,
  whileInView,
  viewport,
  variants,
  ...props
}: RevealGroupProps) {
  const shouldReduceMotion = useReducedMotion()
  const isLoadMode = initial !== undefined || animate !== undefined

  const resolvedVariants = variants ?? (shouldReduceMotion ? groupVariantsReduced : groupVariants)

  return (
    <motion.div
      className={className}
      variants={resolvedVariants}
      initial={initial ?? 'hidden'}
      {...(isLoadMode
        ? { animate: animate ?? 'visible' }
        : { whileInView: whileInView ?? 'visible', viewport: viewport ?? VIEWPORT })}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type RevealItemProps = HTMLMotionProps<'div'> & { y?: number }

/** Filho de RevealGroup: fadeUp controlado pelas variants do pai. */
export function RevealItem({ className, children, y = 24, variants, ...props }: RevealItemProps) {
  const shouldReduceMotion = useReducedMotion()

  const itemVariants: Variants =
    variants ??
    (shouldReduceMotion
      ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }
      : {
          hidden: { opacity: 0, y },
          visible: { opacity: 1, y: 0, transition: { duration: DUR.enter, ease: EASE_OUT } },
        })

  return (
    <motion.div className={className} variants={itemVariants} {...props}>
      {children}
    </motion.div>
  )
}
