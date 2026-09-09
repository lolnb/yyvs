'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Plus,
  Lightbulb,
  Paperclip,
  Image,
  FileText,
  ChevronDown,
  Check,
  Sparkles,
  Zap,
  Brain,
  SendHorizontal,
} from 'lucide-react'
import type { ChatAttachment } from '@/components/chat/types'

interface Model {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  badge?: string
}

const models: Model[] = [
  {
    id: 'advisor-fast',
    name: '快速评估',
    description: '适合初评与排期建议',
    icon: <Zap className="size-4 text-blue-400" />,
    badge: '默认',
  },
  {
    id: 'advisor-deep',
    name: '深度分析',
    description: '更细的工作量拆解',
    icon: <Sparkles className="size-4 text-purple-400" />,
    badge: '推荐',
  },
  {
    id: 'advisor-lite',
    name: '轻量模式',
    description: '更快给出方向',
    icon: <Brain className="size-4 text-emerald-400" />,
  },
]

function ModelSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState(models[0])

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[#8a8a8f] transition-all duration-200 hover:bg-white/5 hover:text-white active:scale-95"
      >
        {selected.icon}
        <span>{selected.name}</span>
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen ? (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                  <div className="absolute bottom-full left-0 z-50 mb-2 min-w-[220px] overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1e]/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="p-1.5">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-[#5a5a5f] uppercase">
                选择模式
              </div>
              {models.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    setSelected(model)
                    setIsOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-all duration-150 ${
                    selected.id === model.id
                      ? 'bg-white/10 text-white'
                      : 'text-[#a0a0a5] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="shrink-0">{model.icon}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{model.name}</span>
                      {model.badge ? (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                            model.badge === '推荐'
                              ? 'bg-purple-500/20 text-purple-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}
                        >
                          {model.badge}
                        </span>
                      ) : null}
                    </div>
                    <span className="text-[11px] text-[#6a6a6f]">
                      {model.description}
                    </span>
                  </div>
                  {selected.id === model.id ? (
                    <Check className="size-4 shrink-0 text-blue-400" />
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

type BoltStyleComposerProps = {
  disabled?: boolean
  placeholder?: string
  onSend: (payload: { text: string; attachments: ChatAttachment[] }) => void
}

export function BoltStyleComposer({
  disabled,
  placeholder = '描述你的业务需求，例如：营销落地页、报名流程…',
  onSend,
}: BoltStyleComposerProps) {
  const [message, setMessage] = useState('')
  const [attachments, setAttachments] = useState<ChatAttachment[]>([])
  const [showAttachMenu, setShowAttachMenu] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`
  }, [message])

  const canSend =
    !disabled && (message.trim().length > 0 || attachments.length > 0)

  const handleFiles = (files: FileList | null, kindHint?: 'image' | 'file') => {
    if (!files?.length) return
    const next = [...attachments]
    for (const file of Array.from(files)) {
      next.push({
        id: makeId(),
        name: file.name,
        type: file.type || 'application/octet-stream',
        size: file.size,
        kind:
          kindHint === 'image' || file.type.startsWith('image/')
            ? 'image'
            : 'file',
      })
    }
    setAttachments(next.slice(0, 5))
    if (fileInputRef.current) fileInputRef.current.value = ''
    if (imageInputRef.current) imageInputRef.current.value = ''
  }

  const handleSubmit = () => {
    if (!canSend) return
    onSend({ text: message.trim(), attachments })
    setMessage('')
    setAttachments([])
    setShowAttachMenu(false)
  }

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-sky-400/25 via-white/[0.06] to-transparent" />
      <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(20,136,252,0.18),transparent_70%)] blur-xl" />
      <div className="relative rounded-2xl bg-[#0b1220]/88 ring-1 ring-sky-400/20 shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_8px_40px_rgba(0,0,0,0.45),0_0_48px_rgba(20,136,252,0.12)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />
        {attachments.length > 0 ? (
          <div className="flex flex-wrap gap-2 px-4 pt-4">
            {attachments.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() =>
                  setAttachments((prev) => prev.filter((item) => item.id !== file.id))
                }
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 text-xs text-[#c8c8cd]"
                title="点击移除"
              >
                {file.kind === 'image' ? (
                  <Image className="size-3.5 shrink-0" />
                ) : (
                  <FileText className="size-3.5 shrink-0" />
                )}
                <span className="truncate">{file.name}</span>
                <span aria-hidden>×</span>
              </button>
            ))}
          </div>
        ) : null}

        <div className="relative">
          <textarea
            ref={textareaRef}
            value={message}
            disabled={disabled}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSubmit()
              }
            }}
            placeholder={placeholder}
            className="min-h-[72px] max-h-[160px] w-full resize-none bg-transparent px-5 pt-5 pb-3 text-[15px] text-white placeholder-[#5a5a5f] focus:outline-none disabled:opacity-50"
            style={{ height: '72px' }}
          />
        </div>

        <div className="flex items-center justify-between px-3 pt-1 pb-3">
          <div className="flex items-center gap-1">
            <div className="relative">
              <button
                type="button"
                disabled={disabled}
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                className="flex size-8 items-center justify-center rounded-full bg-white/[0.08] text-[#8a8a8f] transition-all duration-200 hover:bg-white/[0.12] hover:text-white active:scale-95 disabled:opacity-40"
              >
                <Plus
                  className={`size-4 transition-transform duration-200 ${showAttachMenu ? 'rotate-45' : ''}`}
                />
              </button>

              {showAttachMenu ? (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowAttachMenu(false)}
                  />
                  <div className="absolute bottom-full left-0 z-50 mb-2 overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1e]/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="min-w-[180px] p-1.5">
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[#a0a0a5] transition-all duration-150 hover:bg-white/5 hover:text-white"
                        onClick={() => {
                          setShowAttachMenu(false)
                          fileInputRef.current?.click()
                        }}
                      >
                        <Paperclip className="size-4" />
                        <span className="text-sm">上传文件</span>
                      </button>
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[#a0a0a5] transition-all duration-150 hover:bg-white/5 hover:text-white"
                        onClick={() => {
                          setShowAttachMenu(false)
                          imageInputRef.current?.click()
                        }}
                      >
                        <Image className="size-4" />
                        <span className="text-sm">添加图片</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            <ModelSelector />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#6a6a6f] transition-all duration-200 hover:bg-white/5 hover:text-white"
            >
              <Lightbulb className="size-4" />
              <span className="hidden sm:inline">规划</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSend}
              className="flex items-center gap-2 rounded-full bg-[#1488fc] px-4 py-2 text-sm font-medium text-white shadow-[0_0_24px_rgba(20,136,252,0.45)] transition-all duration-200 hover:bg-[#1a94ff] hover:shadow-[0_0_32px_rgba(20,136,252,0.55)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">提交需求</span>
              <SendHorizontal className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"
        multiple
        onChange={(e) => handleFiles(e.target.files, 'file')}
      />
      <input
        ref={imageInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files, 'image')}
      />
    </div>
  )
}
