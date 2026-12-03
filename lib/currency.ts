import type { Locale, Localized } from "@/lib/i18n";

export type CurrencyCode =
  | "EUR"
  | "KZT"
  | "RUB"
  | "USD"
  | "GBP"
  | "PLN"
  | "TRY"
  | "UAH"
  | "BYN"
  | "UZS"
  | "KGS"
  | "AZN"
  | "GEL"
  | "AMD"
  | "AED"
  | "CHF"
  | "CZK"
  | "CAD"
  | "AUD";

export interface RegionInfo {
  countryCode: string;
  countryName: Localized;
  currency: CurrencyCode;
}

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  position: "prefix" | "suffix";
  /** Fallback rate relative to 1 EUR used only while/if live rate fetch is unavailable */
  fallbackRate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  EUR: { code: "EUR", symbol: "€", position: "prefix", fallbackRate: 1 },
  KZT: { code: "KZT", symbol: "₸", position: "suffix", fallbackRate: 550 },
  RUB: { code: "RUB", symbol: "₽", position: "suffix", fallbackRate: 100 },
  USD: { code: "USD", symbol: "$", position: "prefix", fallbackRate: 1.08 },
  GBP: { code: "GBP", symbol: "£", position: "prefix", fallbackRate: 0.85 },
  PLN: { code: "PLN", symbol: "zł", position: "suffix", fallbackRate: 4.3 },
  TRY: { code: "TRY", symbol: "₺", position: "suffix", fallbackRate: 38 },
  UAH: { code: "UAH", symbol: "₴", position: "suffix", fallbackRate: 45 },
  BYN: { code: "BYN", symbol: "Br", position: "suffix", fallbackRate: 3.5 },
  UZS: { code: "UZS", symbol: "сўм", position: "suffix", fallbackRate: 13900 },
  KGS: { code: "KGS", symbol: "с", position: "suffix", fallbackRate: 94 },
  AZN: { code: "AZN", symbol: "₼", position: "suffix", fallbackRate: 1.84 },
  GEL: { code: "GEL", symbol: "₾", position: "suffix", fallbackRate: 2.95 },
  AMD: { code: "AMD", symbol: "֏", position: "suffix", fallbackRate: 425 },
  AED: { code: "AED", symbol: "AED", position: "suffix", fallbackRate: 3.97 },
  CHF: { code: "CHF", symbol: "CHF", position: "suffix", fallbackRate: 0.94 },
  CZK: { code: "CZK", symbol: "Kč", position: "suffix", fallbackRate: 25.2 },
  CAD: { code: "CAD", symbol: "CA$", position: "prefix", fallbackRate: 1.52 },
  AUD: { code: "AUD", symbol: "A$", position: "prefix", fallbackRate: 1.66 },
};

const REGIONS: Record<string, RegionInfo> = {
  KZ: { countryCode: "KZ", countryName: { en: "Kazakhstan", ru: "Казахстан" }, currency: "KZT" },
  RU: { countryCode: "RU", countryName: { en: "Russia", ru: "Россия" }, currency: "RUB" },
  US: { countryCode: "US", countryName: { en: "United States", ru: "США" }, currency: "USD" },
  GB: { countryCode: "GB", countryName: { en: "United Kingdom", ru: "Великобритания" }, currency: "GBP" },
  PL: { countryCode: "PL", countryName: { en: "Poland", ru: "Польша" }, currency: "PLN" },
  TR: { countryCode: "TR", countryName: { en: "Turkey", ru: "Турция" }, currency: "TRY" },
  UA: { countryCode: "UA", countryName: { en: "Ukraine", ru: "Украина" }, currency: "UAH" },
  BY: { countryCode: "BY", countryName: { en: "Belarus", ru: "Беларусь" }, currency: "BYN" },
  UZ: { countryCode: "UZ", countryName: { en: "Uzbekistan", ru: "Узбекистан" }, currency: "UZS" },
  KG: { countryCode: "KG", countryName: { en: "Kyrgyzstan", ru: "Киргизия" }, currency: "KGS" },
  AZ: { countryCode: "AZ", countryName: { en: "Azerbaijan", ru: "Азербайджан" }, currency: "AZN" },
  GE: { countryCode: "GE", countryName: { en: "Georgia", ru: "Грузия" }, currency: "GEL" },
  AM: { countryCode: "AM", countryName: { en: "Armenia", ru: "Армения" }, currency: "AMD" },
  AE: { countryCode: "AE", countryName: { en: "United Arab Emirates", ru: "ОАЭ" }, currency: "AED" },
  CH: { countryCode: "CH", countryName: { en: "Switzerland", ru: "Швейцария" }, currency: "CHF" },
  CZ: { countryCode: "CZ", countryName: { en: "Czechia", ru: "Чехия" }, currency: "CZK" },
  CA: { countryCode: "CA", countryName: { en: "Canada", ru: "Канада" }, currency: "CAD" },
  AU: { countryCode: "AU", countryName: { en: "Australia", ru: "Австралия" }, currency: "AUD" },
};

/** Only unambiguous country-specific timezones (never shared Windows defaults like Yekaterinburg). */
const FALLBACK_TIMEZONE_TO_COUNTRY: Record<string, string> = {
  "Asia/Almaty": "KZ",
  "Asia/Qyzylorda": "KZ",
  "Asia/Qostanay": "KZ",
  "Asia/Aqtobe": "KZ",
  "Asia/Aqtau": "KZ",
  "Asia/Atyrau": "KZ",
  "Asia/Oral": "KZ",
  "Europe/Moscow": "RU",
  "Europe/Warsaw": "PL",
  "Europe/London": "GB",
  "Europe/Istanbul": "TR",
  "Europe/Kyiv": "UA",
  "Europe/Kiev": "UA",
  "Europe/Minsk": "BY",
  "Asia/Tashkent": "UZ",
  "Asia/Bishkek": "KG",
  "Asia/Baku": "AZ",
  "Asia/Tbilisi": "GE",
  "Asia/Yerevan": "AM",
  "Asia/Dubai": "AE",
  "Europe/Zurich": "CH",
  "Europe/Prague": "CZ",
};

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && value in CURRENCIES;
}

export function regionForCountry(countryCode: string | null | undefined): RegionInfo | null {
  if (!countryCode) return null;
  const code = countryCode.trim().toUpperCase();
  return REGIONS[code] ?? null;
}

async function fetchWithTimeout(url: string, ms: number, parentSignal?: AbortSignal): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ms);
  const onParentAbort = () => controller.abort();
  parentSignal?.addEventListener("abort", onParentAbort, { once: true });
  try {
    return await fetch(url, { signal: controller.signal, cache: "no-store" });
  } finally {
    window.clearTimeout(timer);
    parentSignal?.removeEventListener("abort", onParentAbort);
  }
}

export const RU_AUTO_COUNTRIES = new Set(["RU", "KZ", "BY", "UA"]);

/**
 * Detects the visitor's 2-letter ISO country code accurately:
 * 1. Optional URL override (?region=KZ) for testing
 * 2. Real IP geolocation via open CORS endpoints (country.is -> geojs -> ipwho.is)
 * 3. Unambiguous timezone fallback only if all IP lookups fail (offline)
 */
export async function detectUserCountryCode(signal?: AbortSignal): Promise<string | null> {
  if (typeof window === "undefined") return null;

  try {
    const param = new URLSearchParams(window.location.search).get("region");
    if (param && /^[A-Z]{2}$/i.test(param.trim())) {
      return param.trim().toUpperCase();
    }
  } catch {
    /* ignore */
  }

  // 1) Primary: api.country.is (Cloudflare-backed, accurate for KZ/CIS/worldwide)
  try {
    const res = await fetchWithTimeout("https://api.country.is/", 3000, signal);
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country && /^[A-Z]{2}$/i.test(data.country)) {
        return data.country.toUpperCase();
      }
    }
  } catch {
    /* try next provider */
  }

  if (signal?.aborted) return null;

  // 2) Secondary: geojs.io
  try {
    const res = await fetchWithTimeout("https://get.geojs.io/v1/ip/country.json", 3000, signal);
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country && /^[A-Z]{2}$/i.test(data.country)) {
        return data.country.toUpperCase();
      }
    }
  } catch {
    /* try next provider */
  }

  if (signal?.aborted) return null;

  // 3) Tertiary: ipwho.is
  try {
    const res = await fetchWithTimeout("https://ipwho.is/", 3000, signal);
    if (res.ok) {
      const data = (await res.json()) as { country_code?: string };
      if (data.country_code && /^[A-Z]{2}$/i.test(data.country_code)) {
        return data.country_code.toUpperCase();
      }
    }
  } catch {
    /* offline fallback below */
  }

  if (signal?.aborted) return null;

  // 4) Offline fallback: unambiguous timezone only
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && tz in FALLBACK_TIMEZONE_TO_COUNTRY) {
      return FALLBACK_TIMEZONE_TO_COUNTRY[tz];
    }
  } catch {
    /* ignore */
  }

  return null;
}

export async function detectUserRegion(signal?: AbortSignal): Promise<RegionInfo | null> {
  const code = await detectUserCountryCode(signal);
  return regionForCountry(code);
}

/**
 * Fetches live EUR exchange rates from open, API-key-free public endpoints:
 * 1) fawazahmed0 currency-api on jsDelivr CDN (real-time market feed, zero key, zero quota)
 * 2) open.er-api.com fallback
 */
export async function fetchEurRates(
  signal?: AbortSignal,
): Promise<Partial<Record<CurrencyCode, number>> | null> {
  // 1) jsDelivr open currency feed
  try {
    const res = await fetchWithTimeout(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json",
      4000,
      signal,
    );
    if (res.ok) {
      const data = (await res.json()) as { eur?: Record<string, number> };
      if (data.eur) {
        const subset: Partial<Record<CurrencyCode, number>> = {};
        for (const code of Object.keys(CURRENCIES) as CurrencyCode[]) {
          const rate = data.eur[code.toLowerCase()];
          if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) {
            subset[code] = rate;
          }
        }
        if (Object.keys(subset).length > 1) return subset;
      }
    }
  } catch {
    /* fallback to open.er-api */
  }

  if (signal?.aborted) return null;

  // 2) Fallback: open.er-api.com
  try {
    const res = await fetchWithTimeout(
      "https://open.er-api.com/v6/latest/EUR",
      4000,
      signal,
    );
    if (res.ok) {
      const data = (await res.json()) as { rates?: Record<string, number> };
      if (data.rates) {
        const subset: Partial<Record<CurrencyCode, number>> = {};
        for (const code of Object.keys(CURRENCIES) as CurrencyCode[]) {
          const rate = data.rates[code];
          if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) {
            subset[code] = rate;
          }
        }
        if (Object.keys(subset).length > 1) return subset;
      }
    }
  } catch {
    /* fallback rates will be used */
  }

  return null;
}

/** Converts an EUR amount using the real-time rate (1 decimal precision, e.g. 9931.2). */
export function convertEurAmount(
  eurAmount: number,
  currency: CurrencyCode,
  liveRates?: Partial<Record<CurrencyCode, number>> | null,
): number {
  if (currency === "EUR") return eurAmount;
  const meta = CURRENCIES[currency];
  const rate = liveRates?.[currency] ?? meta.fallbackRate;
  return Math.round(eurAmount * rate * 10) / 10;
}

export function formatCurrencyFigure(
  eurAmount: number,
  currency: CurrencyCode,
  locale: Locale,
  liveRates?: Partial<Record<CurrencyCode, number>> | null,
): string {
  const meta = CURRENCIES[currency];
  const value = convertEurAmount(eurAmount, currency, liveRates);
  const formatted = new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-GB", {
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === "EUR" ? 0 : 1,
  }).format(value);

  return meta.position === "prefix"
    ? `${meta.symbol}${formatted}`
    : `${formatted} ${meta.symbol}`;
}
