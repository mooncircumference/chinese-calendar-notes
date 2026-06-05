import { useRef, type ChangeEvent } from 'react'
import type { BackupImportMode } from '../types/backup'

interface BackupPanelProps {
  importMode: BackupImportMode
  message: string
  onImportModeChange: (mode: BackupImportMode) => void
  onExportBackup: () => void
  onImportBackup: (file: File) => void
}

function BackupPanel({
  importMode,
  message,
  onImportModeChange,
  onExportBackup,
  onImportBackup,
}: BackupPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  function chooseFile() {
    fileInputRef.current?.click()
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (file) {
      onImportBackup(file)
    }

    event.target.value = ''
  }

  return (
    <section className="backup-panel">
      <h2>{'\u6570\u636e\u5907\u4efd'}</h2>
      <div className="backup-actions">
        <button type="button" onClick={onExportBackup}>
          {'\u5bfc\u51fa\u5907\u4efd'}
        </button>
        <button type="button" onClick={chooseFile}>
          {'\u5bfc\u5165\u5907\u4efd'}
        </button>
      </div>
      <fieldset className="backup-mode">
        <legend>{'\u5bfc\u5165\u6a21\u5f0f'}</legend>
        <label>
          <input
            type="radio"
            name="backup-import-mode"
            value="merge"
            checked={importMode === 'merge'}
            onChange={() => onImportModeChange('merge')}
          />
          <span>{'\u5408\u5e76'}</span>
        </label>
        <label>
          <input
            type="radio"
            name="backup-import-mode"
            value="replace"
            checked={importMode === 'replace'}
            onChange={() => onImportModeChange('replace')}
          />
          <span>{'\u8986\u76d6'}</span>
        </label>
      </fieldset>
      <input
        ref={fileInputRef}
        className="backup-file-input"
        type="file"
        accept="application/json,.json"
        onChange={handleFileChange}
      />
      {message && <p className="backup-message">{message}</p>}
    </section>
  )
}

export default BackupPanel
