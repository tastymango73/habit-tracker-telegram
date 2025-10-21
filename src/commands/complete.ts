import { Bot, Context } from 'grammy'

import { prisma } from '@/database'
import { isToday, pluralizeDay } from '@/utils'

export const completeCommand = (bot: Bot<Context>) => {
  bot.command('complete', async ctx => {
    const habit = ctx.match.trim()

    if (!habit) {
      return ctx.reply('Укажи название привычки: /complete <привычка>')
    }

    const exists = await prisma.habit.findUnique({
      where: { userId: ctx.from!.id.toString(), name: habit },
    })

    if (!exists) {
      return ctx.reply(`Привычка *${habit}* не существует`, { parse_mode: 'MarkdownV2' })
    }

    if (exists.lastCompletedAt && isToday(exists.lastCompletedAt)) {
      return ctx.reply(`Привычка *${habit}* уже выполнена сегодня`, {
        parse_mode: 'MarkdownV2',
      })
    }

    await prisma.habit.update({
      where: { id: exists.id },
      data: { lastCompletedAt: new Date(), currentStreak: exists.currentStreak + 1 },
    })

    await ctx.reply(
      `Привычка *${habit}* выполнена, текущая серия: *${exists.currentStreak + 1}* ${pluralizeDay(exists.currentStreak + 1)}`,
      { parse_mode: 'MarkdownV2' },
    )
  })
}
