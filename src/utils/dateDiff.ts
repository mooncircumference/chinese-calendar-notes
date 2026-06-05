const millisecondsPerDay = 24 * 60 * 60 * 1000

function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number)

  return new Date(year, month - 1, day)
}

function toLocalDateOnly(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function getCountdownText(
  targetDateKey: string,
  today = new Date(),
): string {
  const targetDate = parseDateKey(targetDateKey)
  const todayDate = toLocalDateOnly(today)
  const diffDays = Math.round(
    (targetDate.getTime() - todayDate.getTime()) / millisecondsPerDay,
  )

  if (diffDays === 0) {
    return '\u4eca\u5929'
  }

  if (diffDays > 0) {
    return `${'\u8fd8\u5269 '}${diffDays}${' \u5929'}`
  }

  return `${'\u5df2\u8fc7 '}${Math.abs(diffDays)}${' \u5929'}`
}
