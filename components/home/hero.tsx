import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, Clock, Stethoscope } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Stethoscope className="size-4" />
            Triagem inteligente e gratuita
          </span>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Entenda seus sintomas e saiba{' '}
            <span className="text-primary">para onde ir</span>
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Converse com nosso assistente de triagem, receba orientações de
            cuidado e encontre a unidade de saúde mais próxima de você.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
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
          </div>

          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />
              Privado e seguro
            </span>
            <span className="flex items-center gap-2">
              <Clock className="size-4 text-primary" />
              Disponível 24h
            </span>
            <span className="flex items-center gap-2">
              <Stethoscope className="size-4 text-primary" />
              Baseado em boas práticas
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <Image
              src="/images/hero-health.png"
              alt="Profissional de saúde conversando com um paciente"
              width={720}
              height={560}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 md:grid-cols-4">
          {[
            { value: '+120', label: 'Sintomas mapeados' },
            { value: '24/7', label: 'Atendimento do assistente' },
            { value: '3', label: 'Níveis de urgência' },
            { value: '100%', label: 'Gratuito para usar' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-primary">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <p className="rounded-lg bg-muted/60 px-4 py-3 text-center text-xs text-muted-foreground">
          Aviso: a TriaSaúde oferece orientação inicial e não substitui avaliação
          médica presencial. Em emergências, ligue para o SAMU 192.
        </p>
      </div>
    </section>
  )
}
