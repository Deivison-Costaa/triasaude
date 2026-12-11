'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { HeartPulse, ClipboardList, Menu, Stethoscope } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { HealthFormDialog } from '@/components/health-form-dialog'
import { ThemeToggle } from '@/components/theme-toggle'

const NAV_LINKS = [
  { label: 'Informações', href: '#informacoes' },
  { label: 'Prevenção', href: '#prevencao' },
  { label: 'Unidades', href: '#mapa' },
  { label: 'Triagem', href: '/chat' },
]

export function TopBar() {
  const [healthOpen, setHealthOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border/60 transition-all duration-300 ${
        scrolled
          ? 'bg-background/65 shadow-[var(--shadow-soft)] backdrop-blur-xl'
          : 'bg-background/80 backdrop-blur-md'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center gap-3 px-4 transition-all duration-300 sm:gap-4 sm:px-6 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HeartPulse className="size-5" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight">
            Tria<span className="text-primary">Saúde</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Button
              key={link.href}
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href={link.href}>{link.label}</Link>}
            />
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => setHealthOpen(true)}
          >
            <ClipboardList className="size-4" />
            Meus dados
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            render={
              <Link href="/chat" aria-label="Iniciar triagem">
                <Stethoscope className="size-4" />
                {/* Em celulares estreitos o texto estourava a largura da tela. */}
                <span className="hidden min-[430px]:inline">Iniciar triagem</span>
              </Link>
            }
          />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu">
                  <Menu className="size-5" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              {NAV_LINKS.map((link) => (
                <DropdownMenuItem
                  key={link.href}
                  render={<Link href={link.href}>{link.label}</Link>}
                />
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setHealthOpen(true)}>
                <ClipboardList className="size-4" />
                Meus dados de saúde
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <HealthFormDialog open={healthOpen} onOpenChange={setHealthOpen} />
    </header>
  )
}
