import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { formatMinutes, getOverdueDays, getUrgency, plural } from "@/lib/day"
import { cn } from "@/lib/utils"
import type { Task, TaskStatus } from "@/types/task"

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "Не почато",
  "in-progress": "У роботі",
  paused: "На паузі",
  done: "Виконано",
}

const CASCADE_STEP_MS = 55

function formatOverdue(days: number): string {
  if (days === 1) return "Прострочено на день"
  return `Прострочено на ${days} ${plural(days, ["день", "дні", "днів"])}`
}

type TaskItemProps = {
  task: Task
  todayKey: string
  index: number
  isCurrent: boolean
  onAction: () => void
  onDoneChange: (id: string, done: boolean) => void
}

export function TaskItem({
  task,
  todayKey,
  index,
  isCurrent,
  onAction,
  onDoneChange,
}: TaskItemProps) {
  const checkboxId = `task-${task.id}`
  const done = task.status === "done"
  const inProgress = task.status === "in-progress"
  const urgency = getUrgency(task, todayKey)
  const overdueDays = getOverdueDays(task, todayKey)

  return (
    <li
      className="flex animate-in items-start gap-4 border-t p-4 duration-300 fill-mode-both fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
      style={{ animationDelay: `${index * CASCADE_STEP_MS}ms` }}
    >
      {/* Акцент належить терміновому, тому галочка нейтральна */}
      <Checkbox
        id={checkboxId}
        checked={done}
        onCheckedChange={(checked) => onDoneChange(task.id, checked)}
        className="mt-1 data-checked:border-muted-foreground data-checked:bg-muted-foreground data-checked:text-card dark:data-checked:bg-muted-foreground"
      />

      {/* basis-56: коли назві тісно, кнопка, статус і час переносяться під неї */}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2">
        <div className="flex min-w-0 flex-1 basis-56 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <label
              htmlFor={checkboxId}
              className="min-w-0 cursor-pointer text-base leading-normal"
            >
              <span
                data-done={done}
                className={cn("strike", done && "text-muted-foreground")}
              >
                {task.title}
              </span>
            </label>
            {urgency === "overdue" && (
              <Badge variant="destructive">{formatOverdue(overdueDays)}</Badge>
            )}
            {urgency === "today" && <Badge>Здати сьогодні</Badge>}
          </div>
          <span className="text-sm text-muted-foreground">{task.project}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {isCurrent && (
            <Button onClick={onAction}>
              {inProgress ? "Завершити задачу" : "Почати задачу"}
            </Button>
          )}

          <div className="flex shrink-0 items-baseline gap-4">
            <span
              className={cn(
                "w-22 text-sm",
                inProgress ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {STATUS_LABELS[task.status]}
            </span>
            <span
              className={cn(
                "w-10 text-right font-mono text-xs tabular-nums",
                done && "text-muted-foreground"
              )}
            >
              <span className="sr-only">Оцінка часу: </span>
              {formatMinutes(task.estimateMinutes)}
            </span>
          </div>
        </div>
      </div>
    </li>
  )
}
