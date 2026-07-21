'use client'

import { Fragment, type ReactNode } from 'react'
import { HeartPulse } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { SPRING } from '@/lib/motion'
import { cn } from '@/lib/utils'

type MessageBubbleProps = {
  role: 'user' | 'assistant'
  content: string
  initials?: string
}

/**
 * Mini-formatador de texto (sem libs de markdown): suporta `**negrito**`,
 * linhas iniciadas por `- ` viram `<ul>`, e linhas em branco separam
 * parágrafos.
 */
function renderInline(text: string, keyPrefix: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={`${keyPrefix}-b-${i}`} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={`${keyPrefix}-t-${i}`}>{part}</Fragment>
    ),
  )
}

function renderFormatted(text: string): ReactNode[] {
  const lines = text.split('\n')
  const blocks: ReactNode[] = []
  let paragraph: string[] = []
  let list: string[] = []

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(
        <p key={`p-${blocks.length}`}>
          {renderInline(paragraph.join(' '), `p-${blocks.length}`)}
        </p>,
      )
      paragraph = []
    }
  }

  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="list-disc space-y-1 pl-5">
          {list.map((item, i) => (
            <li key={i}>{renderInline(item, `li-${blocks.length}-${i}`)}</li>
          ))}
        </ul>,
      )
      list = []
    }
  }

  for (const raw of lines) {
    const line = raw.trim()
    if (line === '') {
      flushParagraph()
      flushList()
      continue
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph()
      list.push(line.slice(2))
      continue
    }
    flushList()
    paragraph.push(line)
  }
  flushParagraph()
  flushList()

  return blocks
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
          {content ? renderFormatted(content) : <span className="text-muted-foreground">...</span>}
        </div>
      </div>
    </motion.div>
  )
}
