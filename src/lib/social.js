// Social media platforms the site knows about (each has its own icon), and link checking.
export const PLATFORMS = [
  ['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube'],
  ['x', 'X (Twitter)'], ['linkedin', 'LinkedIn'], ['whatsapp', 'WhatsApp'], ['other', 'Website / other'],
]
export const PLATFORM_NAME = Object.fromEntries(PLATFORMS)

// Returns a safe web address, or '' if the value isn't one.
// "instagram.com/club" becomes "https://instagram.com/club". Only http and https are allowed,
// so a mistyped or malicious value (javascript:, data:, mailto:...) can never become a link.
export function safeUrl(value) {
  const v = (value || '').trim()
  if (!v || v.startsWith('@') || /\s/.test(v)) return ''
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`)
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) return ''
    return url.toString()
  } catch {
    return ''
  }
}

// Name shown on a card: the platform's name, or the custom text for "other"
export const cardName = (item) => (item.platform === 'other' ? item.label || 'Website' : PLATFORM_NAME[item.platform] || item.label || 'Link')
export const cardHandle = (item) => (item.platform === 'other' ? '' : item.label || '')
