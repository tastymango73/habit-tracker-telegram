import { Bot, Context } from 'grammy'

import { prisma } from '@/database'
import { daysAgo, pluralizeDay } from '@/utils'

export const listCommand = (bot: Bot<Context>) => {
  bot.command('list', async ctx => {
    const habits = await prisma.habit.findMany({
      where: { userId: ctx.from!.id.toString() },
    })

    if (habits.length === 0) {
      return ctx.reply('У вас нет привычек')
    }

    await ctx.reply(
      `*Ваши привычки:*\n${habits
        .slice()
        .sort((a, b) => {
          if (b.currentStreak !== a.currentStreak) {
            return b.currentStreak - a.currentStreak
          }
          return a.name.localeCompare(b.name, 'ru')
        })
        .map(habit => {
          const streak = `*${habit.currentStreak}* ${pluralizeDay(habit.currentStreak)}`
          const date = habit.lastCompletedAt ? daysAgo(habit.lastCompletedAt) : 'никогда'

          return `*${habit.name}* — ${streak}, последнее выполнение: *${date}*`
        })
        .join('\n')}`,
      { parse_mode: 'MarkdownV2' },
    )
  })
}
