import {
  DIGITAL_DEPARTMENT_CONTACT,
  RESOURCE_CALENDAR_SAMPLE,
  type Assessment,
} from "@/lib/demo-data"

export type AttachmentMeta = {
  id: string
  name: string
  type: string
  size: number
  kind: "image" | "file"
}

export type AdvisorInput = {
  text: string
  attachments: AttachmentMeta[]
  historyCount: number
  clarified: boolean
}

export type AdvisorResult = {
  thinkingSteps: string[]
  followUpQuestions?: string[]
  assessment?: Assessment
  replyText: string
}

type ScenarioKey = "campaign" | "report" | "miniapp" | "general"

function detectScenario(text: string, attachments: AttachmentMeta[]): ScenarioKey {
  const blob = `${text} ${attachments.map((a) => a.name).join(" ")}`.toLowerCase()
  if (/活动|落地页|促销|营销|campaign|h5|投放/.test(blob)) return "campaign"
  if (/报表|看板|数据|bi|分析|dashboard/.test(blob)) return "report"
  if (/小程序|微信|mini.?app|订阅消息/.test(blob)) return "miniapp"
  return "general"
}

function attachmentHint(attachments: AttachmentMeta[]): string {
  if (attachments.length === 0) return "暂未收到附件"
  const kinds = attachments.map((a) =>
    a.kind === "image" ? `截图「${a.name}」` : `文档「${a.name}」`,
  )
  return `已收到 ${kinds.join("、")}`
}

function buildAssessment(scenario: ScenarioKey): Assessment {
  const base = {
    resourceCalendar: RESOURCE_CALENDAR_SAMPLE,
    contact: DIGITAL_DEPARTMENT_CONTACT,
  }

  switch (scenario) {
    case "campaign":
      return {
        ...base,
        scenario: "营销活动落地页",
        complexity: "中",
        workloadDays: "8–12 人日",
        summary:
          "偏前台交互与投放链路对接，需确认埋点、多端适配与活动起止时间。",
        suggestedSchedule: "建议窗口：9/15–9/26（约 2 周，含联调与验收）",
      }
    case "report":
      return {
        ...base,
        scenario: "数据报表 / 看板",
        complexity: "中高",
        workloadDays: "15–22 人日",
        summary:
          "涉及数据口径对齐、权限与刷新频率，需业务与数据同学共同确认指标定义。",
        suggestedSchedule: "建议窗口：9/22–10/17（约 3–4 周）",
      }
    case "miniapp":
      return {
        ...base,
        scenario: "微信小程序能力",
        complexity: "高",
        workloadDays: "20–30 人日",
        summary:
          "含账号体系、审核发布与消息触达，需预留提审与合规检查时间。",
        suggestedSchedule: "建议窗口：9/29–10/31（约 4–5 周，含提审缓冲）",
      }
    default:
      return {
        ...base,
        scenario: "通用数字化需求",
        complexity: "中",
        workloadDays: "10–16 人日",
        summary:
          "信息已足够做初评；立项后会拆解为设计、开发、联调与验收里程碑。",
        suggestedSchedule: "建议窗口：9/15–10/10（约 3 周）",
      }
  }
}

function buildThinking(
  scenario: ScenarioKey,
  text: string,
  attachments: AttachmentMeta[],
): string[] {
  const scenarioLabel =
    scenario === "campaign"
      ? "营销活动落地页"
      : scenario === "report"
        ? "数据报表 / 看板"
        : scenario === "miniapp"
          ? "微信小程序"
          : "通用业务需求"

  return [
    "识别来源部门与诉求类型…",
    `归类为「${scenarioLabel}」场景`,
    attachmentHint(attachments),
    text.trim()
      ? `提取关键信息：${text.trim().slice(0, 48)}${text.trim().length > 48 ? "…" : ""}`
      : "正文较少，将结合附件与追问补全边界",
    "对照当前研发资源日历与在研项目负载…",
    "估算复杂度、人日区间与可排期窗口",
  ]
}

export function advise(input: AdvisorInput): AdvisorResult {
  const text = input.text.trim()
  const scenario = detectScenario(text, input.attachments)
  const thinkingSteps = buildThinking(scenario, text, input.attachments)

  const hasEnoughSignal =
    text.length >= 24 ||
    input.attachments.length > 0 ||
    input.clarified ||
    input.historyCount >= 2

  if (!hasEnoughSignal) {
    const followUpQuestions = [
      "期望上线时间或活动档期是什么时候？",
      "主要面向内部同事，还是外部客户？是否需要登录/权限？",
    ]
    return {
      thinkingSteps,
      followUpQuestions,
      replyText:
        "我先记下来了。为了给出更准的工作量与排期，请再补充下面两点：",
    }
  }

  const assessment = buildAssessment(scenario)
  return {
    thinkingSteps,
    assessment,
    replyText: `基于你描述的「${assessment.scenario}」，这是数字化部门的初评结果（Demo 模拟数据）：`,
  }
}
