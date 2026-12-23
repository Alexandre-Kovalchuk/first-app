import type { Task, TaskUrgency } from "@/types/task"

const pluralRules = new Intl.PluralRules("uk")

export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

/** «Середа, 23 грудня» */
export function formatDayTitle(date: Date): string {
  const title = new Intl.DateTimeFormat("uk", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date)
  return title.charAt(0).toUpperCase() + title.slice(1)
}

/** 90 → «1:30» */
export function formatMinutes(minutes: number): string {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`
}

/** forms: [одна, дві, п'ять] */
export function plural(
  count: number,
  [one, few, many]: [string, string, string]
): string {
  const rule = pluralRules.select(count)
  return rule === "one" ? one : rule === "few" ? few : many
}

export function getUrgency(task: Task, todayKey: string): TaskUrgency {
  if (task.status === "done" || task.dueDate > todayKey) return "none"
  return task.dueDate < todayKey ? "overdue" : "today"
}

export function getOverdueDays(task: Task, todayKey: string): number {
  return Math.round((Date.parse(todayKey) - Date.parse(task.dueDate)) / 864e5)
}

/** Прострочене, потім сьогоднішнє, потім решта; виконане внизу */
export function sortByUrgency(tasks: Task[], todayKey: string): Task[] {
  const rank = (task: Task): number =>
    task.status === "done"
      ? 3
      : { overdue: 0, today: 1, none: 2 }[getUrgency(task, todayKey)]
  return [...tasks].sort((a, b) => rank(a) - rank(b))
}
