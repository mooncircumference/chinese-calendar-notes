import { useState } from 'react'
import MonthJumpDialog from './MonthJumpDialog'

interface CalendarHeaderProps {
  currentMonth: Date
  onPreviousMonth: () => void
  onToday: () => void
  onNextMonth: () => void
  onJumpToMonth: (year: number, month: number) => void
}

function CalendarHeader({
  currentMonth,
  onPreviousMonth,
  onToday,
  onNextMonth,
  onJumpToMonth,
}: CalendarHeaderProps) {
  const [isJumpOpen, setIsJumpOpen] = useState(false)
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth() + 1

  function handleJump(year: number, month: number) {
    onJumpToMonth(year, month)
    setIsJumpOpen(false)
  }

  return (
    <header className="calendar-header">
      <button type="button" onClick={onPreviousMonth}>
        {'\u4e0a\u4e2a\u6708'}
      </button>
      <div className="calendar-title-wrap">
        <button
          type="button"
          className="calendar-title-button"
          aria-expanded={isJumpOpen}
          onClick={() => setIsJumpOpen((value) => !value)}
        >
          <span aria-live="polite">
            {year}
            {'\u5e74'}
            {month}
            {'\u6708'}
          </span>
          <span className="calendar-title-arrow" aria-hidden="true">
            {'\u25be'}
          </span>
        </button>
        {isJumpOpen && (
          <MonthJumpDialog
            initialYear={year}
            initialMonth={month}
            onCancel={() => setIsJumpOpen(false)}
            onJump={handleJump}
          />
        )}
      </div>
      <div className="calendar-actions">
        <button type="button" onClick={onToday}>
          {'\u4eca\u5929'}
        </button>
        <button type="button" onClick={onNextMonth}>
          {'\u4e0b\u4e2a\u6708'}
        </button>
      </div>
    </header>
  )
}

export default CalendarHeader
