export type TaskStatus = "todo" | "in-progress" | "paused" | "done"

export type Task = {
  id: string
  title: string
  project: string
  estimateMinutes: number
  status: TaskStatus
  /** Локальна дата здачі у форматі YYYY-MM-DD */
  dueDate: string
}

export type TaskUrgency = "overdue" | "today" | "none"

export type WeekDay = {
  label: string
  name: string
  trackedMinutes: number
}
