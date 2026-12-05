/**
 * Site-wide contact configuration.
 * Override at build time with NEXT_PUBLIC_* environment variables
 * (see .env.example) instead of editing source.
 */
export const SITE_URL = "https://kodtek.net";
export const SITE_DOMAIN = "kodtek.net";

/** Telegram username without the leading "@". */
export const TELEGRAM_HANDLE =
  process.env.NEXT_PUBLIC_TELEGRAM_HANDLE || "wmexu";

/** WhatsApp number in international format, digits only (e.g. 77472301270). */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "77472301270";

export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "mhh.wmexu@gmail.com";

export function telegramUrl(text?: string): string {
  const base = `https://t.me/${TELEGRAM_HANDLE}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
