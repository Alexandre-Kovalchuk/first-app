import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { formatMinutes, getOverdueDays, getUrgency, plural } from "@/lib/day"
import { cn } from "@/lib/utils"
import type { Task, TaskStatus } from "@/types/task"

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "Не почато",
  "in-progress": "У роботі",
  done: "Виконано",
}

const CASCADE_STEP_MS = 55

type TaskItemProps = {
  task: Task
  todayKey: string
  index: number
  onDoneChange: (id: string, done: boolean) => void
}

export function TaskItem({
  task,
  todayKey,
  index,
  onDoneChange,
}: TaskItemProps) {
  const checkboxId = `task-${task.id}`
  const done = task.status === "done"
  const urgency = getUrgency(task, todayKey)
  const overdueDays = getOverdueDays(task, todayKey)

  return (
    <li
      className="flex animate-in items-start gap-4 border-t px-4 py-4 duration-300 fill-mode-both fade-in slide-in-from-bottom-2 motion-reduce:animate-none sm:px-6"
      style={{ animationDelay: `${index * CASCADE_STEP_MS}ms` }}
    >
      {/* Акцент належить терміновому, тому галочка нейтральна */}
      <Checkbox
        id={checkboxId}
        checked={done}
        onCheckedChange={(checked) => onDoneChange(task.id, checked)}
        className="mt-1 data-checked:border-muted-foreground data-checked:bg-muted-foreground data-checked:text-card dark:data-checked:bg-muted-foreground"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <label
            htmlFor={checkboxId}
            className="cursor-pointer text-base leading-normal"
          >
            <span
              data-done={done}
              className={cn("strike", done && "text-muted-foreground")}
            >
              {task.title}
            </span>
          </label>
          <span className="text-sm text-muted-foreground">{task.project}</span>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 sm:h-6 sm:flex-nowrap">
          {urgency === "overdue" && (
            <Badge variant="destructive">
              Прострочено на {overdueDays}{" "}
              {plural(overdueDays, ["день", "дні", "днів"])}
            </Badge>
          )}
          {urgency === "today" && <Badge>Здати сьогодні</Badge>}
          <span className="text-sm whitespace-nowrap text-muted-foreground sm:w-20">
            {STATUS_LABELS[task.status]}
          </span>
        </div>
      </div>

      <span
        className={cn(
          "flex h-6 shrink-0 items-center gap-1.5 text-sm",
          done && "text-muted-foreground"
        )}
      >
        <span className="sr-only">Оцінка часу:</span>
        <span className="font-mono text-xs tabular-nums">
          {formatMinutes(task.estimateMinutes)}
        </span>
        <span className="text-muted-foreground">год</span>
      </span>
    </li>
  )
}
