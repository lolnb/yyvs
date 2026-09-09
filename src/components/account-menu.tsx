'use client'

import { useEffect, useRef, useState } from 'react'
import {
  History,
  CircleHelp,
  Mail,
  UserRound,
  LogOut,
} from 'lucide-react'

const ACCOUNT = {
  name: '韩宇翔',
  avatar: '/avatar.jpg',
} as const

const MENU_ITEMS = [
  { id: 'history', label: '历史对话', icon: History },
  { id: 'help', label: '帮助说明', icon: CircleHelp },
  { id: 'contact', label: '联系我们', icon: Mail },
  { id: 'profile', label: '个人信息', icon: UserRound },
  { id: 'logout', label: '退出登录', icon: LogOut, danger: true },
] as const

export function AccountMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="account-menu" ref={rootRef}>
      <button
        type="button"
        className="account-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="account-name">{ACCOUNT.name}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ACCOUNT.avatar}
          alt=""
          width={28}
          height={28}
          className="account-avatar"
          draggable={false}
        />
      </button>

      {open ? (
        <div className="account-popover" role="menu">
          <div className="account-popover-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ACCOUNT.avatar}
              alt=""
              width={32}
              height={32}
              className="account-avatar account-avatar-lg"
              draggable={false}
            />
            <div className="account-popover-meta">
              <div className="account-popover-name">{ACCOUNT.name}</div>
              <div className="account-popover-hint">+86 185****3007</div>
            </div>
          </div>
          <div className="account-popover-list">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  className={`account-menu-item${'danger' in item && item.danger ? ' is-danger' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="size-4 shrink-0 opacity-80" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
