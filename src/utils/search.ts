import type { Note, NoteType } from '../types/note'
import type { SearchResult } from '../types/search'
import { formatDateKey } from './calendar'
import { getLunarInfo } from './lunar'

const maxSearchResults = 20

const noteTypeLabels: Record<NoteType, string> = {
  birthday: '\u751f\u65e5',
  memo: '\u5907\u5fd8',
  anniversary: '\u7eaa\u5ff5\u65e5',
  other: '\u5176\u4ed6',
}

function includesKeyword(value: string | undefined, keyword: string): boolean {
  return Boolean(value?.toLowerCase().includes(keyword))
}

function pushResult(
  results: SearchResult[],
  result: SearchResult,
): boolean {
  if (results.length >= maxSearchResults) {
    return false
  }

  results.push(result)
  return results.length < maxSearchResults
}

function getDateKeyInYear(dateKey: string, year: number): string {
  return `${year}${dateKey.slice(4)}`
}

function searchCalendarDays(
  results: SearchResult[],
  keyword: string,
  year: number,
) {
  for (let month = 0; month < 12; month += 1) {
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day)
      const dateKey = formatDateKey(date)
      const lunarInfo = getLunarInfo(date)
      const candidates = [
        {
          id: `festival-${dateKey}`,
          label: `${'\u8282\u65e5\uff1a'}${lunarInfo.festivalText}`,
          value: lunarInfo.festivalText,
        },
        {
          id: `solar-term-${dateKey}`,
          label: `${'\u8282\u6c14\uff1a'}${lunarInfo.solarTermText}`,
          value: lunarInfo.solarTermText,
        },
        {
          id: `solar-festival-${dateKey}`,
          label: `${'\u516c\u5386\u8282\u65e5\uff1a'}${lunarInfo.solarFestivalText}`,
          value: lunarInfo.solarFestivalText,
        },
        {
          id: `display-lunar-${dateKey}`,
          label: `${'\u519c\u5386\uff1a'}${lunarInfo.displayLunarText}`,
          value: lunarInfo.displayLunarText,
        },
        {
          id: `lunar-${dateKey}`,
          label: `${'\u519c\u5386\uff1a'}${lunarInfo.lunarText}`,
          value: lunarInfo.lunarText,
        },
      ]

      for (const candidate of candidates) {
        if (!includesKeyword(candidate.value, keyword)) {
          continue
        }

        if (
          !pushResult(results, {
            id: candidate.id,
            dateKey,
            label: candidate.label,
          })
        ) {
          return
        }
      }
    }
  }
}

function searchNotes(results: SearchResult[], keyword: string, notes: Note[], year: number) {
  for (const note of notes) {
    const matchesNote =
      includesKeyword(note.title, keyword) ||
      includesKeyword(note.content, keyword) ||
      includesKeyword(noteTypeLabels[note.type], keyword)

    if (!matchesNote) {
      continue
    }

    const dateKey = note.repeatYearly
      ? getDateKeyInYear(note.dateKey, year)
      : note.dateKey
    const sourceText =
      note.repeatYearly && dateKey !== note.dateKey
        ? `${'\u6bcf\u5e74\u91cd\u590d\uff0c\u6765\u81ea '}${note.dateKey}`
        : undefined

    if (
      !pushResult(results, {
        id: `note-${note.id}-${dateKey}`,
        dateKey,
        label: `${'\u7b14\u8bb0\uff1a'}${note.title || noteTypeLabels[note.type]}`,
        sourceText,
      })
    ) {
      return
    }
  }
}

export function searchCalendarAndNotes(
  keyword: string,
  year: number,
  notes: Note[],
): SearchResult[] {
  const trimmedKeyword = keyword.trim().toLowerCase()

  if (!trimmedKeyword) {
    return []
  }

  const results: SearchResult[] = []

  searchCalendarDays(results, trimmedKeyword, year)

  if (results.length < maxSearchResults) {
    searchNotes(results, trimmedKeyword, notes, year)
  }

  return results
}
