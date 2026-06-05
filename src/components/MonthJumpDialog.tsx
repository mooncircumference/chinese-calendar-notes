import { useState } from 'react'

interface MonthJumpDialogProps {
  initialYear: number
  initialMonth: number
  onCancel: () => void
  onJump: (year: number, month: number) => void
}

function MonthJumpDialog({
  initialYear,
  initialMonth,
  onCancel,
  onJump,
}: MonthJumpDialogProps) {
  const [yearValue, setYearValue] = useState(String(initialYear))
  const [monthValue, setMonthValue] = useState(String(initialMonth))
  const [error, setError] = useState('')

  function handleJump() {
    const trimmedYear = yearValue.trim()
    const trimmedMonth = monthValue.trim()
    const year = Number(trimmedYear)
    const month = Number(trimmedMonth)

    if (
      trimmedYear === '' ||
      trimmedMonth === '' ||
      !Number.isInteger(year) ||
      !Number.isInteger(month)
    ) {
      setError(
        '\u8bf7\u8f93\u5165\u6709\u6548\u7684\u5e74\u4efd\u548c\u6708\u4efd',
      )
      return
    }

    if (year < 1900 || year > 2100) {
      setError('\u5e74\u4efd\u9700\u5728 1900 \u5230 2100 \u4e4b\u95f4')
      return
    }

    if (month < 1 || month > 12) {
      setError('\u6708\u4efd\u9700\u5728 1 \u5230 12 \u4e4b\u95f4')
      return
    }

    onJump(year, month)
  }

  return (
    <div className="month-jump-panel" role="dialog" aria-modal="false">
      <label className="month-jump-field">
        <span>{'\u5e74\u4efd'}</span>
        <input
          inputMode="numeric"
          maxLength={4}
          value={yearValue}
          onChange={(event) => {
            setYearValue(event.target.value)
            setError('')
          }}
        />
      </label>
      <label className="month-jump-field">
        <span>{'\u6708\u4efd'}</span>
        <input
          inputMode="numeric"
          maxLength={2}
          value={monthValue}
          onChange={(event) => {
            setMonthValue(event.target.value)
            setError('')
          }}
        />
      </label>
      {error && <p className="month-jump-error">{error}</p>}
      <div className="month-jump-actions">
        <button type="button" onClick={onCancel}>
          {'\u53d6\u6d88'}
        </button>
        <button type="button" onClick={handleJump}>
          {'\u8df3\u8f6c'}
        </button>
      </div>
    </div>
  )
}

export default MonthJumpDialog
