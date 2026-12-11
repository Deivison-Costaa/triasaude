'use client'

import { useState } from 'react'
import {
  Stethoscope,
  Building2,
  Users,
  Siren,
  Microscope,
  HeartPulse,
  Bug,
  Brain,
  Activity,
  Syringe,
  Newspaper,
  Ambulance,
  MapPin,
} from 'lucide-react'
import { motion } from 'motion/react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { CountUp } from '@/components/motion/count-up'
import { SPRING } from '@/lib/motion'
import { NewsDialog } from '@/components/home/news-dialog'
import { HEALTH_NEWS, type HealthNewsTopicKey } from '@/lib/health-news'

type StatTile = {
  icon: typeof Stethoscope
  kind: 'count' | 'static'
  value: number
  display?: string
  suffix?: string
  label: string
  detail: string
  source: string
  topicKey: HealthNewsTopicKey
}

const STATS: StatTile[] = [
  {
    icon: Stethoscope,
    kind: 'count',
    value: 76,
    suffix: '%',
    label: 'da população depende diretamente do SUS',
    detail: '2,8 bilhões de atendimentos por ano no país.',
    source: 'Fonte: Agência Brasil (EBC), 2025',
    topicKey: 'sus',
  },
  {
    icon: Building2,
    kind: 'static',
    value: 45700,
    display: '45,7 mil',
    label: 'Unidades Básicas de Saúde em funcionamento',
    detail: 'Presentes em 5.565 municípios brasileiros.',
    source: 'Fonte: Ministério da Saúde / FAPESP, 2025',
    topicKey: 'ubs',
  },
  {
    icon: Users,
    kind: 'count',
    value: 70,
    suffix: '%',
    label: 'de cobertura da Estratégia Saúde da Família',
    detail: 'Mais de 52 mil equipes atuando em 5,5 mil municípios.',
    source: 'Fonte: Ministério da Saúde / Fiocruz Radis, 2024',
    topicKey: 'esf',
  },
  {
    icon: Siren,
    kind: 'count',
    value: 90,
    suffix: '%',
    label: 'da população já é coberta pelo SAMU 192',
    detail: 'Mais de 190 milhões de pessoas em 4.206 municípios.',
    source: 'Fonte: Ministério da Saúde, 2024/2025',
    topicKey: 'samu',
  },
  {
    icon: Microscope,
    kind: 'static',
    value: 781000,
    display: '781 mil',
    label: 'novos casos de câncer estimados por ano',
    detail: 'Estimativa oficial para o triênio 2026–2028.',
    source: 'Fonte: INCA, estimativa 2026-2028',
    topicKey: 'cancer',
  },
  {
    icon: HeartPulse,
    kind: 'count',
    value: 95,
    suffix: '%',
    label: 'de chance de cura no câncer de mama',
    detail: 'Quando o diagnóstico é feito precocemente.',
    source: 'Fonte: FEMAMA / Febrasgo, 2024',
    topicKey: 'cancer-mama',
  },
  {
    icon: Bug,
    kind: 'count',
    value: 6022,
    label: 'óbitos confirmados por dengue em 2024',
    detail: 'Ano com o maior número de casos já registrado no país.',
    source: 'Fonte: Ministério da Saúde (Poder360), 2024',
    topicKey: 'dengue',
  },
  {
    icon: Brain,
    kind: 'static',
    value: 26.8,
    display: '26,8%',
    label: 'da população relata sofrer de ansiedade',
    detail: 'E 12,7% convive com depressão, segundo o mesmo estudo.',
    source: 'Fonte: Covitel (Vital Strategies/UFPel), 2023',
    topicKey: 'ansiedade',
  },
  {
    icon: Activity,
    kind: 'static',
    value: 29.7,
    display: '29,7%',
    label: 'dos adultos brasileiros têm hipertensão',
    detail: 'Quase 1 em cada 3 adultos nas capitais do país.',
    source: 'Fonte: Ministério da Saúde — Vigitel, 2024',
    topicKey: 'hipertensao',
  },
]

const JP_STATS: StatTile[] = [
  {
    icon: Bug,
    kind: 'count',
    value: 7339,
    label: 'casos prováveis de dengue na Paraíba em 2025',
    detail:
      'Queda de 47,65% frente a 2024, com 9 óbitos confirmados no estado (5 em João Pessoa).',
    source: 'Fonte: PB Agora, citando boletim da SES-PB, 2025',
    topicKey: 'dengue',
  },
  {
    icon: Users,
    kind: 'static',
    value: 94.31,
    display: '94,31%',
    label: 'de cobertura da Estratégia Saúde da Família em João Pessoa',
    detail:
      '93 prédios de USF e 203 equipes, com cerca de 23 mil atendimentos por mês na capital.',
    source: 'Fonte: Prefeitura Municipal de João Pessoa, 2024',
    topicKey: 'esf',
  },
  {
    icon: Siren,
    kind: 'static',
    value: 256590,
    display: '256,6 mil',
    label: 'chamados atendidos pelo SAMU 192 de João Pessoa em 2024',
    detail:
      'Frota de 22 viaturas cobrindo a capital e mais de 60 municípios paraibanos.',
    source: 'Fonte: Prefeitura Municipal de João Pessoa (SAMU-JP), 2025',
    topicKey: 'samu',
  },
  {
    icon: Ambulance,
    kind: 'static',
    value: 27,
    display: '27',
    label: 'atendimentos por dia por acidentes de moto no Hospital de Trauma de JP',
    detail:
      '9.787 atendimentos em 2025, número praticamente estável frente aos 9.786 de 2024.',
    source: 'Fonte: Frances News, citando o Hospital de Trauma de João Pessoa, 2025',
    topicKey: 'samu',
  },
]

const VACCINE_COMPARISON = {
  before: { yearLabel: '2024', value: 255, display: '255 mil' },
  after: { yearLabel: '2025', value: 50, display: '50 mil' },
  max: 255,
}

export function HealthDataSection() {
  const [activeTopic, setActiveTopic] = useState<HealthNewsTopicKey | null>(null)

  return (
    <section id="dados" className="scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
            Panorama da saúde no Brasil
          </span>
          <h2 className="text-balance font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Números que mostram por que a triagem certa importa
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Dados oficiais sobre o sistema de saúde, doenças e hábitos dos
            brasileiros — para você entender o contexto por trás de cada
            orientação.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat) => {
            const topicTitle = HEALTH_NEWS[stat.topicKey].title
            return (
              <RevealItem key={stat.label} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={SPRING}
                  className="group h-full"
                >
                  <Card
                    role="button"
                    tabIndex={0}
                    aria-label={`Ver notícias sobre ${topicTitle}`}
                    onClick={() => setActiveTopic(stat.topicKey)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveTopic(stat.topicKey)
                      }
                    }}
                    className="h-full cursor-pointer hover:shadow-[var(--shadow-lift)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <CardHeader className="flex-row items-start justify-between">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                        <stat.icon className="size-5" />
                      </span>
                      <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Newspaper className="size-3.5" />
                        ver notícias
                      </span>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                      <p className="text-glow-number text-3xl font-bold tabular-nums tracking-tight sm:text-4xl">
                        {stat.kind === 'count' ? (
                          <CountUp value={stat.value} suffix={stat.suffix ?? ''} />
                        ) : (
                          stat.display
                        )}
                      </p>
                      <p className="font-medium leading-snug">{stat.label}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {stat.detail}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {stat.source}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <Reveal className="mb-6 mt-12 flex flex-col gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            <MapPin className="size-3.5" />
            De olho em João Pessoa
          </span>
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
            Recorte local, direto da Paraíba: dengue, atenção básica e urgência
            na capital.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JP_STATS.map((stat) => {
            const topicTitle = HEALTH_NEWS[stat.topicKey].title
            return (
              <RevealItem key={stat.label} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={SPRING}
                  className="group h-full"
                >
                  <Card
                    role="button"
                    tabIndex={0}
                    aria-label={`Ver notícias sobre ${topicTitle}`}
                    onClick={() => setActiveTopic(stat.topicKey)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveTopic(stat.topicKey)
                      }
                    }}
                    className="h-full cursor-pointer hover:shadow-[var(--shadow-lift)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <CardHeader className="flex-row items-start justify-between">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                        <stat.icon className="size-4.5" />
                      </span>
                      <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Newspaper className="size-3.5" />
                        ver notícias
                      </span>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                      <p className="text-glow-number text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">
                        {stat.kind === 'count' ? (
                          <CountUp value={stat.value} suffix={stat.suffix ?? ''} />
                        ) : (
                          stat.display
                        )}
                      </p>
                      <p className="text-sm font-medium leading-snug">{stat.label}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {stat.detail}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {stat.source}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <NewsDialog topicKey={activeTopic} onClose={() => setActiveTopic(null)} />

        <Reveal className="mt-12 rounded-3xl border border-border bg-secondary/30 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2">
            <Syringe className="size-5 text-primary" />
            <h3 className="text-xl font-semibold">
              Crianças sem nenhuma dose de vacina caiu 80%
            </h3>
          </div>
          <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            O número de crianças brasileiras que não receberam nenhuma dose de
            vacina despencou entre 2024 e 2025 — um dos resultados mais fortes
            da vacinação infantil no país.
          </p>

          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-3">
              <span className="w-12 shrink-0 text-sm text-muted-foreground">
                {VACCINE_COMPARISON.before.yearLabel}
              </span>
              <div className="h-9 flex-1 rounded-[4px] bg-muted">
                <div
                  className="flex h-full items-center justify-end rounded-[4px] bg-primary px-3"
                  style={{
                    width: `${(VACCINE_COMPARISON.before.value / VACCINE_COMPARISON.max) * 100}%`,
                  }}
                >
                  <span className="text-xs font-semibold tabular-nums text-primary-foreground">
                    {VACCINE_COMPARISON.before.display}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-12 shrink-0 text-sm text-muted-foreground">
                {VACCINE_COMPARISON.after.yearLabel}
              </span>
              <div className="h-9 flex-1 rounded-[4px] bg-muted">
                <div
                  className="flex h-full items-center justify-end rounded-[4px] bg-primary px-3"
                  style={{
                    width: `${(VACCINE_COMPARISON.after.value / VACCINE_COMPARISON.max) * 100}%`,
                  }}
                >
                  <span className="text-xs font-semibold tabular-nums text-primary-foreground">
                    {VACCINE_COMPARISON.after.display}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Fonte: Cofen, com base em dados WUENIC (OMS/UNICEF), 2025
          </p>
        </Reveal>

        <Reveal className="mt-8 text-center text-xs text-muted-foreground">
          Dados oficiais: Ministério da Saúde, INCA, IBGE e OMS — consultados
          em julho e dezembro de 2026.
        </Reveal>
      </div>
    </section>
  )
}
