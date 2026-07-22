'use client'

import type { ReactNode } from 'react'
import {
  Droplet,
  Moon,
  Activity,
  Apple,
  Brain,
  Thermometer,
  Lightbulb,
  House,
  Building2,
  Siren,
} from 'lucide-react'
import { motion } from 'motion/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SPRING } from '@/lib/motion'

interface InfoCard {
  icon: typeof Droplet
  title: string
  text: ReactNode
  source?: string
}

const TIPS: InfoCard[] = [
  {
    icon: Droplet,
    title: 'Hidratação',
    text: 'Beba cerca de 2 litros de água por dia. A sede já é um sinal de desidratação leve.',
  },
  {
    icon: Moon,
    title: 'Sono de qualidade',
    text: 'Adultos precisam de 7 a 9 horas de sono para recuperar o corpo e a mente.',
  },
  {
    icon: Activity,
    title: 'Movimento diário',
    text: (
      <>
        A OMS recomenda de{' '}
        <span className="tabular-nums">150</span> a{' '}
        <span className="tabular-nums">300</span> minutos de atividade moderada
        por semana. No Brasil, apenas{' '}
        <span className="tabular-nums">42,3%</span> dos adultos alcançam essa
        meta.
      </>
    ),
    source: 'Fonte: OPAS/OMS, 2020; Vigitel/Ministério da Saúde, 2024',
  },
  {
    icon: Apple,
    title: 'Alimentação',
    text: 'Metade do prato com vegetais e frutas melhora a imunidade e a digestão.',
  },
]

const FACTS: InfoCard[] = [
  {
    icon: Brain,
    title: 'Seu cérebro nunca desliga',
    text: 'Durante o sono ele organiza memórias e elimina toxinas acumuladas no dia.',
  },
  {
    icon: Thermometer,
    title: 'Febre é defesa',
    text: 'O aumento de temperatura ajuda o sistema imune a combater infecções.',
  },
  {
    icon: Activity,
    title: 'Coração incansável',
    text: 'Ele bate cerca de 100 mil vezes por dia, bombeando sangue por todo o corpo.',
  },
]

const URGENCY_LEVELS = [
  {
    icon: House,
    level: 1,
    title: 'Cuidado em casa',
    text: 'Sintomas leves. Hidrate-se, descanse e observe por 48h. Retorne à triagem se algo mudar.',
    cardClasses: 'bg-level-1/10 border-l-level-1/30',
    tileClasses: 'bg-level-1/15 text-level-1',
    halo: false,
  },
  {
    icon: Building2,
    level: 2,
    title: 'Procure UBS ou clínica',
    text: 'Sintomas persistentes ou moderados. Agende atendimento em uma UBS ou clínica nos próximos dias.',
    cardClasses: 'bg-level-2/10 border-l-level-2/30',
    tileClasses: 'bg-level-2/15 text-level-2',
    halo: false,
  },
  {
    icon: Siren,
    level: 3,
    title: 'Emergência — SAMU 192',
    text: 'Sinais de alerta graves. Vá ao pronto-socorro mais próximo ou ligue já para o SAMU: 192.',
    cardClasses: 'bg-level-3/10 border-l-level-3/30',
    tileClasses: 'bg-level-3/15 text-level-3',
    halo: true,
  },
] as const

export function InfoSection() {
  return (
    <section id="informacoes" className="scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
            Informações de saúde
          </span>
          <h2 className="text-balance font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Cuide-se com hábitos simples
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Pequenas escolhas diárias fazem grande diferença na sua saúde a longo
            prazo. Comece por aqui.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TIPS.map((tip) => (
            <RevealItem key={tip.title} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={SPRING}
                className="group h-full"
              >
                <Card className="h-full hover:shadow-[var(--shadow-lift)]">
                  <CardHeader>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                      <tip.icon className="size-5" />
                    </span>
                    <CardTitle className="pt-2 text-lg">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
                    <p>{tip.text}</p>
                    {tip.source ? (
                      <p className="text-xs text-muted-foreground">{tip.source}</p>
                    ) : null}
                  </CardContent>
                </Card>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 rounded-3xl border border-border bg-secondary/30 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2">
            <Lightbulb className="size-5 text-primary" />
            <h3 className="text-xl font-semibold">Curiosidades do corpo humano</h3>
          </div>
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {FACTS.map((fact) => (
              <RevealItem key={fact.title} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={SPRING}
                  className="group flex h-full flex-col gap-2 rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                    <fact.icon className="size-5" />
                  </span>
                  <p className="font-medium">{fact.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {fact.text}
                  </p>
                  {fact.source ? (
                    <p className="text-xs text-muted-foreground">{fact.source}</p>
                  ) : null}
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>

        <div className="mt-12">
          <Reveal className="mb-6 flex flex-col gap-2">
            <h3 className="text-xl font-semibold">Como classificamos sua triagem</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Ao final da conversa, o assistente aponta um nível de urgência para
              orientar seu próximo passo.
            </p>
          </Reveal>

          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {URGENCY_LEVELS.map((item) => (
              <RevealItem key={item.level} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={SPRING}
                  className={`group relative flex h-full flex-col gap-2 overflow-hidden rounded-2xl border-l-4 p-5 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] ${item.cardClasses}`}
                >
                  {item.halo ? (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-level-3/20 motion-safe:animate-pulse"
                    />
                  ) : null}
                  <span
                    className={`relative flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${item.tileClasses}`}
                  >
                    <item.icon className="size-5" />
                  </span>
                  <p className="relative font-semibold">{item.title}</p>
                  <p className="relative text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
