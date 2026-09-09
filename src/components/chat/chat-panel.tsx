'use client'

import { useEffect, useRef, useState } from 'react'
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

type ChatPanelProps = {
  onConversationStart?: () => void
}

export function ChatPanel({ onConversationStart }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [busy, setBusy] = useState(false)
  const [clarified, setClarified] = useState(false)
  const bottomRef = useRef<HTMLDivElement | null>(null)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id)
    }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages])

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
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

    const assistantDraft: AssistantMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
      thinkingSteps: result.thinkingSteps,
      revealedSteps: 0,
      status: 'thinking',
    }

    setMessages((prev) => [...prev, userMessage, assistantDraft])
    setBusy(true)

    const stepCount = result.thinkingSteps.length
    for (let i = 0; i < stepCount; i += 1) {
      const timer = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId && message.role === 'assistant'
              ? { ...message, revealedSteps: i + 1 }
              : message,
          ),
        )
      }, 420 * (i + 1))
      timersRef.current.push(timer)
    }

    const finishTimer = window.setTimeout(() => {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId && message.role === 'assistant'
            ? {
                ...message,
                status: 'done',
                revealedSteps: stepCount,
                text: result.replyText,
                followUpQuestions: result.followUpQuestions,
                assessment: result.assessment,
              }
            : message,
        ),
      )
      if (result.followUpQuestions?.length) {
        setClarified(true)
      }
      setBusy(false)
    }, 420 * stepCount + 280)
    timersRef.current.push(finishTimer)
  }

  return (
    <div
      className={`chat-panel ${messages.length > 0 ? 'chat-panel-active' : ''}`}
    >
      {messages.length > 0 ? (
        <div className="chat-scroll">
          <MessageList messages={messages} bottomRef={bottomRef} />
        </div>
      ) : null}
      <BoltStyleComposer disabled={busy} onSend={handleSend} />
    </div>
  )
}
