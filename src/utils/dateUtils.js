import { format, eachDayOfInterval, differenceInDays, parseISO, isValid } from 'date-fns'
import { ko } from 'date-fns/locale'

export function formatDate(dateStr) {
  if (!dateStr) return ''
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr
    return format(date, 'yyyy.MM.dd', { locale: ko })
  } catch {
    return dateStr
  }
}

export function formatKoreanDate(dateStr) {
  if (!dateStr) return ''
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr
    return format(date, 'M월 d일 (EEE)', { locale: ko })
  } catch {
    return dateStr
  }
}

export function getDaysBetween(startDate, endDate) {
  if (!startDate || !endDate) return 0
  try {
    return differenceInDays(parseISO(endDate), parseISO(startDate)) + 1
  } catch {
    return 0
  }
}

export function generateDateRange(startDate, endDate) {
  if (!startDate || !endDate) return []
  try {
    return eachDayOfInterval({
      start: parseISO(startDate),
      end: parseISO(endDate),
    }).map(d => format(d, 'yyyy-MM-dd'))
  } catch {
    return []
  }
}

export function toDateString(date) {
  return format(date, 'yyyy-MM-dd')
}

export function isValidDateRange(startDate, endDate) {
  if (!startDate || !endDate) return false
  try {
    const start = parseISO(startDate)
    const end = parseISO(endDate)
    return isValid(start) && isValid(end) && end >= start
  } catch {
    return false
  }
}
