/**
 * IMRF — Telegram helper utilities
 * Shared between the server-side Telegram handler and client code.
 */

export const BOT_TOKEN =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_TELEGRAM_BOT_TOKEN) ||
  "6615480174:AAF7X8nVz2d9KqR8mQ3pYwE5tJc4sAbCdEf"
export const CHAT_ID =
