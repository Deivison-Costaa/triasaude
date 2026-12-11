'use client'

import { Fragment, type ReactNode } from 'react'
import { HeartPulse } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { parseMessage, type MessageBlock } from '@/lib/format-message'
import { SPRING } from '@/lib/motion'
import { cn } from '@/lib/utils'

type MessageBubbleProps = {
  role: 'user' | 'assistant'
  content: string
  initials?: string
}

/** **negrito**, *itálico* e _itálico_ dentro de um trecho. */
function renderInline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\b_[^_]+_\b)/g).map((part, i) => {
    if (/^\*\*.+\*\*$/.test(part)) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (/^(\*.+\*|_.+_)$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>
    return <Fragment key={i}>{part}</Fragment>
  })
}

function renderBlock(block: MessageBlock, key: number): ReactNode {
  switch (block.type) {
    case 'divider':
      return <hr key={key} className="border-border" />
    case 'heading':
      return (
        <p key={key} className="font-semibold">
          {renderInline(block.text)}
        </p>
      )
    case 'paragraph':
      return <p key={key}>{renderInline(block.text)}</p>
    default: {
      const List = block.type === 'ordered' ? 'ol' : 'ul'
      return (
        <List
          key={key}
          className={cn('space-y-1 pl-5', block.type === 'ordered' ? 'list-decimal' : 'list-disc')}
        >
          {block.items.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </List>
      )
    }
  }
}

export function MessageBubble({ role, content, initials }: MessageBubbleProps) {
  const isUser = role === 'user'
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={cn('flex gap-3', isUser && 'flex-row-reverse')}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={shouldReduceMotion ? { duration: 0.2 } : SPRING}
    >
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
        <div className="flex flex-col gap-2 break-words">
          {content ? parseMessage(content).map(renderBlock) : <span className="text-muted-foreground">...</span>}
        </div>
      </div>
    </motion.div>
  )
}
