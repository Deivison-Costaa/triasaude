import {
  Droplet,
  Moon,
  Activity,
  Apple,
  Brain,
  Thermometer,
  Lightbulb,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const TIPS = [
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
    text: '150 minutos de atividade moderada por semana reduzem riscos cardiovasculares.',
  },
  {
    icon: Apple,
    title: 'Alimentação',
    text: 'Metade do prato com vegetais e frutas melhora a imunidade e a digestão.',
  },
]

const FACTS = [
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

export function InfoSection() {
  return (
    <section id="informacoes" className="scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Informações de saúde
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight">
            Cuide-se com hábitos simples
          </h2>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            Pequenas escolhas diárias fazem grande diferença na sua saúde a longo
            prazo. Comece por aqui.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TIPS.map((tip) => (
            <Card key={tip.title} className="h-full">
              <CardHeader>
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <tip.icon className="size-5" />
                </span>
                <CardTitle className="pt-2 text-lg">{tip.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                {tip.text}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-secondary/30 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2">
            <Lightbulb className="size-5 text-primary" />
            <h3 className="text-xl font-semibold">Curiosidades do corpo humano</h3>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {FACTS.map((fact) => (
              <div
                key={fact.title}
                className="flex flex-col gap-2 rounded-2xl bg-card p-5 shadow-sm"
              >
                <fact.icon className="size-5 text-primary" />
                <p className="font-medium">{fact.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {fact.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
