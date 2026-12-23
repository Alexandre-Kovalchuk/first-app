import { useState } from "react"

import { TaskItem } from "@/components/task-item"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
import type { TaskStatus } from "@/types/task"

function describeUrgent(overdue: number, dueToday: number): string {
  const total = overdue + dueToday
  if (total === 0) return "Нічого не горить."

  const count = `${total} ${plural(total, ["задача", "задачі", "задач"])}`
  if (overdue === 0) return `Сьогодні горить ${count}.`

  const late = `${overdue} ${plural(overdue, ["прострочена", "прострочені", "прострочених"])}`
  return dueToday === 0
    ? `Горить ${late} ${plural(overdue, ["задача", "задачі", "задач"])}.`
    : `Горить ${count}: ${late}, ${dueToday} на сьогодні.`
}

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
  const minutesLeft = open.reduce((sum, task) => sum + task.estimateMinutes, 0)
  const overdue = open.filter(
    (task) => getUrgency(task, todayKey) === "overdue"
  )
  const dueToday = open.filter((task) => getUrgency(task, todayKey) === "today")
  const next = overdue[0] ?? dueToday[0]
  const nextStarted = next?.status === "in-progress"

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-6xl flex-col gap-10 px-4 py-8 sm:px-8 sm:py-12">
      <header className="flex flex-col gap-8">
        <h1 className="font-display text-[clamp(3.25rem,10vw,7.5rem)] leading-[1.05] font-bold tracking-tight text-balance">
          {formatDayTitle(today)}
        </h1>

        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-6">
          <div className="flex flex-col items-start gap-4">
            <div role="status" className="flex flex-col gap-1">
              <p className="text-xl font-medium">
                {describeUrgent(overdue.length, dueToday.length)}
              </p>
              {next && (
                <p className="text-muted-foreground">
                  {nextStarted ? "Зараз у роботі" : "Почни з задачі"} «
                  {next.title}».
                </p>
              )}
            </div>
            {next && (
              <Button
                size="lg"
                onClick={() =>
                  setStatus(next.id, nextStarted ? "done" : "in-progress")
                }
              >
                {nextStarted ? "Завершити задачу" : "Почати задачу"}
              </Button>
            )}
          </div>

          <Progress
            value={doneCount}
            max={tasks.length}
            getAriaValueText={() => `${doneCount} з ${tasks.length}`}
            className="items-baseline **:data-[slot=progress-indicator]:bg-foreground motion-reduce:**:data-[slot=progress-indicator]:transition-none"
          >
            <ProgressLabel>Виконано</ProgressLabel>
            <ProgressValue className="font-mono text-3xl text-foreground [word-spacing:-0.35em]">
              {() => `${doneCount} з ${tasks.length}`}
            </ProgressValue>
          </Progress>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <Card className="pb-0 [--card-spacing:--spacing(4)] sm:[--card-spacing:--spacing(6)]">
          <CardHeader>
            <CardTitle>
              <h2>Задачі на сьогодні</h2>
            </CardTitle>
            <CardDescription>
              {open.length > 0
                ? `Лишилося роботи на ${formatMinutes(minutesLeft)} год`
                : "Усе зроблено"}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <ul>
              {tasks.map((task, index) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  todayKey={todayKey}
                  index={index}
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
