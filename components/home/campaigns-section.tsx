import { Syringe, Sun, Bug, HeartHandshake, Ribbon } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const CAMPAIGNS = [
  {
    icon: Syringe,
    tag: 'Vacinação',
    status: 'Em andamento',
    title: 'Campanha contra a gripe (Influenza)',
    text: 'Grupos prioritários podem se vacinar gratuitamente nas unidades de saúde.',
  },
  {
    icon: Bug,
    tag: 'Arboviroses',
    status: 'Atenção',
    title: 'Combate à dengue, zika e chikungunya',
    text: 'Elimine água parada. 10 minutos por semana contra os criadouros do mosquito.',
  },
  {
    icon: Ribbon,
    tag: 'Prevenção',
    status: 'Anual',
    title: 'Outubro Rosa e Novembro Azul',
    text: 'Exames preventivos de câncer de mama e próstata salvam vidas. Não adie.',
  },
  {
    icon: HeartHandshake,
    tag: 'Saúde mental',
    status: 'Contínua',
    title: 'Setembro Amarelo',
    text: 'Falar é o melhor caminho. Apoio emocional gratuito pelo CVV: ligue 188.',
  },
  {
    icon: Sun,
    tag: 'Pele',
    status: 'Verão',
    title: 'Proteção solar',
    text: 'Use protetor solar diariamente e evite o sol entre 10h e 16h.',
  },
]

export function CampaignsSection() {
  return (
    <section id="prevencao" className="scroll-mt-20 bg-secondary/30 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Campanhas de prevenção
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight">
            Prevenir é o melhor remédio
          </h2>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            Fique por dentro das campanhas de saúde pública e participe.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAMPAIGNS.map((c) => (
            <Card key={c.title} className="flex h-full flex-col">
              <CardContent className="flex flex-1 flex-col gap-3 pt-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <c.icon className="size-5" />
                  </span>
                  <Badge variant="secondary">{c.status}</Badge>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {c.tag}
                </span>
                <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.text}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" size="sm" className="px-0 text-primary">
                  Saiba mais
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
