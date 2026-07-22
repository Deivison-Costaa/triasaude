'use client'

import Link from 'next/link'
import { HeartPulse, ArrowRight, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SPRING } from '@/lib/motion'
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
          <Reveal className="brand-gradient-bg relative isolate overflow-hidden rounded-3xl px-6 py-12 text-center text-primary-foreground sm:px-12">
            {/* Aurora backdrop — mesmos blobs do hero, único gradiente/efeito reaproveitado; mais intensa no dark */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -left-20 size-[40rem] animate-[aurora-drift_14s_ease-in-out_infinite_alternate] rounded-full bg-primary/20 blur-3xl dark:size-[48rem] dark:bg-primary/30"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-16 size-[40rem] animate-[aurora-drift_14s_ease-in-out_infinite_alternate] rounded-full bg-[oklch(0.65_0.13_160)]/15 blur-3xl [animation-delay:-7s] dark:size-[48rem] dark:bg-[oklch(0.72_0.16_155)]/25"
            />

            <div className="relative flex flex-col items-center gap-6">
              <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                Não sabe se deve procurar um médico?
              </h2>
              <p className="max-w-xl text-pretty text-primary-foreground/85">
                Faça uma triagem rápida e gratuita. Em poucos minutos você
                recebe orientação sobre o nível de cuidado ideal.
              </p>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={SPRING}
                className="inline-block"
              >
                <Link
                  href="/chat"
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'secondary' }),
                    'text-base dark:shadow-[var(--glow)]',
                  )}
                >
                  Começar triagem
                  <ArrowRight className="size-5" />
                </Link>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <RevealGroup className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <RevealItem y={12} className="flex flex-col gap-3">
              <Link href="/" className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <HeartPulse className="size-5" />
                </span>
                <span className="font-serif text-lg font-semibold">
                  Tria<span className="text-primary">Saúde</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Triagem inteligente e educação em saúde para você decidir o
                próximo passo com segurança.
              </p>
            </RevealItem>

            <RevealItem y={12} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Navegação</h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#informacoes" className="hover:text-foreground">
                    Informações
                  </Link>
                </li>
                <li>
                  <Link href="#prevencao" className="hover:text-foreground">
                    Prevenção
                  </Link>
                </li>
                <li>
                  <Link href="#mapa" className="hover:text-foreground">
                    Unidades de saúde
                  </Link>
                </li>
                <li>
                  <Link href="/chat" className="hover:text-foreground">
                    Triagem
                  </Link>
                </li>
              </ul>
            </RevealItem>

            <RevealItem y={12} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Emergências</h3>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {EMERGENCIES.map((e) => (
                  <li key={e.number} className="flex items-center gap-2">
                    <Phone className="size-4 text-primary" />
                    {e.label}:{' '}
                    <span className="font-semibold text-foreground">
                      {e.number}
                    </span>
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem y={12} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Aviso importante</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                As informações desta plataforma têm caráter educativo. Em caso
                de emergência, procure imediatamente um serviço de saúde.
                Projeto acadêmico com dados de demonstração.
              </p>
            </RevealItem>
          </RevealGroup>

          <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} TriaSaúde. Todos os direitos
            reservados.
          </div>
        </div>
      </footer>
    </>
  )
}
