import type { Note } from '../types/note'

export interface MonthNoteItem {
  note: Note
  dateKey: string
  isRepeatedFromOtherYear: boolean
}

function getMonthDay(dateKey: string): string {
  return dateKey.slice(5)
}

function getDateParts(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number)

  return { year, month, day }
}

function formatDateKey(year: number, month: number, day: number): string {
  return [
    String(year).padStart(4, '0'),
    String(month).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join('-')
}

function isValidDate(year: number, month: number, day: number): boolean {
  const date = new Date(year, month - 1, day)

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}

export function getNotesForDate(notes: Note[], dateKey: string): Note[] {
  const targetMonthDay = getMonthDay(dateKey)

  return notes.filter((note) => {
    if (note.dateKey === dateKey) {
      return true
    }

    return note.repeatYearly && getMonthDay(note.dateKey) === targetMonthDay
  })
}

export function hasNotesForDate(notes: Note[], dateKey: string): boolean {
  return getNotesForDate(notes, dateKey).length > 0
}

export function getMonthNoteItems(
  notes: Note[],
  year: number,
  month: number,
): MonthNoteItem[] {
  const targetMonth = month + 1
  const items = notes.flatMap((note): MonthNoteItem[] => {
    const noteDate = getDateParts(note.dateKey)

    if (note.repeatYearly) {
      if (
        noteDate.month !== targetMonth ||
        !isValidDate(year, noteDate.month, noteDate.day)
      ) {
        return []
      }

      const dateKey = formatDateKey(year, noteDate.month, noteDate.day)

      return [
        {
          note,
          dateKey,
          isRepeatedFromOtherYear: dateKey !== note.dateKey,
        },
      ]
    }

    if (noteDate.year === year && noteDate.month === targetMonth) {
      return [
        {
          note,
          dateKey: note.dateKey,
          isRepeatedFromOtherYear: false,
        },
      ]
    }

    return []
  })

  return items.sort((a, b) => {
    if (a.dateKey !== b.dateKey) {
      return a.dateKey.localeCompare(b.dateKey)
    }

    return a.note.createdAt.localeCompare(b.note.createdAt)
  })
}
