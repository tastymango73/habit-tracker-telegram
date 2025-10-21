import { Bot, Context } from 'grammy'

import { prisma } from '@/database'

export const addCommand = (bot: Bot<Context>) => {
  bot.command('add', async ctx => {
    const habit = ctx.match.trim()

    if (!habit) {
      return ctx.reply('Укажи название привычки: /add <привычка>')
    }

    const exists = await prisma.habit.findUnique({
      where: { userId: ctx.from!.id.toString(), name: habit },
    })

    if (exists) {
      return ctx.reply(`Привычка *${habit}* уже существует`, { parse_mode: 'MarkdownV2' })
    }

    await prisma.habit.create({
      data: { userId: ctx.from!.id.toString(), name: habit },
    })

    await ctx.reply(`Привычка *${habit}* создана`, { parse_mode: 'MarkdownV2' })
  })
}
