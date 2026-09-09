'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Plus,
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
import { COMPOSER_PLACEHOLDER } from '@/lib/demo-data'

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
    icon: <Zap className="size-4 text-[#f5f5f7]/70" />,
    badge: '默认',
  },
  {
    id: 'advisor-deep',
    name: '深度分析',
    description: '更细的工作量拆解',
    icon: <Sparkles className="size-4 text-[#f5f5f7]/70" />,
    badge: '推荐',
  },
  {
    id: 'advisor-lite',
    name: '轻量模式',
    description: '更快给出方向',
    icon: <Brain className="size-4 text-[#f5f5f7]/70" />,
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
        className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium tracking-[-0.01em] text-[#a1a1a6] transition-all duration-200 hover:bg-white/8 hover:text-[#f5f5f7] active:scale-95"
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
          <div className="liquid-menu absolute bottom-full left-0 z-50 mb-2 min-w-[220px] overflow-hidden">
            <div className="relative z-[1] p-1.5">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.06em] text-[#86868b] uppercase">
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
                  className={`flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-left transition-all duration-150 ${
                    selected.id === model.id
                      ? 'bg-white/12 text-[#f5f5f7]'
                      : 'text-[#a1a1a6] hover:bg-white/8 hover:text-[#f5f5f7]'
                  }`}
                >
                  <div className="shrink-0">{model.icon}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium tracking-[-0.01em]">
                        {model.name}
                      </span>
                      {model.badge ? (
                        <span className="rounded-full border border-[rgba(217,207,207,0.28)] bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-[#f5f5f7]/80">
                          {model.badge}
                        </span>
                      ) : null}
                    </div>
                    <span className="text-[11px] text-[#86868b]">
                      {model.description}
                    </span>
                  </div>
                  {selected.id === model.id ? (
                    <Check className="size-4 shrink-0 text-[#f5f5f7]/80" />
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
  placeholder = COMPOSER_PLACEHOLDER,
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
    textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`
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
    <div className="relative mx-auto w-full max-w-[640px]">
      <div className="liquid-shell">
        <div className="liquid-shell-blur backdrop-blur-[40px] backdrop-saturate-150" />
        <div className="liquid-shell-rim" />
        <div className="liquid-shell-shine" />
        <div className="liquid-shell-body">
          {attachments.length > 0 ? (
            <div className="flex flex-wrap gap-2 px-4 pt-3.5">
              {attachments.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() =>
                    setAttachments((prev) =>
                      prev.filter((item) => item.id !== file.id),
                    )
                  }
                  className="attachment-chip"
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

          <div>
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
              className="min-h-[56px] max-h-[140px] w-full resize-none bg-transparent px-5 pt-4 pb-1.5 text-[17px] leading-[1.35] tracking-[-0.022em] text-[#f5f5f7] placeholder:text-[#6e6e73] focus:outline-none disabled:opacity-50"
              style={{ height: '56px' }}
            />
          </div>

          <div className="flex items-center justify-between px-3 pb-2.5 pt-0.5">
            <div className="flex items-center gap-0.5">
              <div className="relative">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setShowAttachMenu(!showAttachMenu)}
                  className="liquid-icon-btn"
                  aria-label="添加附件"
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
                    <div className="liquid-menu absolute bottom-full left-0 z-50 mb-2 overflow-hidden">
                      <div className="min-w-[176px] p-1.5">
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 rounded-[12px] px-3 py-2 text-[#a1a1a6] transition-all duration-150 hover:bg-white/10 hover:text-[#f5f5f7]"
                          onClick={() => {
                            setShowAttachMenu(false)
                            fileInputRef.current?.click()
                          }}
                        >
                          <Paperclip className="size-4" />
                          <span className="text-[15px] tracking-[-0.01em]">
                            上传文件
                          </span>
                        </button>
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 rounded-[12px] px-3 py-2 text-[#a1a1a6] transition-all duration-150 hover:bg-white/10 hover:text-[#f5f5f7]"
                          onClick={() => {
                            setShowAttachMenu(false)
                            imageInputRef.current?.click()
                          }}
                        >
                          <Image className="size-4" />
                          <span className="text-[15px] tracking-[-0.01em]">
                            添加图片
                          </span>
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
              <ModelSelector />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSend}
              className="liquid-send"
              aria-label="提交需求"
            >
              <span className="hidden sm:inline">继续</span>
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
