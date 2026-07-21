import { HeartPulse } from 'lucide-react'
import { cn } from '@/lib/utils'

type MessageBubbleProps = {
  role: 'user' | 'assistant'
  children: React.ReactNode
  initials?: string
}

export function MessageBubble({ role, children, initials }: MessageBubbleProps) {
  const isUser = role === 'user'
  return (
    <div className={cn('flex gap-3', isUser && 'flex-row-reverse')}>
      <div
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium',
          isUser
            ? 'bg-secondary text-secondary-foreground'
            : 'bg-primary text-primary-foreground',
        )}
        aria-hidden
      >
        {isUser ? (initials ?? 'Você') : <HeartPulse className="size-4" />}
      </div>
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%]',
          isUser
            ? 'rounded-tr-sm bg-primary text-primary-foreground'
            : 'rounded-tl-sm bg-card text-card-foreground shadow-sm ring-1 ring-border',
        )}
      >
        <div className="whitespace-pre-wrap break-words">{children}</div>
      </div>
    </div>
  )
}
