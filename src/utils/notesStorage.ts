import type { Note } from '../types/note'

const notesStorageKey = 'calendar-notes'

function canUseStorage() {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage)
  } catch {
    return false
  }
}

function isNote(value: unknown): value is Note {
  if (!value || typeof value !== 'object') {
    return false
  }

  const note = value as Record<string, unknown>

  return (
    typeof note.id === 'string' &&
    typeof note.dateKey === 'string' &&
    ['birthday', 'memo', 'anniversary', 'other'].includes(
      String(note.type),
    ) &&
    typeof note.title === 'string' &&
    typeof note.content === 'string' &&
    typeof note.repeatYearly === 'boolean' &&
    typeof note.createdAt === 'string'
  )
}

function writeNotes(notes: Note[]) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(notesStorageKey, JSON.stringify(notes))
}

export function getAllNotes(): Note[] {
  if (!canUseStorage()) {
    return []
  }

  try {
    const rawNotes = window.localStorage.getItem(notesStorageKey)
    const parsedNotes = rawNotes ? JSON.parse(rawNotes) : []

    return Array.isArray(parsedNotes) ? parsedNotes.filter(isNote) : []
  } catch {
    return []
  }
}

export function getNotesByDate(dateKey: string): Note[] {
  return getAllNotes().filter((note) => note.dateKey === dateKey)
}

export function saveNote(note: Note): void {
  const notes = getAllNotes()
  const nextNotes = [
    ...notes.filter((currentNote) => currentNote.id !== note.id),
    note,
  ]

  writeNotes(nextNotes)
}

export function updateNote(updatedNote: Note): void {
  const notes = getAllNotes()
  const noteExists = notes.some((note) => note.id === updatedNote.id)

  if (!noteExists) {
    return
  }

  writeNotes(
    notes.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
  )
}

export function deleteNote(noteId: string): void {
  writeNotes(getAllNotes().filter((note) => note.id !== noteId))
}

export function replaceNotes(notes: Note[]): void {
  writeNotes(notes)
}

export function hasNotesOnDate(dateKey: string): boolean {
  return getNotesByDate(dateKey).length > 0
}
