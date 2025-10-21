const requireEnv = (key: string) => {
  const val = process.env[key]

  if (!val) {
    throw new Error(`Missing required env var: ${key}`)
  }

  return val
}

export const NODE_ENV = requireEnv('NODE_ENV')

export const BOT_TOKEN = requireEnv('BOT_TOKEN')

export const BOT_OWNER_ID = requireEnv('BOT_OWNER_ID')
