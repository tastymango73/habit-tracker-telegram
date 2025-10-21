import { isToday } from './is-today'
import { pluralizeDay } from './pluralize-day'

export const daysAgo = (date: Date): string => {
  const now = new Date()
  const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

  if (isToday(date)) return 'сегодня'
  if (diff === 1) return 'вчера'
  return `${diff} ${pluralizeDay(diff)} назад`
}
