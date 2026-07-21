'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { EASE_OUT, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

type CountUpProps = {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function CountUp({ value, prefix = '', suffix = '', duration = 1.2, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, {
    once: VIEWPORT.once,
    margin: VIEWPORT.margin as '0px 0px -80px 0px',
  })
  const shouldReduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0)

  useEffect(() => {
    if (!isInView) return

    if (shouldReduceMotion) {
      setDisplay(value)
      return
    }

    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest: number) => setDisplay(Math.round(latest)),
    })

    return () => controls.stop()
  }, [isInView, shouldReduceMotion, value, duration])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
