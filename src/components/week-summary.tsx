import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { formatMinutes, formatWeekRange } from "@/lib/day"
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
  const percent = Math.round((total / goalMinutes) * 100)
  const goalHours = goalMinutes / 60

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Години за тиждень</h2>
        </CardTitle>
        <CardDescription>{formatWeekRange(today)}</CardDescription>
        <CardAction className="font-mono text-xl leading-none tabular-nums">
          {formatMinutes(total)}
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Progress
          value={Math.min(total, goalMinutes)}
          max={goalMinutes}
          aria-label="Прогрес до тижневої цілі"
          getAriaValueText={() => `${formatMinutes(total)} з ${goalHours} год`}
          className="**:data-[slot=progress-indicator]:bg-foreground motion-reduce:**:data-[slot=progress-indicator]:transition-none"
        />
        <div className="flex items-baseline justify-between gap-4 text-muted-foreground">
          <span>Ціль {goalHours} год</span>
          <span className="font-mono text-xs text-foreground tabular-nums">
            {percent}%
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
