const weekDays = [
  '\u4e00',
  '\u4e8c',
  '\u4e09',
  '\u56db',
  '\u4e94',
  '\u516d',
  '\u65e5',
]

function WeekHeader() {
  return (
    <div className="week-header" aria-hidden="true">
      {weekDays.map((day) => (
        <div className="week-day" key={day}>
          {day}
        </div>
      ))}
    </div>
  )
}

export default WeekHeader
