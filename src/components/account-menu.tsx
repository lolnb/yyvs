'use client'

import {
  History,
  CircleHelp,
  Mail,
  UserRound,
  LogOut,
} from 'lucide-react'
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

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
  return (
    <GlassMenu>
      <GlassMenuTrigger aria-label={ACCOUNT.name} className="!px-2 sm:!px-3">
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
      </GlassMenuTrigger>

      <GlassMenuContent align="end" className="popup-menu w-52">
        <div className="popup-menu-items">
          <GlassMenuGroup>
            <GlassMenuLabel className="account-popover-head !opacity-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ACCOUNT.avatar}
                alt=""
                width={32}
                height={32}
                className="account-avatar account-avatar-lg"
                draggable={false}
              />
              <span className="grid gap-1">
                <span className="text-sm font-semibold">{ACCOUNT.name}</span>
                <span className="text-xs tabular-nums opacity-65">+86 185****3007</span>
              </span>
            </GlassMenuLabel>
            <GlassMenuSeparator />
            {MENU_ITEMS.map(({ id, icon: Icon, label, ...item }) => (
              <GlassMenuItem key={id} label={label} destructive={'danger' in item && item.danger}>
                <Icon aria-hidden className="opacity-80" />
                {label}
              </GlassMenuItem>
            ))}
          </GlassMenuGroup>
        </div>
      </GlassMenuContent>
    </GlassMenu>
  )
}
