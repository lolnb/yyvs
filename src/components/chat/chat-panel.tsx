'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { advise } from '@/lib/demo-advisor'
import { BoltStyleComposer } from '@/components/ui/bolt-style-chat'
import { MessageList } from '@/components/chat/message-list'
import type {
  AssistantMessage,
  ChatAttachment,
  ChatMessage,
} from '@/components/chat/types'

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function toChunks(text: string, preferPair = true): string[] {
  const chars = Array.from(text)
  if (!preferPair) return chars
  const chunks: string[] = []
  for (let i = 0; i < chars.length; ) {
    const size = chars.length - i > 18 ? 2 : 1
    chunks.push(chars.slice(i, i + size).join(''))
    i += size
  }
  return chunks
}

type ChatPanelProps = {
  onConversationStart?: () => void
  hero?: ReactNode
}

export function ChatPanel({ onConversationStart, hero }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [busy, setBusy] = useState(false)
  const [clarified, setClarified] = useState(false)
  const bottomRef = useRef<HTMLDivElement | null>(null)
  const timersRef = useRef<number[]>([])
  const active = messages.length > 0

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id)
    }
  }, [])

  useEffect(() => {
    // Instant follow during stream — smoother than fighting smooth-scroll
    bottomRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' })
  }, [messages])

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }

  const schedule = (fn: () => void, delay: number) => {
    const id = window.setTimeout(fn, delay)
    timersRef.current.push(id)
    return id
  }

  const patchAssistant = (id: string, patch: Partial<AssistantMessage>) => {
    setMessages((prev) =>
      prev.map((message) =>
        message.id === id && message.role === 'assistant'
          ? { ...message, ...patch }
          : message,
      ),
    )
  }

  const streamText = ({
    fullText,
    delayPerChunk,
    onUpdate,
    onDone,
    preferPair = true,
  }: {
    fullText: string
    delayPerChunk: number
    onUpdate: (partial: string) => void
    onDone: () => void
    preferPair?: boolean
  }) => {
    const chunks = toChunks(fullText, preferPair)
    if (chunks.length === 0) {
      onUpdate(fullText)
      onDone()
      return
    }

    let written = ''
    chunks.forEach((chunk, index) => {
      schedule(() => {
        written += chunk
        onUpdate(written)
        if (index === chunks.length - 1) onDone()
      }, index * delayPerChunk)
    })
  }

  const handleSend = ({
    text,
    attachments,
  }: {
    text: string
    attachments: ChatAttachment[]
  }) => {
    if (busy) return
    clearTimers()
    onConversationStart?.()

    const userMessage: ChatMessage = {
      id: makeId(),
      role: 'user',
      text,
      attachments,
    }

    const assistantId = makeId()
    const historyCount = messages.filter((item) => item.role === 'user').length
    const result = advise({
      text,
      attachments,
      historyCount: historyCount + 1,
      clarified,
    })

    const steps = result.thinkingSteps
    const assistantDraft: AssistantMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
      thinkingSteps: steps,
      revealedSteps: 0,
      streamingThinkingText: '',
      status: 'thinking',
    }

    setMessages((prev) => [...prev, userMessage, assistantDraft])
    setBusy(true)

    const runReplyStream = () => {
      patchAssistant(assistantId, {
        status: 'streaming',
        revealedSteps: steps.length,
        streamingThinkingText: undefined,
        text: '',
      })

      streamText({
        fullText: result.replyText,
        delayPerChunk: 22,
        onUpdate: (partial) => {
          patchAssistant(assistantId, {
            status: 'streaming',
            text: partial,
          })
        },
        onDone: () => {
          schedule(() => {
            patchAssistant(assistantId, {
              status: 'done',
              text: result.replyText,
              followUpQuestions: result.followUpQuestions,
              assessment: result.assessment,
            })
            if (result.followUpQuestions?.length) setClarified(true)
            setBusy(false)
          }, 120)
        },
      })
    }

    const runThinkingStep = (stepIndex: number) => {
      if (stepIndex >= steps.length) {
        schedule(runReplyStream, 200)
        return
      }

      const stepText = steps[stepIndex]
      patchAssistant(assistantId, {
        status: 'thinking',
        revealedSteps: stepIndex,
        streamingThinkingText: '',
      })

      streamText({
        fullText: stepText,
        delayPerChunk: 18,
        preferPair: true,
        onUpdate: (partial) => {
          patchAssistant(assistantId, {
            status: 'thinking',
            revealedSteps: stepIndex,
            streamingThinkingText: partial,
          })
        },
        onDone: () => {
          patchAssistant(assistantId, {
            status: 'thinking',
            revealedSteps: stepIndex + 1,
            streamingThinkingText: undefined,
          })
          schedule(() => runThinkingStep(stepIndex + 1), 160)
        },
      })
    }

    schedule(() => runThinkingStep(0), 180)
  }

  return (
    <div className={`chat-panel ${active ? 'chat-panel-active' : ''}`}>
      {active ? (
        <div className="chat-scroll">
          <MessageList messages={messages} bottomRef={bottomRef} />
        </div>
      ) : (
        <div className="chat-hero-slot">{hero}</div>
      )}
      <div className="chat-composer-slot">
        <BoltStyleComposer disabled={busy} onSend={handleSend} />
      </div>
    </div>
  )
}
