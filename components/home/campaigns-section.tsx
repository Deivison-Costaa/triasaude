'use client'

import { useState } from 'react'
import { Syringe, Sun, Bug, HeartHandshake, Ribbon, ArrowUpRight, Newspaper } from 'lucide-react'
import { motion } from 'motion/react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SPRING } from '@/lib/motion'
import { NewsDialog } from '@/components/home/news-dialog'
import type { HealthNewsTopicKey } from '@/lib/health-news'

const CAMPAIGNS: Array<{
  icon: typeof Syringe
  tag: string
  status: string
  title: string
  text: string
  href: string
  topicKey: HealthNewsTopicKey
  stat: { value: string; label: string; source: string }
}> = [
  {
    icon: Syringe,
    tag: 'Vacinação',
    status: 'Anual',
    title: 'Campanha contra a gripe (Influenza)',
    text: 'A campanha nacional de vacinação contra a gripe acontece todo ano e protege idosos, crianças, gestantes e profissionais de saúde. A dose é gratuita nas UBSs.',
    href: 'https://www.gov.br/saude/pt-br/vacinacao',
    topicKey: 'vacinacao',
    stat: {
      value: '50,1%',
      label: 'de cobertura vacinal em idosos contra a gripe em 2024 (meta é 90%)',
      source: 'Ministério da Saúde (SIVEP-Gripe), 2024',
    },
  },
  {
    icon: Bug,
    tag: 'Arboviroses',
    status: 'Atenção',
    title: 'Combate à dengue, zika e chikungunya',
    text: 'O Aedes aegypti se reproduz em água parada. Cerca de 75% dos criadouros estão dentro das casas: 10 minutos por semana eliminam a maioria deles.',
    href: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dengue',
    topicKey: 'dengue',
    stat: {
      value: '75%',
      label: 'dos focos do Aedes aegypti são encontrados dentro das residências',
      source: 'SES-SP, 2026',
    },
  },
  {
    icon: Ribbon,
    tag: 'Prevenção',
    status: 'Anual',
    title: 'Outubro Rosa e Novembro Azul',
    text: 'O câncer de mama é o mais comum entre mulheres no Brasil; detectado cedo, as chances de cura podem chegar a 95%. Pelo SUS, mamografia de rotina dos 50 aos 74 anos, a cada dois anos; dos 40 aos 49, converse na UBS sobre fazer o exame.',
    href: 'https://www.gov.br/inca/pt-br',
    topicKey: 'cancer',
    stat: {
      value: '95%',
      label: 'de chance de cura quando o câncer de mama é diagnosticado precocemente',
      source: 'FEMAMA, via Febrasgo, 2024',
    },
  },
  {
    icon: HeartHandshake,
    tag: 'Saúde mental',
    status: 'Contínua',
    title: 'Setembro Amarelo',
    text: 'Falar salva vidas. O CVV oferece apoio emocional gratuito e sigiloso 24h pelo 188, por chat e e-mail.',
    href: 'https://cvv.org.br',
    topicKey: 'mental',
    stat: {
      value: '2 milhões',
      label: 'de atendimentos do CVV por ano, pelo telefone 188, chat e e-mail',
      source: 'CVV, 2025',
    },
  },
  {
    icon: Sun,
    tag: 'Pele',
    status: 'Verão',
    title: 'Proteção solar',
    text: 'O câncer de pele é o mais frequente no país (cerca de um terço dos casos de câncer). Protetor FPS 30+ e sombra entre 10h e 16h.',
    href: 'https://www.sbd.org.br',
    topicKey: 'cancer',
    stat: {
      value: '263 mil',
      label: 'casos de câncer de pele não melanoma por ano no Brasil (o tipo mais frequente)',
      source: 'INCA, estimativa 2026-2028',
    },
  },
]

export function CampaignsSection() {
  const [activeTopic, setActiveTopic] = useState<HealthNewsTopicKey | null>(null)

  return (
    <section id="prevencao" className="scroll-mt-20 bg-secondary/30 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
            Campanhas de prevenção
          </span>
          <h2 className="text-balance font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Prevenir é o melhor remédio
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Fique por dentro das campanhas de saúde pública e participe.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAMPAIGNS.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={SPRING}
                className="group h-full"
              >
                <Card className="flex h-full flex-col hover:shadow-[var(--shadow-lift)]">
                  <CardContent className="flex flex-1 flex-col gap-3 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                        <c.icon className="size-5" />
                      </span>
                      <Badge variant="secondary">{c.status}</Badge>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {c.tag}
                    </span>
                    <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {c.text}
                    </p>
                    <div className="mt-auto rounded-xl border border-border/60 bg-secondary/40 px-3 py-2.5">
                      <p className="leading-snug">
                        <span className="text-lg font-semibold tabular-nums text-foreground">
                          {c.stat.value}
                        </span>{' '}
                        <span className="text-sm text-muted-foreground">{c.stat.label}</span>
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Fonte: {c.stat.source}
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-between gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="group/link px-0 text-primary"
                      nativeButton={false}
                      render={
                        <a href={c.href} target="_blank" rel="noopener noreferrer" />
                      }
                    >
                      Saiba mais
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Ver notícias sobre ${c.title}`}
                      onClick={() => setActiveTopic(c.topicKey)}
                    >
                      <Newspaper className="size-4" />
                      Notícias
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <NewsDialog topicKey={activeTopic} onClose={() => setActiveTopic(null)} />
    </section>
  )
}
