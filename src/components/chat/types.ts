'use client'

import type { AttachmentMeta } from "@/lib/demo-advisor"
import type { Assessment } from "@/lib/demo-data"

export type ChatAttachment = AttachmentMeta

export type UserMessage = {
  id: string
  role: "user"
  text: string
  attachments: ChatAttachment[]
}

export type AssistantMessage = {
  id: string
  role: "assistant"
  text: string
  thinkingSteps?: string[]
  /** Fully completed thinking steps */
  revealedSteps?: number
  /** Partial text for the step currently streaming */
  streamingThinkingText?: string
  followUpQuestions?: string[]
  assessment?: Assessment
  status: "thinking" | "streaming" | "done"
}

export type ChatMessage = UserMessage | AssistantMessage
