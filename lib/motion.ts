export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const DUR = { micro: 0.18, base: 0.3, enter: 0.55, hero: 0.7 }

export const STAGGER = { cards: 0.08, lines: 0.05 }

export const VIEWPORT = { once: true, margin: '0px 0px -80px 0px' }

export const SPRING = { type: 'spring', stiffness: 300, damping: 24 } as const

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.enter, ease: EASE_OUT },
  },
}
