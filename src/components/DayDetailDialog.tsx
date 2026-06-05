import { useState, type FormEvent } from 'react'
import type { CalendarDay } from '../types/calendar'
import type { Note, NoteDraft, NoteType } from '../types/note'
import { getCountdownText } from '../utils/dateDiff'

interface DayDetailDialogProps {
  day: CalendarDay
  notes: Note[]
  onAddNote: (noteDraft: NoteDraft) => void
  onDeleteNote: (noteId: string) => void
  onUpdateNote: (note: Note) => void
  onClose: () => void
}

const weekDays = [
  '\u661f\u671f\u65e5',
  '\u661f\u671f\u4e00',
  '\u661f\u671f\u4e8c',
  '\u661f\u671f\u4e09',
  '\u661f\u671f\u56db',
  '\u661f\u671f\u4e94',
  '\u661f\u671f\u516d',
]

const noteTypeLabels: Record<NoteType, string> = {
  birthday: '\u751f\u65e5',
  memo: '\u5907\u5fd8',
  anniversary: '\u7eaa\u5ff5\u65e5',
  other: '\u5176\u4ed6',
}

function DayDetailDialog({
  day,
  notes,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onClose,
}: DayDetailDialogProps) {
  const [type, setType] = useState<NoteType>('memo')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [repeatYearly, setRepeatYearly] = useState(false)
  const [error, setError] = useState('')
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const year = day.date.getFullYear()
  const month = day.date.getMonth() + 1
  const date = day.date.getDate()
  const weekDay = weekDays[day.date.getDay()]
  const editingNote = editingNoteId
    ? notes.find((note) => note.id === editingNoteId)
    : undefined

  function resetForm() {
    setType('memo')
    setTitle('')
    setContent('')
    setRepeatYearly(false)
    setEditingNoteId(null)
    setError('')
  }

  function startEditing(note: Note) {
    setType(note.type)
    setTitle(note.title)
    setContent(note.content)
    setRepeatYearly(note.repeatYearly)
    setEditingNoteId(note.id)
    setError('')
  }

  function deleteNote(noteId: string) {
    onDeleteNote(noteId)

    if (editingNoteId === noteId) {
      resetForm()
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setError('\u8bf7\u8f93\u5165\u6807\u9898')
      return
    }

    const noteDraft = {
      type,
      title: trimmedTitle,
      content: content.trim(),
      repeatYearly,
    }

    if (editingNote) {
      onUpdateNote({
        ...editingNote,
        ...noteDraft,
      })
      resetForm()
      return
    }

    onAddNote(noteDraft)
    resetForm()
  }

  return (
    <div className="day-detail-backdrop" role="presentation">
      <section
        className="day-detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="day-detail-title"
      >
        <h2 id="day-detail-title">
          {year}
          {'\u5e74'}
          {month}
          {'\u6708'}
          {date}
          {'\u65e5'}
        </h2>
        <dl className="day-detail-list">
          <div>
            <dt>{'\u516c\u5386\u65e5\u671f'}</dt>
            <dd>
              {year}
              {'\u5e74'}
              {month}
              {'\u6708'}
              {date}
              {'\u65e5'}
            </dd>
          </div>
          <div>
            <dt>{'\u661f\u671f'}</dt>
            <dd>{weekDay}</dd>
          </div>
          <div>
            <dt>{'\u519c\u5386'}</dt>
            <dd>{day.lunarText}</dd>
          </div>
          {day.festivalText && (
            <div>
              <dt>{'\u4f20\u7edf\u8282\u65e5'}</dt>
              <dd>{day.festivalText}</dd>
            </div>
          )}
          {day.solarTermText && (
            <div>
              <dt>{'\u8282\u6c14'}</dt>
              <dd>{day.solarTermText}</dd>
            </div>
          )}
          {day.solarFestivalText && (
            <div>
              <dt>{'\u516c\u5386\u8282\u65e5'}</dt>
              <dd>{day.solarFestivalText}</dd>
            </div>
          )}
        </dl>
        <section className="notes-section">
          <h3>{'\u65e5\u671f\u7b14\u8bb0'}</h3>
          {notes.length > 0 ? (
            <ul className="notes-list">
              {notes.map((note) => (
                <li className="note-item" key={note.id}>
                  <div className="note-item-header">
                    <span className="note-type">{noteTypeLabels[note.type]}</span>
                    <span className="note-countdown">
                      {getCountdownText(day.dateKey)}
                    </span>
                    <strong>{note.title}</strong>
                  </div>
                  {note.content && <p>{note.content}</p>}
                  <div className="note-meta">
                    {note.repeatYearly && note.dateKey !== day.dateKey
                      ? `${'\u6bcf\u5e74\u91cd\u590d\uff0c\u6765\u81ea '}${note.dateKey}`
                      : note.repeatYearly
                        ? '\u6bcf\u5e74\u91cd\u590d'
                        : '\u4e0d\u91cd\u590d'}
                  </div>
                  <div className="note-item-actions">
                    <button type="button" onClick={() => startEditing(note)}>
                      {'\u7f16\u8f91'}
                    </button>
                    <button type="button" onClick={() => deleteNote(note.id)}>
                      {'\u5220\u9664'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="notes-empty">{'\u6682\u65e0\u7b14\u8bb0'}</p>
          )}
          <form className="note-form" onSubmit={handleSubmit}>
            <label>
              <span>{'\u7c7b\u578b'}</span>
              <select
                value={type}
                onChange={(event) => {
                  setType(event.target.value as NoteType)
                  setError('')
                }}
              >
                <option value="birthday">{noteTypeLabels.birthday}</option>
                <option value="memo">{noteTypeLabels.memo}</option>
                <option value="anniversary">
                  {noteTypeLabels.anniversary}
                </option>
                <option value="other">{noteTypeLabels.other}</option>
              </select>
            </label>
            <label>
              <span>{'\u6807\u9898'}</span>
              <input
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value)
                  setError('')
                }}
              />
            </label>
            <label>
              <span>{'\u5185\u5bb9'}</span>
              <textarea
                rows={3}
                value={content}
                onChange={(event) => setContent(event.target.value)}
              />
            </label>
            <label className="note-repeat">
              <input
                type="checkbox"
                checked={repeatYearly}
                onChange={(event) => setRepeatYearly(event.target.checked)}
              />
              <span>{'\u6bcf\u5e74\u91cd\u590d'}</span>
            </label>
            {error && <p className="note-form-error">{error}</p>}
            <div className="note-form-actions">
              <button type="submit" className="note-save">
                {editingNote
                  ? '\u4fdd\u5b58\u4fee\u6539'
                  : '\u4fdd\u5b58\u7b14\u8bb0'}
              </button>
              {editingNote && (
                <button
                  type="button"
                  className="note-cancel-edit"
                  onClick={resetForm}
                >
                  {'\u53d6\u6d88\u7f16\u8f91'}
                </button>
              )}
            </div>
          </form>
        </section>
        <button type="button" className="day-detail-close" onClick={onClose}>
          {'\u5173\u95ed'}
        </button>
      </section>
    </div>
  )
}

export default DayDetailDialog
