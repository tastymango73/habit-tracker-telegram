import { Bot, Context } from 'grammy'

import { prisma } from '@/database'

export const removeCommand = (bot: Bot<Context>) => {
  bot.command('remove', async ctx => {
    const habit = ctx.match.trim()

    if (!habit) {
      return ctx.reply('Укажи название привычки: /remove <привычка>')
    }

    const exists = await prisma.habit.findUnique({
      where: { userId: ctx.from!.id.toString(), name: habit },
    })

    if (!exists) {
      return ctx.reply(`Такая привычка не существует`)
    }

    await prisma.habit.delete({
      where: { id: exists.id },
    })

    await ctx.reply(`Привычка *${habit}* удалена`, { parse_mode: 'MarkdownV2' })
  })
}
