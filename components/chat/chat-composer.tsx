'use client'

import { useRef } from 'react'
import { ArrowUp, Square } from 'lucide-react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

type ChatComposerProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onStop?: () => void
  isStreaming?: boolean
  disabled?: boolean
  placeholder?: string
}

export function ChatComposer({
  value,
  onChange,
  onSubmit,
  onStop,
  isStreaming,
  disabled,
  placeholder = 'Descreva o que você está sentindo...',
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function autoResize() {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    // Respeita composição de IMEs (chinês/japonês/coreano) e Safari (229).
    if (
      e.key === 'Enter' &&
      !e.shiftKey &&
      !e.nativeEvent.isComposing &&
      e.keyCode !== 229
    ) {
      e.preventDefault()
      submit()
    }
  }

  function submit() {
    if (disabled || !value.trim()) return
    onSubmit()
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-2 shadow-sm transition-shadow duration-300 focus-within:shadow-[var(--shadow-lift)] focus-within:ring-2 focus-within:ring-ring">
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            onChange(e.target.value)
            autoResize()
          }}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder={placeholder}
          className="max-h-44 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
        />
        {isStreaming ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Parar geração"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-muted"
          >
            <Square className="size-4 fill-current" />
          </button>
        ) : (
          <motion.button
            type="button"
            onClick={submit}
            disabled={disabled || !value.trim()}
            aria-label="Enviar mensagem"
            whileTap={{ scale: 0.9 }}
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-full transition-colors',
              disabled || !value.trim()
                ? 'bg-muted text-muted-foreground'
                : 'bg-primary text-primary-foreground hover:opacity-90',
            )}
          >
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </div>
    </div>
  )
}
