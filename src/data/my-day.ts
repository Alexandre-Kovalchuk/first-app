import { addDays, toDateKey } from "@/lib/day"
import type { Task, WeekDay } from "@/types/task"

// Демо-дані. Дати рахуються від сьогодні, щоб екран завжди мав сенс.
const dueIn = (days: number): string => toDateKey(addDays(new Date(), days))

export const tasks: Task[] = [
  {
    id: "logo-fixes",
    title: "Надіслати правки логотипа",
    project: "Пекарня «Колос»",
    estimateMinutes: 45,
    status: "todo",
    dueDate: dueIn(-1),
  },
  {
    id: "checkout",
    title: "Здати макет сторінки оплати",
    project: "Кав’ярня «Зерно»",
    estimateMinutes: 120,
    status: "todo",
    dueDate: dueIn(0),
  },
  {
    id: "landing-brief",
    title: "Відповісти на бриф лендингу",
    project: "Студія йоги «Подих»",
    estimateMinutes: 20,
    status: "done",
    dueDate: dueIn(0),
  },
  {
    id: "invoice",
    title: "Виставити рахунок за грудень",
    project: "Кав’ярня «Зерно»",
    estimateMinutes: 15,
    status: "done",
    dueDate: dueIn(0),
  },
  {
    id: "landing-outline",
    title: "Накидати структуру лендингу",
    project: "Студія йоги «Подих»",
    estimateMinutes: 90,
    status: "paused",
    dueDate: dueIn(2),
  },
  {
    id: "menu-fonts",
    title: "Підібрати шрифти для меню",
    project: "Кав’ярня «Зерно»",
    estimateMinutes: 30,
    status: "done",
    dueDate: dueIn(0),
  },
  {
    id: "portfolio-case",
    title: "Оновити кейс у портфоліо",
    project: "Особисте",
    estimateMinutes: 60,
    status: "todo",
    dueDate: dueIn(5),
  },
]

export const weekGoalMinutes = 30 * 60

export const week: WeekDay[] = [
  { label: "Пн", name: "Понеділок", trackedMinutes: 380 },
  { label: "Вт", name: "Вівторок", trackedMinutes: 430 },
  { label: "Ср", name: "Середа", trackedMinutes: 65 },
  { label: "Чт", name: "Четвер", trackedMinutes: 345 },
  { label: "Пт", name: "П’ятниця", trackedMinutes: 270 },
  { label: "Сб", name: "Субота", trackedMinutes: 90 },
  { label: "Нд", name: "Неділя", trackedMinutes: 45 },
]
