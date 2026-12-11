'use client'

import type { RefObject } from "react"
import type { ChatMessage } from "@/components/chat/types"
import { GlassCard } from "@/components/liquid-glass/glass-card"
import type { Assessment } from "@/lib/demo-data"

function AssessmentCard({ assessment }: { assessment: Assessment }) {
  return (
    <div className="assessment-card reveal-block">
      <div className="assessment-row">
        <span className="assessment-label">场景</span>
        <span>{assessment.scenario}</span>
      </div>
      <div className="assessment-row">
        <span className="assessment-label">复杂度</span>
        <span className="assessment-badge">{assessment.complexity}</span>
      </div>
      <div className="assessment-row">
        <span className="assessment-label">工作量</span>
        <span>{assessment.workloadDays}</span>
      </div>
      <p className="assessment-summary">{assessment.summary}</p>
      <div>
        <div className="assessment-label mb-1.5">近两周资源日历</div>
        <div className="resource-grid">
          {assessment.resourceCalendar.map((day) => (
            <div
              key={day.date}
              className={`resource-cell resource-${day.load === "空闲" ? "free" : day.load === "适中" ? "mid" : "busy"}`}
            >
              <span>
                {day.date} {day.label}
              </span>
              <strong>{day.load}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="assessment-row">
        <span className="assessment-label">建议排期</span>
        <span>{assessment.suggestedSchedule}</span>
      </div>
      <GlassCard blur={5} tint={0.78} className="assessment-contact rounded-2xl">
        <div className="assessment-label !text-current opacity-70">立项联系人</div>
        <div className="mt-1 font-medium">
          {assessment.contact.name} · {assessment.contact.role}
        </div>
        <div className="opacity-75">{assessment.contact.channel}</div>
      </GlassCard>
    </div>
  )
}

type MessageListProps = {
  messages: ChatMessage[]
  bottomRef: RefObject<HTMLDivElement | null>
}

export function MessageList({ messages, bottomRef }: MessageListProps) {
  return (
    <div className="message-list">
      {messages.map((message) => {
        if (message.role === "user") {
          return (
            <div key={message.id} className="message-row message-row-user">
              <GlassCard tint={0.68} blur={6} className="bubble bubble-user rounded-[1.375rem_1.375rem_0.5rem_1.375rem]">
                {message.text ? <p>{message.text}</p> : null}
                {message.attachments.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {message.attachments.map((file) => (
                      <span key={file.id} className="attachment-chip">
                        {file.kind === "image" ? "图片" : "文件"} · {file.name}
                      </span>
                    ))}
                  </div>
                ) : null}
              </GlassCard>
            </div>
          )
        }

        const revealed = message.revealedSteps ?? 0
        const steps = message.thinkingSteps ?? []
        const streamingThinking = message.streamingThinkingText
        const showThinking =
          steps.length > 0 &&
          (revealed > 0 ||
            streamingThinking != null ||
            message.status === "thinking")

        return (
          <div key={message.id} className="message-row message-row-assistant">
            <div className="bubble bubble-assistant">
              {showThinking ? (
                <div className="thinking-block">
                  <div className="thinking-title">分析与思考</div>
                  <ol className="thinking-list">
                    {steps.slice(0, revealed).map((step, index) => (
                      <li
                        key={`${message.id}-step-${index}`}
                        className="thinking-item is-complete"
                      >
                        {step}
                      </li>
                    ))}
                    {message.status === "thinking" &&
                    streamingThinking != null ? (
                      <li className="thinking-item is-streaming">
                        {streamingThinking}
                        <span className="stream-caret" aria-hidden />
                      </li>
                    ) : null}
                  </ol>
                </div>
              ) : null}

              {message.status === "streaming" || message.status === "done" ? (
                <div className="reply-block">
                  {message.text || message.status === "streaming" ? (
                    <p className="whitespace-pre-wrap reply-text">
                      {message.text}
                      {message.status === "streaming" ? (
                        <span className="stream-caret" aria-hidden />
                      ) : null}
                    </p>
                  ) : null}
                  {message.status === "done" &&
                  message.followUpQuestions?.length ? (
                    <ul className="followup-list reveal-block">
                      {message.followUpQuestions.map((question, index) => (
                        <li
                          key={question}
                          className="followup-item"
                          style={{ animationDelay: `${index * 70}ms` }}
                        >
                          {question}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {message.status === "done" && message.assessment ? (
                    <AssessmentCard assessment={message.assessment} />
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}
