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
  revealedSteps?: number
  followUpQuestions?: string[]
  assessment?: Assessment
  status: "thinking" | "done"
}

export type ChatMessage = UserMessage | AssistantMessage
