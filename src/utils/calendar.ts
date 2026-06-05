import type { CalendarDay } from '../types/calendar'
import { getLunarInfo } from './lunar'

export function formatDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function isSameDate(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function generateMonthDays(year: number, month: number): CalendarDay[] {
  const firstDayOfMonth = new Date(year, month, 1)
  const daysBeforeMonth = (firstDayOfMonth.getDay() + 6) % 7
  const gridStartDate = new Date(year, month, 1 - daysBeforeMonth)
  const today = new Date()

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      gridStartDate.getFullYear(),
      gridStartDate.getMonth(),
      gridStartDate.getDate() + index,
    )
    const lunarInfo = getLunarInfo(date)

    return {
      date,
      dayNumber: date.getDate(),
      isCurrentMonth:
        date.getFullYear() === year && date.getMonth() === month,
      isToday: isSameDate(date, today),
      dateKey: formatDateKey(date),
      ...lunarInfo,
    }
  })
}
