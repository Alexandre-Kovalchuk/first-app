import { useState } from "react"

import { TaskItem } from "@/components/task-item"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { WeekSummary } from "@/components/week-summary"
import { tasks as initialTasks, week, weekGoalMinutes } from "@/data/my-day"
import {
  formatDayTitle,
  formatMinutes,
  getUrgency,
  plural,
  sortByUrgency,
  toDateKey,
} from "@/lib/day"
import type { Task, TaskStatus } from "@/types/task"

const FEW_TASKS: Record<number, string> = { 2: "дві", 3: "три", 4: "чотири" }

function describeUrgent(urgentCount: number, allDone: boolean): string {
  if (allDone) return "Усе на сьогодні зроблено."
  if (urgentCount === 0) return "Нічого не горить."
  if (urgentCount === 1) return "Сьогодні горить одна задача."
  if (urgentCount in FEW_TASKS) {
    return `Сьогодні горять ${FEW_TASKS[urgentCount]} задачі.`
  }
  return `Сьогодні горить ${urgentCount} ${plural(urgentCount, ["задача", "задачі", "задач"])}.`
}

const sumEstimates = (tasks: Task[]): number =>
  tasks.reduce((sum, task) => sum + task.estimateMinutes, 0)

export function MyDay() {
  const [today] = useState(() => new Date())
  const todayKey = toDateKey(today)
  // Сортуємо один раз: виконана задача лишається на місці, а не стрибає вниз
  const [tasks, setTasks] = useState(() =>
    sortByUrgency(initialTasks, todayKey)
  )

  const setStatus = (id: string, status: TaskStatus) =>
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, status } : task))
    )

  const open = tasks.filter((task) => task.status !== "done")
  const doneCount = tasks.length - open.length
  const allDone = open.length === 0
  const urgent = open.filter((task) => getUrgency(task, todayKey) !== "none")
  const currentTask =
    open.find((task) => task.status === "in-progress") ?? open[0]

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[79rem] flex-col gap-10 px-4 py-8 sm:px-8 sm:py-14">
      <header className="flex flex-col gap-8">
        <h1 className="font-display text-[clamp(3.25rem,10vw,7.5rem)] leading-[1.05] font-bold tracking-tight text-balance">
          {formatDayTitle(today)}
        </h1>

        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-6">
          <div role="status" className="flex flex-col gap-1">
            <p className="text-xl font-medium">
              {describeUrgent(urgent.length, allDone)}
            </p>
            {!allDone && (
              <p className="text-sm text-muted-foreground">
                {urgent.length > 0 ? "На термінове треба" : "Лишилося роботи"}{" "}
                <span className="font-mono text-xs text-foreground tabular-nums">
                  {formatMinutes(
                    sumEstimates(urgent.length > 0 ? urgent : open)
                  )}
                </span>
              </p>
            )}
          </div>

          <Progress
            value={doneCount}
            max={tasks.length}
            getAriaValueText={() => `${doneCount} з ${tasks.length}`}
            className="items-baseline **:data-[slot=progress-indicator]:bg-foreground motion-reduce:**:data-[slot=progress-indicator]:transition-none"
          >
            <ProgressValue className="ml-0 font-mono text-3xl text-foreground [word-spacing:-0.35em]">
              {() => `${doneCount} з ${tasks.length}`}
            </ProgressValue>
            <ProgressLabel className="ml-auto font-normal text-muted-foreground">
              виконано
            </ProgressLabel>
          </Progress>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Card className="pb-0">
          <CardHeader>
            <CardTitle>
              <h2>Задачі на сьогодні</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-0">
            <ul>
              {tasks.map((task, index) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  todayKey={todayKey}
                  index={index}
                  isCurrent={task.id === currentTask?.id}
                  onAction={() =>
                    setStatus(
                      task.id,
                      task.status === "in-progress" ? "done" : "in-progress"
                    )
                  }
                  onDoneChange={(id, done) =>
                    setStatus(id, done ? "done" : "todo")
                  }
                />
              ))}
            </ul>
          </CardContent>
        </Card>

        <WeekSummary days={week} goalMinutes={weekGoalMinutes} today={today} />
      </div>
    </main>
  )
}
