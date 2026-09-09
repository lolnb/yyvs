export type ComplexityLevel = "低" | "中" | "中高" | "高"

export type ResourceDay = {
  date: string
  label: string
  load: "空闲" | "适中" | "饱和"
}

export type ContactPerson = {
  name: string
  role: string
  channel: string
}

export type Assessment = {
  scenario: string
  complexity: ComplexityLevel
  workloadDays: string
  summary: string
  resourceCalendar: ResourceDay[]
  suggestedSchedule: string
  contact: ContactPerson
}

export const DIGITAL_DEPARTMENT_CONTACT: ContactPerson = {
  name: "韩宇翔",
  role: "产品经理",
  channel: "数字化管理本部",
}

export const RESOURCE_CALENDAR_SAMPLE: ResourceDay[] = [
  { date: "09-09", label: "周二", load: "饱和" },
  { date: "09-10", label: "周三", load: "饱和" },
  { date: "09-11", label: "周四", load: "适中" },
  { date: "09-12", label: "周五", load: "适中" },
  { date: "09-15", label: "周一", load: "空闲" },
  { date: "09-16", label: "周二", load: "空闲" },
  { date: "09-17", label: "周三", load: "适中" },
  { date: "09-18", label: "周四", load: "空闲" },
]

/**
 * Guide copy — macOS / MacBook Pro Chinese marketing rhythm:
 * short display lines, calm benefit, no feature laundry lists.
 */
export const NAV_PRODUCT_NAME = "数字化需求探索"
export const GUIDE_TITLE = "积极沟通 一起实现"
export const GUIDE_SUBTITLE =
  "我会帮你评估项目复杂程度、工作量与排期计划。"

export const GUIDE_TITLE_CONTINUED = "再补充一些细节。"
export const GUIDE_SUBTITLE_CONTINUED = "信息越充分，评估就越准确。"

export const COMPOSER_PLACEHOLDER = "请描述你的详细需求…"
