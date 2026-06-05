import { Solar } from 'lunar-javascript'
import { getSolarFestival } from './solarFestivals'

export interface LunarInfo {
  lunarText: string
  festivalText?: string
  solarTermText?: string
  solarFestivalText?: string
  displayLunarText: string
}

function firstText(values: string[]): string | undefined {
  return values.find((value) => value.trim() !== '')
}

export function getLunarInfo(date: Date): LunarInfo {
  const solar = Solar.fromYmd(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  )
  const lunar = solar.getLunar()

  const lunarText = lunar.getDayInChinese()
  const festivalText = firstText(lunar.getFestivals())
  const solarTermText = lunar.getJieQi() || undefined
  const solarFestivalText = getSolarFestival(date)

  return {
    lunarText,
    festivalText,
    solarTermText,
    solarFestivalText,
    displayLunarText:
      festivalText ?? solarTermText ?? solarFestivalText ?? lunarText,
  }
}
