'use client'

import { GraduationCap, Users, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'

/**
 * Seção "Sobre o projeto" — projeto de extensão da UFPB.
 * Conteúdo alinhado com a seção 6 do README.md.
 */
const PROJECT_ABOUT = [
  'O TriaSaúde é um projeto de extensão universitária concebido e desenvolvido no âmbito do Centro de Informática da Universidade Federal da Paraíba (UFPB). A proposta é conectar o conhecimento científico e tecnológico produzido na universidade com as demandas reais da sociedade e do SUS.',
  'Mais do que um assistente de triagem, o portal funciona como uma central de informação e educação em saúde pública: reúne estatísticas oficiais do SUS, guias de hábitos saudáveis, campanhas nacionais de prevenção e um mapa interativo das unidades de atendimento.',
]

const COMMUNITY = {
  title: 'Comunidade atendida',
  text: 'Moradores de João Pessoa - PB e região metropolitana. O projeto ajuda a população a compreender a rede assistencial e a decidir onde buscar atendimento no SUS, reduzindo barreiras de acesso à saúde.',
}

/** Equipe da UCE III (2026.2). */
const TEAM: string[] = ['Deivison Costa', 'Giancarlo Cavalcante', 'Herlan Lima', 'John Victor']

/** Quem também participou da primeira versão, na UCE II (2026.1). */
const TEAM_UCE2: string[] = ['Bruno Almeida dos Santos', 'Flávio Mesquita Marinho']

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
            Sobre o projeto
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Extensão universitária a serviço da comunidade
          </h2>
          {PROJECT_ABOUT.map((p) => (
            <p
              key={p.slice(0, 24)}
              className="max-w-3xl text-pretty leading-relaxed text-muted-foreground"
            >
              {p}
            </p>
          ))}
        </Reveal>

        <RevealGroup className="grid gap-5 md:grid-cols-3">
          <RevealItem>
            <Card className="h-full">
              <CardContent className="flex flex-col gap-3 pt-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">UFPB — Projeto de extensão</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Centro de Informática da Universidade Federal da Paraíba, na disciplina UCE –
                  Projeto Integrado III (2026.2). A primeira versão foi feita na UCE II (2026.1).
                </p>
              </CardContent>
            </Card>
          </RevealItem>

          <RevealItem>
            <Card className="h-full">
              <CardContent className="flex flex-col gap-3 pt-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{COMMUNITY.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {COMMUNITY.text}
                </p>
              </CardContent>
            </Card>
          </RevealItem>

          <RevealItem>
            <Card className="h-full">
              <CardContent className="flex flex-col gap-3 pt-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Users className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">Equipe</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Estudantes do Centro de Informática — UFPB.
                </p>
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-foreground">
                  {TEAM.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Na UCE II, participaram também {TEAM_UCE2.join(' e ')}.
                </p>
              </CardContent>
            </Card>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
