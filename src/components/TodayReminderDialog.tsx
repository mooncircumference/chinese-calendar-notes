import type { Note } from '../types/note'

interface TodayReminderDialogProps {
  dateKey: string
  notes: Note[]
  onClose: () => void
  onViewToday: () => void
}

function formatMonthDay(dateKey: string): string {
  const [, month, day] = dateKey.split('-').map(Number)

  return `${month}${'\u6708'}${day}${'\u65e5'}`
}

function TodayReminderDialog({
  dateKey,
  notes,
  onClose,
  onViewToday,
}: TodayReminderDialogProps) {
  return (
    <div className="today-reminder-backdrop" role="presentation">
      <section
        className="today-reminder-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="today-reminder-title"
      >
        <h2 id="today-reminder-title">{'\u4eca\u65e5\u63d0\u9192'}</h2>
        <p className="today-reminder-summary">
          {'\u4eca\u5929\u6709 '}
          {notes.length}
          {' \u6761\u7b14\u8bb0'}
        </p>
        <ul className="today-reminder-list">
          {notes.map((note) => (
            <li className="today-reminder-item" key={note.id}>
              <span>
                {formatMonthDay(dateKey)}
                {' - '}
                {note.title}
              </span>
              {note.repeatYearly && note.dateKey !== dateKey && (
                <em>{'\u91cd\u590d'}</em>
              )}
            </li>
          ))}
        </ul>
        <div className="today-reminder-actions">
          <button type="button" onClick={onClose}>
            {'\u77e5\u9053\u4e86'}
          </button>
          <button type="button" onClick={onViewToday}>
            {'\u67e5\u770b\u4eca\u65e5\u8be6\u60c5'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default TodayReminderDialog
