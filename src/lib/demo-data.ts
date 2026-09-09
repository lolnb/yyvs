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
  name: "林晓舟",
  role: "数字化立项对接人",
  channel: "企业微信 / 数字化项目组",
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

export const GUIDE_TITLE = "今天想推进什么需求？"
export const GUIDE_SUBTITLE =
  "描述业务目标，我会评估复杂度、工作量、资源排期，并告诉你立项该找谁。"
