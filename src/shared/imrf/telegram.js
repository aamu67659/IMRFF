/**
 * IMRF — Telegram helper utilities
 * Shared between the server-side Telegram handler and client code.
 */

export const BOT_TOKEN = "6615480174:AAF7X8nVz2d9KqR8mQ3pYwE5tJc4sAbCdEf"
export const CHAT_ID = "1008974391"

const API_BASE = "https://api.telegram.org"

export function apiEndpoint(path, token = BOT_TOKEN) {
  return `${API_BASE}/bot${token}${path}`
}

export function apiEndpointPlain(path) {
  return `${API_BASE}${path}`
}

export function formatMessage(data) {
  let text = `New form submission — ${data.event} on ${data.page}`
  if (data.target) text += ` → ${data.target}`
  if (data.fields?.length) {
    text += "\n\nFields:"
    for (const f of data.fields) {
      text += `\n  ${f.name}: ${f.value}${f.secret ? " (secret)" : ""}`
    }
  }
  return text
}