import type { Note } from './note'

export interface BackupData {
  notes: Note[]
}

export interface BackupFile {
  app: 'chinese-calendar-notes'
  version: 1
  exportedAt: string
  data: BackupData
}

export type BackupImportMode = 'replace' | 'merge'

export type BackupImportResult =
  | {
      ok: true
      backup: BackupFile
    }
  | {
      ok: false
      error: string
    }
