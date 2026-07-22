'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import {
  HeartPulse,
  ArrowLeft,
  Stethoscope,
  ClipboardList,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MessageBubble } from '@/components/chat/message-bubble'
import { ChatComposer } from '@/components/chat/chat-composer'
import { TypingIndicator } from '@/components/chat/typing-indicator'
import { UrgencyCard } from '@/components/chat/urgency-card'
import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { LoginDialog } from '@/components/login-dialog'
import { HealthFormDialog } from '@/components/health-form-dialog'
import { useUser } from '@/lib/user-context'
import type { UrgencyPayload } from '@/lib/triage-engine'

const SUGGESTIONS = [
  'Estou com dor de cabeça e febre desde ontem',
  'Tenho dor de garganta há 3 dias',
  'Senti uma dor no peito ao subir escadas',
  'Meu filho está com tosse e coriza',
]

const STEPS = [
  '1 · Descreva os sintomas',
  '2 · Responda perguntas rápidas',
  '3 · Receba sua orientação',
]

type ChatUIMessage = {
  id: string
  role: string
  parts: Array<{ type: string; text?: string; data?: unknown }>
}

function getText(message: ChatUIMessage) {
  return message.parts
    .filter((p) => p.type === 'text')
    .map((p) => p.text ?? '')
    .join('')
}

function getUrgency(message: ChatUIMessage): UrgencyPayload | undefined {
  const part = message.parts.find((p) => p.type === 'data-urgency')
  return part ? (part.data as UrgencyPayload) : undefined
}

export default function ChatPage() {
  const { user, isLoggedIn, hasHealthData, healthData } = useUser()

  const healthRef = useRef(healthData)
  healthRef.current = healthData

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: '/api/chat',
        body: () => ({ healthData: healthRef.current }),
      }),
    [],
  )

  const { messages, sendMessage, status, stop, error } = useChat({ transport })

  const [input, setInput] = useState('')
  const [loginOpen, setLoginOpen] = useState(false)
  const [healthOpen, setHealthOpen] = useState(false)

  const isStreaming = status === 'submitted' || status === 'streaming'

  const bottomRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, status])

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase())
        .join('')
    : 'V'

  function trySend(text: string) {
    const value = text.trim()
    if (!value || isStreaming) return
    sendMessage({ text: value })
    setInput('')
  }

  function handleLoggedIn() {
    if (!hasHealthData) setHealthOpen(true)
  }

  return (
    <div className="flex h-svh flex-col bg-background">
      {/* Cabeçalho */}
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur-md">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Voltar para a home"
          nativeButton={false}
          render={
            <Link href="/">
              <ArrowLeft className="size-5" />
            </Link>
          }
        />
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HeartPulse className="size-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold">Assistente de Triagem</span>
            <span className="text-xs text-muted-foreground">TriaSaúde</span>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {isLoggedIn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setHealthOpen(true)}
            >
              <ClipboardList className="size-4" />
              <span className="hidden sm:inline">Meus dados</span>
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setLoginOpen(true)}>
              Entrar
            </Button>
          )}
        </div>
      </header>

      {/* Mensagens */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6">
          {messages.length === 0 ? (
            <EmptyState onPick={trySend} disabled={isStreaming} />
          ) : (
            messages.map((m) => {
              const message = m as ChatUIMessage
              const urgency = getUrgency(message)
              const isUser = message.role === 'user'
              return (
                <div key={message.id} className="flex flex-col gap-2">
                  <MessageBubble
                    role={isUser ? 'user' : 'assistant'}
                    content={getText(message)}
                    initials={initials}
                  />
                  {urgency && (
                    <div className="ml-11 mr-11 sm:mr-0">
                      <UrgencyCard urgency={urgency} />
                    </div>
                  )}
                </div>
              )
            })
          )}

          {status === 'submitted' && <TypingIndicator />}

          {error && (
            <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              Ocorreu um erro ao falar com o assistente. Tente novamente em
              instantes.
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Área de entrada */}
      <div className="shrink-0 border-t border-border bg-background">
        <div className="mx-auto w-full max-w-3xl px-4 py-4">
          <ChatComposer
            value={input}
            onChange={setInput}
            onSubmit={() => trySend(input)}
            onStop={stop}
            isStreaming={isStreaming}
            placeholder="Descreva o que você está sentindo..."
          />
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Orientação inicial e educativa. Não substitui avaliação médica. Em
            emergências, ligue 192.
          </p>
        </div>
      </div>

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        title="Continue sua triagem"
        description="Entre ou crie uma conta para acompanhar seu histórico e personalizar o atendimento."
        onLoggedIn={handleLoggedIn}
      />
      <HealthFormDialog open={healthOpen} onOpenChange={setHealthOpen} />
    </div>
  )
}

function EmptyState({
  onPick,
  disabled,
}: {
  onPick: (text: string) => void
  disabled?: boolean
}) {
  return (
    <div className="flex flex-col items-center gap-6 py-10 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Stethoscope className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="font-serif text-2xl font-bold tracking-tight">
          Vamos entender o que você está sentindo
        </h1>
        <p className="max-w-md text-pretty text-muted-foreground">
          Conte o que você está sentindo. Vou fazer algumas perguntas e ajudar a
          entender o nível de cuidado ideal.
        </p>
      </div>

      <RevealGroup
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground sm:text-sm"
      >
        {STEPS.map((step, i) => (
          <span key={step} className="flex items-center gap-2">
            <RevealItem className="rounded-full border border-border bg-card px-3 py-1.5">
              {step}
            </RevealItem>
            {i < STEPS.length - 1 && (
              <span aria-hidden className="text-muted-foreground/40">
                →
              </span>
            )}
          </span>
        ))}
      </RevealGroup>

      <RevealGroup
        initial="hidden"
        animate="visible"
        className="grid w-full max-w-xl gap-3 sm:grid-cols-2"
      >
        {SUGGESTIONS.map((s) => (
          <RevealItem key={s}>
            <button
              onClick={() => onPick(s)}
              disabled={disabled}
              className="w-full rounded-2xl border border-border bg-card p-4 text-left text-sm leading-relaxed shadow-[var(--shadow-soft)] transition-colors hover:border-primary/40 hover:bg-muted disabled:opacity-60"
            >
              {s}
            </button>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  )
}
