export interface CalendarDay {
  date: Date
  dayNumber: number
  isCurrentMonth: boolean
  isToday: boolean
  dateKey: string
  lunarText: string
  festivalText?: string
  solarTermText?: string
  solarFestivalText?: string
  displayLunarText: string
}
