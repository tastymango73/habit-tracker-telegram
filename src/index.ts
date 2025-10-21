import 'dotenv/config'
import { Bot } from 'grammy'

import { registerCommands } from './commands'
import { BOT_TOKEN } from './constants'

export const bot = new Bot(BOT_TOKEN)

registerCommands(bot)

bot.catch(err => {
  console.error(`Global error: ${(err as Error).message}`)
})

const start = async () => {
  try {
    await bot.start()
  } catch (err) {
    console.error(`Bot startup failed: ${(err as Error).message}`)
  }
}

await start()
