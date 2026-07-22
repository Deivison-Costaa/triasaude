'use client'

import { GraduationCap, Users, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'

/**
 * Seção "Sobre o projeto" — projeto de extensão da UFPB.
 *
 * ATENÇÃO (Flávio): edite as constantes abaixo com o conteúdo definitivo.
 * - PROJECT_ABOUT: parágrafos de apresentação do projeto de extensão
 * - TEAM: membros da equipe (nome + papel)
 * - COMMUNITY: comunidade atendida e objetivo
 */
const PROJECT_ABOUT = [
  'O TriaSaúde é um projeto de extensão desenvolvido por estudantes do Centro de Informática da UFPB. [EDITAR: complete a apresentação do projeto — contexto, disciplina/professor orientador e proposta.]',
  '[EDITAR: segundo parágrafo opcional — motivação e relação com a comunidade.]',
]

const COMMUNITY = {
  title: 'Comunidade atendida',
  text: '[EDITAR: descreva a comunidade-alvo em João Pessoa - PB e como o projeto a atende — ex: moradores que buscam orientação sobre onde procurar atendimento no SUS.]',
}

const TEAM: Array<{ name: string; role: string }> = [
  { name: 'Deivison Costa', role: '[EDITAR: papel]' },
  { name: '[EDITAR: nome]', role: '[EDITAR: papel]' },
  { name: '[EDITAR: nome]', role: '[EDITAR: papel]' },
]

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
                  Centro de Informática da Universidade Federal da Paraíba.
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
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                  {TEAM.map((m) => (
                    <li key={m.name}>
                      <span className="font-medium text-foreground">{m.name}</span>
                      {' — '}
                      {m.role}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
