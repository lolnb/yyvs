'use client'

import type { RefObject } from "react"
import type { ChatMessage } from "@/components/chat/types"
import type { Assessment } from "@/lib/demo-data"

function AssessmentCard({ assessment }: { assessment: Assessment }) {
  return (
    <div className="assessment-card">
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
      <div className="assessment-contact">
        <div className="assessment-label">立项联系人</div>
        <div className="mt-1 font-medium text-white">
          {assessment.contact.name} · {assessment.contact.role}
        </div>
        <div className="text-white/65">{assessment.contact.channel}</div>
      </div>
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
              <div className="bubble bubble-user">
                {message.text ? <p>{message.text}</p> : null}
                {message.attachments.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {message.attachments.map((file) => (
                      <span key={file.id} className="attachment-chip solid">
                        {file.kind === "image" ? "图片" : "文件"} · {file.name}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          )
        }

        const revealed = message.revealedSteps ?? 0
        const steps = message.thinkingSteps ?? []

        return (
          <div key={message.id} className="message-row message-row-assistant">
            <div className="bubble bubble-assistant">
              {steps.length > 0 ? (
                <div className="thinking-block">
                  <div className="thinking-title">分析与思考</div>
                  <ol className="thinking-list">
                    {steps.slice(0, revealed).map((step, index) => (
                      <li key={`${message.id}-step-${index}`}>{step}</li>
                    ))}
                  </ol>
                  {message.status === "thinking" && revealed < steps.length ? (
                    <div className="thinking-pulse">继续分析中…</div>
                  ) : null}
                </div>
              ) : null}

              {message.status === "done" ? (
                <>
                  <p className="whitespace-pre-wrap">{message.text}</p>
                  {message.followUpQuestions?.length ? (
                    <ul className="followup-list">
                      {message.followUpQuestions.map((question) => (
                        <li key={question}>{question}</li>
                      ))}
                    </ul>
                  ) : null}
                  {message.assessment ? (
                    <AssessmentCard assessment={message.assessment} />
                  ) : null}
                </>
              ) : null}
            </div>
          </div>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}
