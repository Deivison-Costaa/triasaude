'use client'

import Link from 'next/link'
import { ArrowRight, ShieldCheck, Clock, Stethoscope, Info } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { CountUp } from '@/components/motion/count-up'
import { FACILITIES } from '@/lib/facilities'
import { HeroVisual } from '@/components/home/hero-visual'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Aurora backdrop — mais intensa e maior no dark (teal + verde) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -left-20 -top-32 size-[40rem] rounded-full bg-primary/20 blur-3xl dark:size-[52rem] dark:bg-primary/30"
          style={{ animation: 'aurora-drift 14s ease-in-out infinite alternate' }}
        />
        <div
          className="absolute -right-24 top-1/3 size-[40rem] rounded-full bg-[oklch(0.65_0.13_160)]/15 blur-3xl dark:size-[52rem] dark:bg-[oklch(0.72_0.16_155)]/25"
          style={{ animation: 'aurora-drift 14s ease-in-out infinite alternate-reverse' }}
        />
        {/* Grain sutil — só perceptível no dark */}
        <div className="bg-grain absolute inset-0 text-foreground opacity-0 dark:opacity-[0.04]" />
      </div>

      <RevealGroup
        initial="hidden"
        animate="visible"
        className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20"
      >
        <div className="flex flex-col gap-6">
          <RevealItem>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Stethoscope className="size-4" />
              Triagem inteligente, gratuita e imediata
            </span>
          </RevealItem>

          <RevealItem>
            <h1 className="text-balance font-serif text-4xl font-bold tracking-[-0.03em] leading-[1.05] sm:text-5xl lg:text-6xl">
              Entenda seus sintomas. Descubra{' '}
              <span className="text-gradient">o cuidado certo</span>.
            </h1>
          </RevealItem>

          <RevealItem>
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Converse com nosso assistente, responda algumas perguntas e
              receba em minutos uma orientação clara: cuidar em casa,
              procurar uma UBS ou buscar emergência — com o mapa das
              unidades mais próximas.
            </p>
          </RevealItem>

          <RevealItem className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/chat"
              className={cn(buttonVariants({ size: 'lg' }), 'text-base')}
            >
              Começar triagem
              <ArrowRight className="size-5" />
            </Link>
            <Link
              href="#mapa"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'text-base',
              )}
            >
              Ver unidades próximas
            </Link>
          </RevealItem>

          <RevealItem className="mt-2 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />
              Sem cadastro
            </span>
            <span className="flex items-center gap-2">
              <Clock className="size-4 text-primary" />
              Disponível 24h
            </span>
            <span className="flex items-center gap-2">
              <Stethoscope className="size-4 text-primary" />
              Projeto de extensão da UFPB
            </span>
          </RevealItem>
        </div>

        <RevealItem>
          <HeroVisual />
        </RevealItem>
      </RevealGroup>

      <div className="relative border-y border-border/60 bg-secondary/40">
        <div aria-hidden className="brand-gradient-bg absolute inset-x-0 top-0 h-px" />
        <RevealGroup className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 md:grid-cols-4">
          <RevealItem className="flex flex-col gap-1">
            <span className="text-glow-number text-2xl font-bold text-primary">
              <CountUp value={FACILITIES.length} />
            </span>
            <span className="text-sm text-muted-foreground">
              Unidades públicas no mapa
            </span>
          </RevealItem>
          <RevealItem className="flex flex-col gap-1">
            <span className="text-glow-number text-2xl font-bold text-primary">24/7</span>
            <span className="text-sm text-muted-foreground">
              Atendimento do assistente
            </span>
          </RevealItem>
          <RevealItem className="flex flex-col gap-1">
            <span className="text-glow-number text-2xl font-bold text-primary">
              <CountUp value={3} />
            </span>
            <span className="text-sm text-muted-foreground">
              Níveis de urgência
            </span>
          </RevealItem>
          <RevealItem className="flex flex-col gap-1">
            <span className="text-glow-number text-2xl font-bold text-primary">
              <CountUp value={100} suffix="%" />
            </span>
            <span className="text-sm text-muted-foreground">
              Gratuito para usar
            </span>
          </RevealItem>
        </RevealGroup>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <p className="flex items-center justify-center gap-2 rounded-lg border border-level-2/30 bg-level-2/10 px-4 py-3 text-center text-xs text-foreground/80">
          <Info className="size-4 shrink-0 text-level-2" />
          Aviso: a TriaSaúde oferece orientação inicial e não substitui
          avaliação médica presencial. Em emergências, ligue para o SAMU 192.
        </p>
      </div>
    </section>
  )
}
