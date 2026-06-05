import type { CalendarDay } from '../types/calendar'

interface DayCellProps {
  day: CalendarDay
  hasNote: boolean
  onSelect: (day: CalendarDay) => void
}

function DayCell({ day, hasNote, onSelect }: DayCellProps) {
  const isSolarFestival =
    !day.festivalText && !day.solarTermText && Boolean(day.solarFestivalText)
  const className = [
    'day-cell',
    day.isCurrentMonth ? 'day-cell-current' : 'day-cell-muted',
    day.isToday ? 'day-cell-today' : '',
    day.festivalText ? 'day-cell-festival' : '',
    day.solarTermText ? 'day-cell-solar-term' : '',
    isSolarFestival ? 'day-cell-solar-festival' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const lunarClassName = [
    'day-lunar',
    day.festivalText ? 'day-lunar-festival' : '',
    !day.festivalText && day.solarTermText ? 'day-lunar-solar-term' : '',
    isSolarFestival ? 'day-lunar-solar-festival' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={className}
      aria-current={day.isToday ? 'date' : undefined}
      title={day.dateKey}
      onClick={() => onSelect(day)}
    >
      <span className="day-cell-top">
        <span className="day-number">{day.dayNumber}</span>
        {hasNote && (
          <span className="day-note-marker" aria-label="Has note">
            {'\u8bb0'}
          </span>
        )}
      </span>
      <span className={lunarClassName}>{day.displayLunarText}</span>
    </button>
  )
}

export default DayCell
