import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { formatMinutes } from "@/lib/day"
import { cn } from "@/lib/utils"
import type { WeekDay } from "@/types/task"

type WeekSummaryProps = {
  days: WeekDay[]
  goalMinutes: number
  today: Date
}

export function WeekSummary({ days, goalMinutes, today }: WeekSummaryProps) {
  const todayIndex = (today.getDay() + 6) % 7
  const total = days
    .slice(0, todayIndex + 1)
    .reduce((sum, day) => sum + day.trackedMinutes, 0)
  const left = goalMinutes - total
  const longestDay = Math.max(...days.map((day) => day.trackedMinutes), 1)

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2>Години за тиждень</h2>
        </CardTitle>
        <CardDescription>
          {left > 0
            ? `Ще ${formatMinutes(left)} до цілі ${formatMinutes(goalMinutes)}`
            : "Ціль тижня виконано"}
        </CardDescription>
        <CardAction className="font-mono text-xl leading-none tabular-nums">
          {formatMinutes(total)}
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-1">
          {days.map((day, index) => {
            const upcoming = index > todayIndex
            const isToday = index === todayIndex
            const minutes = upcoming ? 0 : day.trackedMinutes

            return (
              <li
                key={day.label}
                aria-current={isToday ? "date" : undefined}
                className={cn(
                  "grid grid-cols-[1.5rem_1fr_2.5rem] items-center gap-3",
                  isToday ? "font-medium" : "text-muted-foreground"
                )}
              >
                <span>{day.label}</span>
                <Progress
                  value={minutes}
                  max={longestDay}
                  aria-label={day.name}
                  getAriaValueText={() => `${formatMinutes(minutes)} год`}
                  className={cn(
                    isToday
                      ? "**:data-[slot=progress-indicator]:bg-foreground"
                      : "**:data-[slot=progress-indicator]:bg-muted-foreground"
                  )}
                />
                <span className="text-right font-mono text-xs tabular-nums">
                  {upcoming ? "–" : formatMinutes(minutes)}
                </span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
