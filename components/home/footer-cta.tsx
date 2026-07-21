import Link from 'next/link'
import { HeartPulse, ArrowRight, Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const EMERGENCIES = [
  { label: 'SAMU', number: '192' },
  { label: 'Bombeiros', number: '193' },
  { label: 'CVV (apoio emocional)', number: '188' },
]

export function FooterCta() {
  return (
    <>
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
            <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Não sabe se deve procurar um médico?
            </h2>
            <p className="max-w-xl text-pretty text-primary-foreground/85">
              Faça uma triagem rápida e gratuita. Em poucos minutos você recebe
              orientação sobre o nível de cuidado ideal.
            </p>
            <Link
              href="/chat"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'secondary' }),
                'text-base',
              )}
            >
              Começar triagem
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-3">
              <Link href="/" className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <HeartPulse className="size-5" />
                </span>
                <span className="text-lg font-semibold">
                  Tria<span className="text-primary">Saúde</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Orientação inicial de saúde e triagem inteligente. Não substitui
                atendimento médico presencial.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Navegação</h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li><Link href="#informacoes" className="hover:text-foreground">Informações</Link></li>
                <li><Link href="#prevencao" className="hover:text-foreground">Prevenção</Link></li>
                <li><Link href="#mapa" className="hover:text-foreground">Unidades de saúde</Link></li>
                <li><Link href="/chat" className="hover:text-foreground">Triagem</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Emergências</h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {EMERGENCIES.map((e) => (
                  <li key={e.number} className="flex items-center gap-2">
                    <Phone className="size-4 text-primary" />
                    {e.label}: <span className="font-semibold text-foreground">{e.number}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Aviso importante</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                As informações desta plataforma têm caráter educativo. Em caso de
                emergência, procure imediatamente um serviço de saúde.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} TriaSaúde. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </>
  )
}
