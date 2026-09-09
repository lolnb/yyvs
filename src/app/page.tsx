'use client'

import { useState } from 'react'
import { RobotBackground } from '@/components/robot-background'
import { ChatPanel } from '@/components/chat/chat-panel'
import { GUIDE_SUBTITLE, GUIDE_TITLE } from '@/lib/demo-data'

export default function Home() {
  const [started, setStarted] = useState(false)

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black">
      <RobotBackground />

      {/* Lower-half atmosphere only — keeps robot upper body clear */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#02060c] via-[#02060c]/70 to-transparent" />
        <div className="tech-grid absolute inset-0 opacity-[0.35]" />
        <div className="tech-glow absolute inset-x-0 bottom-0 h-40" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[48%] flex-col justify-end">
        <div className="pointer-events-auto mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] pt-2">
          <div className="tech-guide text-center">
            <div className="tech-status">
              <span className="tech-status-dot" />
              <span>SYSTEM ONLINE</span>
              <span className="tech-status-sep" />
              <span>REQ ADVISOR</span>
            </div>
            <h1 className="tech-title">
              {started ? '继续补充你的需求' : GUIDE_TITLE}
            </h1>
            <p className="tech-subtitle">
              {started
                ? '我会根据新信息更新复杂度、排期与对接建议'
                : GUIDE_SUBTITLE}
            </p>
          </div>
          <ChatPanel onConversationStart={() => setStarted(true)} />
        </div>
      </div>
    </main>
  )
}
