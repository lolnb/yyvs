'use client'

import { useState } from 'react'
import { RobotBackground } from '@/components/robot-background'
import { ChatPanel } from '@/components/chat/chat-panel'
import { LiquidGlassFilters } from '@/components/ui/liquid-glass-filters'
import { SiteLogo } from '@/components/site-logo'
import { AccountMenu } from '@/components/account-menu'
import { HeroDrawTitle } from '@/components/hero-draw-title'
import {
  GUIDE_SUBTITLE,
  GUIDE_TITLE,
  NAV_PRODUCT_NAME,
} from '@/lib/demo-data'

export default function Home() {
  const [started, setStarted] = useState(false)

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black">
      <LiquidGlassFilters />
      <RobotBackground />

      <header className="site-nav pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="site-nav-bar pointer-events-auto">
          <div className="site-nav-left">
            <a href="/" aria-label="首页" className="site-nav-logo">
              <SiteLogo />
            </a>
            <span className="site-nav-title">{NAV_PRODUCT_NAME}</span>
          </div>
          <AccountMenu />
        </div>
      </header>

      {/* Soft ground — weaker when chatting so replies can overlay the robot */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-500 ${
          started ? 'h-[28%] opacity-70' : 'h-[42%] opacity-100'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      {/* Full column under nav: replies fill down to the composer */}
      <div
        className={`app-ui pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col ${
          started ? 'app-ui-chatting' : ''
        }`}
        style={{
          top: 'calc(44px + env(safe-area-inset-top, 0px))',
        }}
      >
        <div className="pointer-events-auto mx-auto flex h-full w-full max-w-[740px] min-h-0 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8">
          <ChatPanel
            onConversationStart={() => setStarted(true)}
            hero={
              <header className="hero-copy text-center">
                <HeroDrawTitle text={GUIDE_TITLE} />
                <p className="hero-subtitle">{GUIDE_SUBTITLE}</p>
              </header>
            }
          />
        </div>
      </div>
    </main>
  )
}
