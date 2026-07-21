'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import {
  HeartPulse,
  ArrowLeft,
  Lock,
  Loader2,
  Stethoscope,
  ClipboardList,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MessageBubble } from '@/components/chat/message-bubble'
import { ChatComposer } from '@/components/chat/chat-composer'
import { LoginDialog } from '@/components/login-dialog'
import { HealthFormDialog } from '@/components/health-form-dialog'
import { useUser } from '@/lib/user-context'

const FREE_LIMIT = 3

const SUGGESTIONS = [
  'Estou com dor de cabeça e febre desde ontem',
  'Tenho dor de garganta há 3 dias',
  'Senti uma dor no peito ao subir escadas',
  'Meu filho está com tosse e coriza',
]

function getText(message: { parts: Array<{ type: string; text?: string }> }) {
  return message.parts
    .filter((p) => p.type === 'text')
    .map((p) => p.text ?? '')
    .join('')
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

  const userMessageCount = messages.filter((m) => m.role === 'user').length
  const remaining = Math.max(0, FREE_LIMIT - userMessageCount)
  const gated = !isLoggedIn && userMessageCount >= FREE_LIMIT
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
    if (!isLoggedIn && userMessageCount >= FREE_LIMIT) {
      setLoginOpen(true)
      return
    }
    sendMessage({ text: value })
    setInput('')
  }

  function handleLoggedIn() {
    if (!hasHealthData) setHealthOpen(true)
  }

  return (
    <div className="flex h-svh flex-col bg-background">
      {/* Cabeçalho */}
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Voltar para a home"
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
            messages.map((m) => (
              <MessageBubble
                key={m.id}
                role={m.role === 'user' ? 'user' : 'assistant'}
                initials={initials}
              >
                {getText(m) || (
                  <span className="text-muted-foreground">...</span>
                )}
              </MessageBubble>
            ))
          )}

          {status === 'submitted' && (
            <MessageBubble role="assistant">
              <span className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Analisando...
              </span>
            </MessageBubble>
          )}

          {error && (
            <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              Ocorreu um erro ao falar com o assistente. Verifique se a chave da
              API do Gemini foi configurada no arquivo .env.local e tente
              novamente.
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Área de entrada */}
      <div className="shrink-0 border-t border-border bg-background">
        <div className="mx-auto w-full max-w-3xl px-4 py-4">
          {!isLoggedIn &&
            (gated ? (
              <div className="mb-3 flex flex-col items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Lock className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">
                      Você usou suas 3 perguntas gratuitas
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Entre na sua conta para continuar a triagem e receber
                      orientações personalizadas.
                    </p>
                  </div>
                </div>
                <Button
                  className="shrink-0"
                  onClick={() => setLoginOpen(true)}
                >
                  Entrar para continuar
                </Button>
              </div>
            ) : (
              <p className="mb-2 flex items-center gap-1.5 text-center text-xs text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" />
                {remaining} de {FREE_LIMIT} perguntas gratuitas restantes
              </p>
            ))}

          <ChatComposer
            value={input}
            onChange={setInput}
            onSubmit={() => trySend(input)}
            onStop={stop}
            isStreaming={isStreaming}
            disabled={gated}
            placeholder={
              gated
                ? 'Entre para continuar a conversa...'
                : 'Descreva o que você está sentindo...'
            }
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
        description="Entre ou crie uma conta para fazer mais perguntas e personalizar o atendimento."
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
        <h1 className="text-2xl font-bold tracking-tight">
          Vamos começar sua triagem
        </h1>
        <p className="max-w-md text-pretty text-muted-foreground">
          Conte o que você está sentindo. Vou fazer algumas perguntas e ajudar a
          entender o nível de cuidado ideal.
        </p>
      </div>
      <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            disabled={disabled}
            className="rounded-2xl border border-border bg-card p-4 text-left text-sm leading-relaxed shadow-sm transition-colors hover:border-primary/40 hover:bg-muted disabled:opacity-60"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
