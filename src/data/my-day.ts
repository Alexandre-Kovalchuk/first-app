import { addDays, toDateKey } from "@/lib/day"
import type { Task, WeekDay } from "@/types/task"

// Демо-дані. Дати рахуються від сьогодні, щоб екран завжди мав сенс.
const dueIn = (days: number): string => toDateKey(addDays(new Date(), days))

export const tasks: Task[] = [
  {
    id: "contract",
    title: "Надіслати договір на підпис",
    project: "Пекарня «Жито»",
    estimateMinutes: 15,
    status: "done",
    dueDate: dueIn(0),
  },
  {
    id: "checkout",
    title: "Здати макет сторінки оплати",
    project: "Кав’ярня «Зерно»",
    estimateMinutes: 120,
    status: "in-progress",
    dueDate: dueIn(0),
  },
  {
    id: "homepage-copy",
    title: "Оновити тексти на головній",
    project: "Кав’ярня «Зерно»",
    estimateMinutes: 75,
    status: "done",
    dueDate: dueIn(0),
  },
  {
    id: "invoice",
    title: "Виправити суму в рахунку",
    project: "Студія «Паралель»",
    estimateMinutes: 30,
    status: "todo",
    dueDate: dueIn(-2),
  },
  {
    id: "references",
    title: "Зібрати референси для блогу",
    project: "Особистий сайт",
    estimateMinutes: 60,
    status: "todo",
    dueDate: dueIn(3),
  },
  {
    id: "logo-feedback",
    title: "Відповісти на правки до логотипа",
    project: "Пекарня «Жито»",
    estimateMinutes: 45,
    status: "todo",
    dueDate: dueIn(0),
  },
  {
    id: "form-check",
    title: "Перевірити форму заявки на телефоні",
    project: "Студія «Паралель»",
    estimateMinutes: 30,
    status: "done",
    dueDate: dueIn(0),
  },
]

export const weekGoalMinutes = 30 * 60

export const week: WeekDay[] = [
  { label: "Пн", name: "Понеділок", trackedMinutes: 390 },
  { label: "Вт", name: "Вівторок", trackedMinutes: 435 },
  { label: "Ср", name: "Середа", trackedMinutes: 130 },
  { label: "Чт", name: "Четвер", trackedMinutes: 345 },
  { label: "Пт", name: "П’ятниця", trackedMinutes: 270 },
  { label: "Сб", name: "Субота", trackedMinutes: 90 },
  { label: "Нд", name: "Неділя", trackedMinutes: 45 },
]
