import type { CalendarDay } from '../types/calendar'
import type { Note } from '../types/note'
import { hasNotesForDate } from '../utils/notes'
import DayCell from './DayCell'

interface MonthGridProps {
  days: CalendarDay[]
  notes: Note[]
  onSelectDay: (day: CalendarDay) => void
}

function MonthGrid({ days, notes, onSelectDay }: MonthGridProps) {
  return (
    <div className="month-grid">
      {days.map((day) => (
        <DayCell
          day={day}
          hasNote={hasNotesForDate(notes, day.dateKey)}
          key={day.dateKey}
          onSelect={onSelectDay}
        />
      ))}
    </div>
  )
}

export default MonthGrid
