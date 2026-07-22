'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { AnimatePresence, motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DUR } from '@/lib/motion'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        aria-label="Alternar tema"
        disabled
        className="text-muted-foreground"
      >
        <Sun className="size-4" />
      </Button>
    )
  }

  const isDark = resolvedTheme === 'dark'

  return (
    // Wrapper carrega o glow (box-shadow ficaria clipado se aplicado no
    // próprio Button, que precisa de overflow-hidden para a transição dos
    // ícones).
    <span className="inline-flex rounded-lg dark:shadow-[var(--glow)]">
      <Button
        variant="ghost"
        size="icon"
        aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        className="relative overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: DUR.base }}
              className="flex items-center justify-center"
            >
              <Moon className="size-4" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
              transition={{ duration: DUR.base }}
              className="flex items-center justify-center"
            >
              <Sun className="size-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </span>
  )
}
