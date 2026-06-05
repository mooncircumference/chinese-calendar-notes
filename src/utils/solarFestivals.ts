const solarFestivals: Record<string, string> = {
  '01-01': '\u5143\u65e6',
  '05-01': '\u52b3\u52a8\u8282',
  '05-04': '\u9752\u5e74\u8282',
  '06-01': '\u513f\u7ae5\u8282',
  '07-01': '\u5efa\u515a\u8282',
  '08-01': '\u5efa\u519b\u8282',
  '09-10': '\u6559\u5e08\u8282',
  '10-01': '\u56fd\u5e86\u8282',
  '12-25': '\u5723\u8bde\u8282',
}

export function getSolarFestival(date: Date): string | undefined {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return solarFestivals[`${month}-${day}`]
}
