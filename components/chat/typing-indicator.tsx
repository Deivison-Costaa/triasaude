import { HeartPulse } from 'lucide-react'

/**
 * Bolha do assistente com 3 pontinhos pulsando (keyframe `typing-dot` em
 * globals.css). Substitui o antigo "Analisando..." enquanto o backend
 * prepara a próxima mensagem (`status === 'submitted'`).
 */
export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
        aria-hidden
      >
        <HeartPulse className="size-4" />
      </div>
      <div className="flex items-center rounded-2xl rounded-tl-sm bg-card px-4 py-3.5 shadow-sm ring-1 ring-border">
        <span className="flex items-center gap-1" role="status" aria-label="Assistente digitando">
          <span
            className="size-1.5 rounded-full bg-muted-foreground/60 motion-safe:animate-[typing-dot_1s_ease-in-out_infinite]"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="size-1.5 rounded-full bg-muted-foreground/60 motion-safe:animate-[typing-dot_1s_ease-in-out_infinite]"
            style={{ animationDelay: '0.15s' }}
          />
          <span
            className="size-1.5 rounded-full bg-muted-foreground/60 motion-safe:animate-[typing-dot_1s_ease-in-out_infinite]"
            style={{ animationDelay: '0.3s' }}
          />
        </span>
      </div>
    </div>
  )
}
