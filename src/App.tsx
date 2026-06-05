import { useMemo, useState } from 'react'
import BackupPanel from './components/BackupPanel'
import CalendarHeader from './components/CalendarHeader'
import DayDetailDialog from './components/DayDetailDialog'
import MonthGrid from './components/MonthGrid'
import MonthNotesList from './components/MonthNotesList'
import TodayReminderDialog from './components/TodayReminderDialog'
import WeekHeader from './components/WeekHeader'
import type { BackupImportMode } from './types/backup'
import type { CalendarDay } from './types/calendar'
import type { Note, NoteDraft } from './types/note'
import type { SearchResult } from './types/search'
import { downloadBackup, importBackupFile, mergeNotes } from './utils/backup'
import { formatDateKey, generateMonthDays } from './utils/calendar'
import { getMonthNoteItems, getNotesForDate } from './utils/notes'
import {
  deleteNote as deleteStoredNote,
  getAllNotes,
  replaceNotes,
  saveNote,
  updateNote,
} from './utils/notesStorage'
import { searchCalendarAndNotes } from './utils/search'
import './App.css'

function getCurrentMonth() {
  const today = new Date()

  return new Date(today.getFullYear(), today.getMonth(), 1)
}

function createNoteId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function hasTodayNotesOnLoad() {
  const todayDateKey = formatDateKey(new Date())

  return getNotesForDate(getAllNotes(), todayDateKey).length > 0
}

function App() {
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth)
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null)
  const [notes, setNotes] = useState<Note[]>(getAllNotes)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [backupImportMode, setBackupImportMode] =
    useState<BackupImportMode>('merge')
  const [backupMessage, setBackupMessage] = useState('')
  const [todayDateKey] = useState(() => formatDateKey(new Date()))
  const [isTodayReminderOpen, setIsTodayReminderOpen] =
    useState(hasTodayNotesOnLoad)

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const days = useMemo(() => generateMonthDays(year, month), [year, month])
  const searchResults = useMemo(
    () => searchCalendarAndNotes(searchKeyword, year, notes),
    [notes, searchKeyword, year],
  )
  const monthNoteItems = useMemo(
    () => getMonthNoteItems(notes, year, month),
    [notes, year, month],
  )
  const selectedDayNotes = useMemo(
    () =>
      selectedDay
        ? getNotesForDate(notes, selectedDay.dateKey)
        : [],
    [notes, selectedDay],
  )
  const todayReminderNotes = useMemo(
    () => getNotesForDate(notes, todayDateKey),
    [notes, todayDateKey],
  )

  function showPreviousMonth() {
    setCurrentMonth(
      (value) => new Date(value.getFullYear(), value.getMonth() - 1, 1),
    )
  }

  function showNextMonth() {
    setCurrentMonth(
      (value) => new Date(value.getFullYear(), value.getMonth() + 1, 1),
    )
  }

  function showToday() {
    setCurrentMonth(getCurrentMonth())
  }

  function jumpToMonth(year: number, month: number) {
    setCurrentMonth(new Date(year, month - 1, 1))
  }

  function jumpToDate(dateKey: string) {
    const [targetYear, targetMonth] = dateKey.split('-').map(Number)
    const targetMonthDays = generateMonthDays(targetYear, targetMonth - 1)
    const targetDay = targetMonthDays.find((day) => day.dateKey === dateKey)

    if (!targetDay) {
      return
    }

    setCurrentMonth(new Date(targetYear, targetMonth - 1, 1))
    setSelectedDay(targetDay)
  }

  function openSearchResult(result: SearchResult) {
    jumpToDate(result.dateKey)
    setSearchKeyword('')
  }

  function openTodayDetails() {
    setIsTodayReminderOpen(false)
    jumpToDate(todayDateKey)
  }

  function refreshNotes() {
    setNotes(getAllNotes())
  }

  function addNote(noteDraft: NoteDraft) {
    if (!selectedDay) {
      return
    }

    saveNote({
      ...noteDraft,
      id: createNoteId(),
      dateKey: selectedDay.dateKey,
      createdAt: new Date().toISOString(),
    })
    refreshNotes()
  }

  function removeNote(noteId: string) {
    deleteStoredNote(noteId)
    refreshNotes()
  }

  function handleUpdateNote(updatedNote: Note) {
    updateNote(updatedNote)
    refreshNotes()
  }

  function handleExportBackup() {
    downloadBackup(notes)
    setBackupMessage('\u5907\u4efd\u6587\u4ef6\u5df2\u5f00\u59cb\u4e0b\u8f7d')
  }

  async function handleImportBackup(file: File) {
    try {
      const backup = await importBackupFile(file)
      const importedNotes = backup.data.notes
      const nextNotes =
        backupImportMode === 'replace'
          ? importedNotes
          : mergeNotes(notes, importedNotes)

      replaceNotes(nextNotes)
      setNotes(nextNotes)
      setBackupMessage(
        `${'\u5bfc\u5165\u6210\u529f\uff0c\u5907\u4efd\u4e2d\u5305\u542b '}${importedNotes.length}${'\u6761\u7b14\u8bb0'}`,
      )
    } catch (error) {
      setBackupMessage(
        error instanceof Error
          ? error.message
          : '\u5bfc\u5165\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u5907\u4efd\u6587\u4ef6',
      )
    }
  }

  return (
    <main className="app">
      <h1>{'\u4e2d\u56fd\u4f20\u7edf\u65e5\u5386\u5907\u5fd8\u5f55'}</h1>
      <section className="search-panel">
        <input
          aria-label="Search"
          placeholder={'\u641c\u7d22\u8282\u65e5\u3001\u8282\u6c14\u3001\u7b14\u8bb0...'}
          value={searchKeyword}
          onChange={(event) => setSearchKeyword(event.target.value)}
        />
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((result) => (
              <button
                type="button"
                className="search-result"
                key={result.id}
                onClick={() => openSearchResult(result)}
              >
                <span>{result.dateKey}</span>
                <strong>{result.label}</strong>
                {result.sourceText && <em>{result.sourceText}</em>}
              </button>
            ))}
          </div>
        )}
      </section>
      <section className="calendar-shell" aria-label="Calendar month view">
        <CalendarHeader
          currentMonth={currentMonth}
          onPreviousMonth={showPreviousMonth}
          onToday={showToday}
          onNextMonth={showNextMonth}
          onJumpToMonth={jumpToMonth}
        />
        <WeekHeader />
        <MonthGrid
          days={days}
          notes={notes}
          onSelectDay={setSelectedDay}
        />
      </section>
      <MonthNotesList items={monthNoteItems} onSelectDate={jumpToDate} />
      <BackupPanel
        importMode={backupImportMode}
        message={backupMessage}
        onImportModeChange={setBackupImportMode}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />
      {isTodayReminderOpen && todayReminderNotes.length > 0 && (
        <TodayReminderDialog
          dateKey={todayDateKey}
          notes={todayReminderNotes}
          onClose={() => setIsTodayReminderOpen(false)}
          onViewToday={openTodayDetails}
        />
      )}
      {selectedDay && (
        <DayDetailDialog
          day={selectedDay}
          notes={selectedDayNotes}
          onAddNote={addNote}
          onDeleteNote={removeNote}
          onUpdateNote={handleUpdateNote}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </main>
  )
}

export default App
