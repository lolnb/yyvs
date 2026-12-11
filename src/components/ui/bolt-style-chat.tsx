'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, MenuContent, MenuTrigger } from '@ui-sdk/react/menu'
import {
  Plus,
  Paperclip,
  Image as ImageIcon,
  FileText,
  ChevronDown,
  Sparkles,
  Zap,
  Brain,
  SendHorizontal,
  X,
} from 'lucide-react'
import type { ChatAttachment } from '@/components/chat/types'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import {
  GlassMenuItem,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
} from '@/components/liquid-glass/glass-menu'
import { SURFACE_CARD } from '@/components/liquid-glass/glass-popup'
import { COMPOSER_PLACEHOLDER } from '@/lib/demo-data'

const models = [
  {
    id: 'advisor-fast',
    name: '快速评估',
    description: '适合初评与排期建议',
    icon: Zap,
    badge: '默认',
  },
  {
    id: 'advisor-deep',
    name: '深度分析',
    description: '更细的工作量拆解',
    icon: Sparkles,
    badge: '推荐',
  },
  {
    id: 'advisor-lite',
    name: '轻量模式',
    description: '更快给出方向',
    icon: Brain,
  },
]

function ComposerMenuContent({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <MenuContent
      side="top"
      align="start"
      sideOffset={8}
      data-glass-skip=""
      render={<GlassCard {...SURFACE_CARD} />}
      className={`popup-menu min-w-44 p-1.5 text-[15px] outline-none transition-opacity duration-150 ease-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-reduce:transition-none ${className}`}
    >
      <div className="popup-menu-items">{children}</div>
    </MenuContent>
  )
}

function ModelSelector() {
  const [value, setValue] = useState(models[0].id)
  const selected = models.find((model) => model.id === value) ?? models[0]
  const SelectedIcon = selected.icon

  return (
    <Menu>
      <MenuTrigger
        render={<GlassButton size="lg" pull={false} className="group !px-3 !font-medium sm:!px-4" />}
      >
        <SelectedIcon aria-hidden />
        <span>{selected.name}</span>
        <ChevronDown aria-hidden className="opacity-60 transition-transform group-aria-expanded:rotate-180 motion-reduce:transition-none" />
      </MenuTrigger>
      <ComposerMenuContent className="w-60">
        <GlassMenuRadioGroup aria-label="选择模式" value={value} onValueChange={setValue}>
          {models.map(({ id, name, description, icon: Icon, badge }) => (
            <GlassMenuRadioItem key={id} value={id} label={name} closeOnSelect className="!h-12">
              <Icon aria-hidden className="opacity-75" />
              <span className="grid gap-0.5">
                <span className="flex items-center gap-2 text-sm">
                  {name}
                  {badge ? <span className="text-[10px] opacity-65">{badge}</span> : null}
                </span>
                <span className="text-[11px] opacity-70">{description}</span>
              </span>
            </GlassMenuRadioItem>
          ))}
        </GlassMenuRadioGroup>
      </ComposerMenuContent>
    </Menu>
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

  const handleFiles = (files: FileList | null, kindHint: 'image' | 'file') => {
    if (!files?.length) return
    const added = Array.from(files, (file): ChatAttachment => ({
      id: makeId(),
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size,
      kind: kindHint === 'image' || file.type.startsWith('image/') ? 'image' : 'file',
    }))
    setAttachments((previous) => [...previous, ...added].slice(0, 5))
    if (fileInputRef.current) fileInputRef.current.value = ''
    if (imageInputRef.current) imageInputRef.current.value = ''
  }

  const handleSubmit = () => {
    if (!canSend) return
    onSend({ text: message.trim(), attachments })
    setMessage('')
    setAttachments([])
  }

  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <GlassCard tint={0.5} blur={6} className="composer-card">
        {attachments.length > 0 ? (
          <div className="flex flex-wrap gap-2 px-3 pt-3">
            {attachments.map((file) => (
              <GlassButton
                key={file.id}
                size="sm"
                material="tinted"
                className="max-w-full min-w-0 bg-neutral-800 text-white"
                aria-label={`移除 ${file.name}`}
                title={file.name}
                onClick={() => setAttachments((previous) => previous.filter((item) => item.id !== file.id))}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  {file.kind === 'image' ? <ImageIcon aria-hidden /> : <FileText aria-hidden />}
                  <span className="truncate">{file.name}</span>
                  <X aria-hidden />
                </span>
              </GlassButton>
            ))}
          </div>
        ) : null}

        <textarea
          ref={textareaRef}
          value={message}
          disabled={disabled}
          aria-label={placeholder}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              handleSubmit()
            }
          }}
          placeholder={placeholder}
          className="block min-h-14 max-h-[140px] w-full resize-none bg-transparent px-5 pt-4 pb-1.5 text-[17px] leading-[1.35] tracking-[-0.022em] focus:outline-none disabled:opacity-50"
        />

        <div className="flex items-center justify-between gap-2 px-2.5 pt-0.5 pb-2.5 sm:px-3">
          <div className="flex items-center gap-2">
            <Menu>
              <MenuTrigger
                disabled={disabled}
                aria-label="添加附件"
                render={<GlassButton size="lg" pull={false} className="w-12 !px-0" icon={<Plus aria-hidden />} />}
              />
              <ComposerMenuContent>
                <GlassMenuItem label="上传文件" onSelect={() => fileInputRef.current?.click()}>
                  <Paperclip aria-hidden />
                  上传文件
                </GlassMenuItem>
                <GlassMenuItem label="添加图片" onSelect={() => imageInputRef.current?.click()}>
                  <ImageIcon aria-hidden />
                  添加图片
                </GlassMenuItem>
              </ComposerMenuContent>
            </Menu>
            <ModelSelector />
          </div>

          <GlassButton
            size="lg"
            material="tinted"
            className="composer-submit !px-3 sm:!px-5"
            icon={<SendHorizontal aria-hidden />}
            onClick={handleSubmit}
            disabled={!canSend}
            aria-label="提交需求"
          >
            <span className="hidden sm:inline">继续</span>
          </GlassButton>
        </div>
      </GlassCard>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"
        multiple
        onChange={(event) => handleFiles(event.target.files, 'file')}
      />
      <input
        ref={imageInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        multiple
        onChange={(event) => handleFiles(event.target.files, 'image')}
      />
    </div>
  )
}
