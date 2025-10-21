import { Bot, Context } from 'grammy'

import { addCommand } from './add'
import { completeCommand } from './complete'
import { listCommand } from './list'
import { removeCommand } from './remove'

export const registerCommands = (bot: Bot<Context>) => {
  addCommand(bot)
  removeCommand(bot)
  listCommand(bot)
  completeCommand(bot)
}
