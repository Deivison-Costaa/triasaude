'use client'

import { ArrowUpRight, Newspaper } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { HEALTH_NEWS, type HealthNewsTopicKey } from '@/lib/health-news'

type NewsDialogProps = {
  topicKey: HealthNewsTopicKey | null
  onClose: () => void
}

/**
 * Modal com notícias curadas de um tema (SUS, dengue, vacinação, saúde
 * mental, câncer ou hábitos). Aberta a partir dos cards da landing page.
 */
export function NewsDialog({ topicKey, onClose }: NewsDialogProps) {
  const topic = topicKey ? HEALTH_NEWS[topicKey] : null

  return (
    <Dialog
      open={topicKey !== null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Newspaper className="size-5" />
          </div>
          <DialogTitle className="text-xl">
            Notícias — {topic?.title ?? ''}
          </DialogTitle>
          <DialogDescription className="leading-relaxed">
            Uma seleção de notícias recentes sobre este tema, para você se
            manter informado.
          </DialogDescription>
        </DialogHeader>

        {topic && (
          <RevealGroup
            key={topicKey}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4"
          >
            {topic.news.map((item) => (
              <RevealItem
                key={item.url}
                y={12}
                className="rounded-xl border border-border/60 bg-secondary/30 p-4"
              >
                <p className="font-semibold leading-snug">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.source_name} · {item.date}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary"
                >
                  Ler matéria
                  <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        )}

        <p className="text-center text-xs text-muted-foreground">
          Curadoria em julho de 2026 — fontes externas abrem em nova aba.
        </p>
      </DialogContent>
    </Dialog>
  )
}
