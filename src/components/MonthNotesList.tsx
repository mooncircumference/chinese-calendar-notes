import type { MonthNoteItem } from '../utils/notes'

interface MonthNotesListProps {
  items: MonthNoteItem[]
  onSelectDate: (dateKey: string) => void
}

function formatMonthDay(dateKey: string): string {
  const [, month, day] = dateKey.split('-').map(Number)

  return `${month}${'\u6708'}${day}${'\u65e5'}`
}

function MonthNotesList({ items, onSelectDate }: MonthNotesListProps) {
  return (
    <section className="month-notes">
      <h2>{'\u672c\u6708\u7b14\u8bb0\u6e05\u5355'}</h2>
      {items.length > 0 ? (
        <div className="month-notes-list">
          {items.map((item) => (
            <button
              type="button"
              className="month-note-item"
              key={`${item.note.id}-${item.dateKey}`}
              onClick={() => onSelectDate(item.dateKey)}
            >
              <span>
                {formatMonthDay(item.dateKey)}
                {' - '}
                {item.note.title}
              </span>
              {item.isRepeatedFromOtherYear && (
                <em>{'\u91cd\u590d'}</em>
              )}
            </button>
          ))}
        </div>
      ) : (
        <p>{'\u672c\u6708\u6682\u65e0\u7b14\u8bb0'}</p>
      )}
    </section>
  )
}

export default MonthNotesList
