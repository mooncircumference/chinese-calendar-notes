import type { BackupFile, BackupImportResult } from '../types/backup'
import type { Note } from '../types/note'

const backupAppName = 'chinese-calendar-notes'
const backupVersion = 1

function isNote(value: unknown): value is Note {
  if (!value || typeof value !== 'object') {
    return false
  }

  const note = value as Record<string, unknown>

  return (
    typeof note.id === 'string' &&
    typeof note.dateKey === 'string' &&
    ['birthday', 'memo', 'anniversary', 'other'].includes(String(note.type)) &&
    typeof note.title === 'string' &&
    typeof note.content === 'string' &&
    typeof note.repeatYearly === 'boolean' &&
    typeof note.createdAt === 'string'
  )
}

function getBackupDateKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function createBackup(notes: Note[]): BackupFile {
  return {
    app: backupAppName,
    version: backupVersion,
    exportedAt: new Date().toISOString(),
    data: {
      notes,
    },
  }
}

export function downloadBackup(notes: Note[]): void {
  const backup = createBackup(notes)
  const content = JSON.stringify(backup, null, 2)
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `calendar-notes-backup-${getBackupDateKey(new Date())}.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function validateBackupFile(value: unknown): BackupImportResult {
  if (!value || typeof value !== 'object') {
    return {
      ok: false,
      error: '\u5907\u4efd\u6587\u4ef6\u683c\u5f0f\u4e0d\u6b63\u786e',
    }
  }

  const backup = value as Record<string, unknown>
  const data = backup.data as Record<string, unknown> | undefined

  if (backup.app !== backupAppName || backup.version !== backupVersion) {
    return {
      ok: false,
      error: '\u5907\u4efd\u7248\u672c\u6216\u5e94\u7528\u6807\u8bc6\u4e0d\u5339\u914d',
    }
  }

  if (typeof backup.exportedAt !== 'string') {
    return {
      ok: false,
      error: '\u5907\u4efd\u6587\u4ef6\u7f3a\u5c11\u5bfc\u51fa\u65f6\u95f4',
    }
  }

  if (!data || !Array.isArray(data.notes)) {
    return {
      ok: false,
      error: '\u5907\u4efd\u6587\u4ef6\u7f3a\u5c11\u7b14\u8bb0\u6570\u636e',
    }
  }

  if (!data.notes.every(isNote)) {
    return {
      ok: false,
      error: '\u5907\u4efd\u4e2d\u7684\u7b14\u8bb0\u6570\u636e\u4e0d\u5b8c\u6574',
    }
  }

  return {
    ok: true,
    backup: {
      app: backupAppName,
      version: backupVersion,
      exportedAt: backup.exportedAt,
      data: {
        notes: data.notes,
      },
    },
  }
}

export function mergeNotes(
  existingNotes: Note[],
  importedNotes: Note[],
): Note[] {
  const notesById = new Map<string, Note>()

  for (const note of existingNotes) {
    notesById.set(note.id, note)
  }

  for (const note of importedNotes) {
    notesById.set(note.id, note)
  }

  return Array.from(notesById.values())
}

export async function importBackupFile(file: File): Promise<BackupFile> {
  const content = await file.text()
  let parsedContent: unknown

  try {
    parsedContent = JSON.parse(content)
  } catch {
    throw new Error('\u8bf7\u9009\u62e9\u6709\u6548\u7684 JSON \u5907\u4efd\u6587\u4ef6')
  }

  const result = validateBackupFile(parsedContent)

  if (!result.ok) {
    throw new Error(result.error)
  }

  return result.backup
}
