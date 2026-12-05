import type { Locale } from "@/lib/i18n";

export type CurrencyCode =
  | "EUR"
  | "USD"
  | "GBP"
  | "KZT"
  | "RUB"
  | "BYN"
  | "UAH"
  | "PLN"
  | "TRY"
  | "CHF"
  | "CZK"
  | "SEK"
  | "NOK"
  | "DKK"
  | "HUF"
  | "RON"
  | "BGN"
  | "RSD"
  | "ALL"
  | "BAM"
  | "MKD"
  | "MDL"
  | "ISK"
  | "UZS"
  | "KGS"
  | "AZN"
  | "GEL"
  | "AMD"
  | "TJS"
  | "AED"
  | "SAR"
  | "QAR"
  | "KWD"
  | "ILS"
  | "EGP"
  | "MAD"
  | "ZAR"
  | "NGN"
  | "CAD"
  | "MXN"
  | "BRL"
  | "ARS"
  | "CLP"
  | "COP"
  | "AUD"
  | "NZD"
  | "JPY"
  | "CNY"
  | "KRW"
  | "INR"
  | "SGD"
  | "HKD"
  | "THB"
  | "MYR"
  | "IDR"
  | "VND"
  | "PHP";

export interface CountryCurrencyEntry {
  /** 2-letter ISO 3166-1 alpha-2 country code */
  countryCode: string;
  /** English fallback name (also indexed by search) */
  englishName: string;
  currency: CurrencyCode;
  /** Extra search terms like "lek", "tenge", "euro", "ruble" */
  searchTerms?: string;
}

export interface RegionInfo {
  countryCode: string;
  englishName: string;
  currency: CurrencyCode;
}

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  name: string;
  position: "prefix" | "suffix";
  /** Fallback rate relative to 1 EUR used only while/if live rate fetch is unavailable */
  fallbackRate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  EUR: { code: "EUR", symbol: "€", name: "Euro", position: "prefix", fallbackRate: 1 },
  USD: { code: "USD", symbol: "$", name: "US Dollar", position: "prefix", fallbackRate: 1.08 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", position: "prefix", fallbackRate: 0.85 },
  KZT: { code: "KZT", symbol: "₸", name: "Tenge", position: "suffix", fallbackRate: 550 },
  RUB: { code: "RUB", symbol: "₽", name: "Ruble", position: "suffix", fallbackRate: 100 },
  BYN: { code: "BYN", symbol: "Br", name: "Belarusian Ruble", position: "suffix", fallbackRate: 3.5 },
  UAH: { code: "UAH", symbol: "₴", name: "Hryvnia", position: "suffix", fallbackRate: 45 },
  PLN: { code: "PLN", symbol: "zł", name: "Zloty", position: "suffix", fallbackRate: 4.3 },
  TRY: { code: "TRY", symbol: "₺", name: "Lira", position: "suffix", fallbackRate: 38 },
  CHF: { code: "CHF", symbol: "CHF", name: "Swiss Franc", position: "suffix", fallbackRate: 0.94 },
  CZK: { code: "CZK", symbol: "Kč", name: "Koruna", position: "suffix", fallbackRate: 25.2 },
  SEK: { code: "SEK", symbol: "kr", name: "Krona", position: "suffix", fallbackRate: 11.4 },
  NOK: { code: "NOK", symbol: "kr", name: "Krone", position: "suffix", fallbackRate: 11.8 },
  DKK: { code: "DKK", symbol: "kr", name: "Krone", position: "suffix", fallbackRate: 7.46 },
  HUF: { code: "HUF", symbol: "Ft", name: "Forint", position: "suffix", fallbackRate: 405 },
  RON: { code: "RON", symbol: "lei", name: "Leu", position: "suffix", fallbackRate: 4.98 },
  BGN: { code: "BGN", symbol: "лв", name: "Lev", position: "suffix", fallbackRate: 1.96 },
  RSD: { code: "RSD", symbol: "дин", name: "Dinar", position: "suffix", fallbackRate: 117 },
  ALL: { code: "ALL", symbol: "L", name: "Lek", position: "suffix", fallbackRate: 99 },
  BAM: { code: "BAM", symbol: "KM", name: "Mark", position: "suffix", fallbackRate: 1.96 },
  MKD: { code: "MKD", symbol: "ден", name: "Denar", position: "suffix", fallbackRate: 61.5 },
  MDL: { code: "MDL", symbol: "L", name: "Leu", position: "suffix", fallbackRate: 19.3 },
  ISK: { code: "ISK", symbol: "kr", name: "Krona", position: "suffix", fallbackRate: 149 },
  UZS: { code: "UZS", symbol: "сўм", name: "Som", position: "suffix", fallbackRate: 13900 },
  KGS: { code: "KGS", symbol: "с", name: "Som", position: "suffix", fallbackRate: 94 },
  AZN: { code: "AZN", symbol: "₼", name: "Manat", position: "suffix", fallbackRate: 1.84 },
  GEL: { code: "GEL", symbol: "₾", name: "Lari", position: "suffix", fallbackRate: 2.95 },
  AMD: { code: "AMD", symbol: "֏", name: "Dram", position: "suffix", fallbackRate: 425 },
  TJS: { code: "TJS", symbol: "SM", name: "Somoni", position: "suffix", fallbackRate: 11.6 },
  AED: { code: "AED", symbol: "AED", name: "Dirham", position: "suffix", fallbackRate: 3.97 },
  SAR: { code: "SAR", symbol: "SAR", name: "Riyal", position: "suffix", fallbackRate: 4.05 },
  QAR: { code: "QAR", symbol: "QAR", name: "Riyal", position: "suffix", fallbackRate: 3.93 },
  KWD: { code: "KWD", symbol: "KD", name: "Dinar", position: "suffix", fallbackRate: 0.33 },
  ILS: { code: "ILS", symbol: "₪", name: "Shekel", position: "suffix", fallbackRate: 3.95 },
  EGP: { code: "EGP", symbol: "E£", name: "Egyptian Pound", position: "prefix", fallbackRate: 53 },
  MAD: { code: "MAD", symbol: "MAD", name: "Dirham", position: "suffix", fallbackRate: 10.8 },
  ZAR: { code: "ZAR", symbol: "R", name: "Rand", position: "prefix", fallbackRate: 19.8 },
  NGN: { code: "NGN", symbol: "₦", name: "Naira", position: "prefix", fallbackRate: 1750 },
  CAD: { code: "CAD", symbol: "CA$", name: "Canadian Dollar", position: "prefix", fallbackRate: 1.52 },
  MXN: { code: "MXN", symbol: "MX$", name: "Peso", position: "prefix", fallbackRate: 21.8 },
  BRL: { code: "BRL", symbol: "R$", name: "Real", position: "prefix", fallbackRate: 6.2 },
  ARS: { code: "ARS", symbol: "AR$", name: "Peso", position: "prefix", fallbackRate: 1100 },
  CLP: { code: "CLP", symbol: "CL$", name: "Peso", position: "prefix", fallbackRate: 1030 },
  COP: { code: "COP", symbol: "CO$", name: "Peso", position: "prefix", fallbackRate: 4650 },
  AUD: { code: "AUD", symbol: "A$", name: "Australian Dollar", position: "prefix", fallbackRate: 1.66 },
  NZD: { code: "NZD", symbol: "NZ$", name: "New Zealand Dollar", position: "prefix", fallbackRate: 1.82 },
  JPY: { code: "JPY", symbol: "¥", name: "Yen", position: "prefix", fallbackRate: 164 },
  CNY: { code: "CNY", symbol: "¥", name: "Yuan", position: "prefix", fallbackRate: 7.85 },
  KRW: { code: "KRW", symbol: "₩", name: "Won", position: "prefix", fallbackRate: 1510 },
  INR: { code: "INR", symbol: "₹", name: "Rupee", position: "prefix", fallbackRate: 91.5 },
  SGD: { code: "SGD", symbol: "S$", name: "Singapore Dollar", position: "prefix", fallbackRate: 1.45 },
  HKD: { code: "HKD", symbol: "HK$", name: "Hong Kong Dollar", position: "prefix", fallbackRate: 8.4 },
  THB: { code: "THB", symbol: "฿", name: "Baht", position: "prefix", fallbackRate: 37.2 },
  MYR: { code: "MYR", symbol: "RM", name: "Ringgit", position: "prefix", fallbackRate: 4.8 },
  IDR: { code: "IDR", symbol: "Rp", name: "Rupiah", position: "prefix", fallbackRate: 17100 },
  VND: { code: "VND", symbol: "₫", name: "Dong", position: "suffix", fallbackRate: 27400 },
  PHP: { code: "PHP", symbol: "₱", name: "Peso", position: "prefix", fallbackRate: 63 },
};

/** Alphabetical list of all supported countries and their currencies for the currency picker. */
export const COUNTRY_CURRENCIES: CountryCurrencyEntry[] = [
  { countryCode: "AL", englishName: "Albania", currency: "ALL", searchTerms: "lek албания" },
  { countryCode: "AR", englishName: "Argentina", currency: "ARS", searchTerms: "peso аргентина" },
  { countryCode: "AM", englishName: "Armenia", currency: "AMD", searchTerms: "dram армения" },
  { countryCode: "AU", englishName: "Australia", currency: "AUD", searchTerms: "dollar австралия" },
  { countryCode: "AT", englishName: "Austria", currency: "EUR", searchTerms: "euro австрия österreich" },
  { countryCode: "AZ", englishName: "Azerbaijan", currency: "AZN", searchTerms: "manat азербайджан" },
  { countryCode: "BY", englishName: "Belarus", currency: "BYN", searchTerms: "ruble беларусь" },
  { countryCode: "BE", englishName: "Belgium", currency: "EUR", searchTerms: "euro бельгия" },
  { countryCode: "BA", englishName: "Bosnia and Herzegovina", currency: "BAM", searchTerms: "mark босния" },
  { countryCode: "BR", englishName: "Brazil", currency: "BRL", searchTerms: "real бразилия" },
  { countryCode: "BG", englishName: "Bulgaria", currency: "BGN", searchTerms: "lev болгария" },
  { countryCode: "CA", englishName: "Canada", currency: "CAD", searchTerms: "dollar канада" },
  { countryCode: "CL", englishName: "Chile", currency: "CLP", searchTerms: "peso чили" },
  { countryCode: "CN", englishName: "China", currency: "CNY", searchTerms: "yuan rmb китай" },
  { countryCode: "CO", englishName: "Colombia", currency: "COP", searchTerms: "peso колумбия" },
  { countryCode: "HR", englishName: "Croatia", currency: "EUR", searchTerms: "euro хорватия" },
  { countryCode: "CY", englishName: "Cyprus", currency: "EUR", searchTerms: "euro кипр" },
  { countryCode: "CZ", englishName: "Czechia", currency: "CZK", searchTerms: "koruna czech чехия" },
  { countryCode: "DK", englishName: "Denmark", currency: "DKK", searchTerms: "krone дания" },
  { countryCode: "EG", englishName: "Egypt", currency: "EGP", searchTerms: "pound египет" },
  { countryCode: "EE", englishName: "Estonia", currency: "EUR", searchTerms: "euro эстония" },
  { countryCode: "FI", englishName: "Finland", currency: "EUR", searchTerms: "euro suomi финляндия" },
  { countryCode: "FR", englishName: "France", currency: "EUR", searchTerms: "euro франция" },
  { countryCode: "GE", englishName: "Georgia", currency: "GEL", searchTerms: "lari грузия" },
  { countryCode: "DE", englishName: "Germany", currency: "EUR", searchTerms: "euro deutschland германия" },
  { countryCode: "GR", englishName: "Greece", currency: "EUR", searchTerms: "euro греция" },
  { countryCode: "HK", englishName: "Hong Kong", currency: "HKD", searchTerms: "dollar гонконг" },
  { countryCode: "HU", englishName: "Hungary", currency: "HUF", searchTerms: "forint венгрия" },
  { countryCode: "IS", englishName: "Iceland", currency: "ISK", searchTerms: "krona исландия" },
  { countryCode: "IN", englishName: "India", currency: "INR", searchTerms: "rupee индия" },
  { countryCode: "ID", englishName: "Indonesia", currency: "IDR", searchTerms: "rupiah индонезия" },
  { countryCode: "IE", englishName: "Ireland", currency: "EUR", searchTerms: "euro ирландия" },
  { countryCode: "IL", englishName: "Israel", currency: "ILS", searchTerms: "shekel израиль" },
  { countryCode: "IT", englishName: "Italy", currency: "EUR", searchTerms: "euro italia италия" },
  { countryCode: "JP", englishName: "Japan", currency: "JPY", searchTerms: "yen япония" },
  { countryCode: "KZ", englishName: "Kazakhstan", currency: "KZT", searchTerms: "tenge тенге казахстан" },
  { countryCode: "KW", englishName: "Kuwait", currency: "KWD", searchTerms: "dinar кувейт" },
  { countryCode: "KG", englishName: "Kyrgyzstan", currency: "KGS", searchTerms: "som сом киргизия кыргызстан" },
  { countryCode: "LV", englishName: "Latvia", currency: "EUR", searchTerms: "euro латвия" },
  { countryCode: "LT", englishName: "Lithuania", currency: "EUR", searchTerms: "euro литва" },
  { countryCode: "LU", englishName: "Luxembourg", currency: "EUR", searchTerms: "euro люксембург" },
  { countryCode: "MY", englishName: "Malaysia", currency: "MYR", searchTerms: "ringgit малайзия" },
  { countryCode: "MT", englishName: "Malta", currency: "EUR", searchTerms: "euro мальта" },
  { countryCode: "MX", englishName: "Mexico", currency: "MXN", searchTerms: "peso мексика" },
  { countryCode: "MD", englishName: "Moldova", currency: "MDL", searchTerms: "leu молдова" },
  { countryCode: "MA", englishName: "Morocco", currency: "MAD", searchTerms: "dirham марокко" },
  { countryCode: "NL", englishName: "Netherlands", currency: "EUR", searchTerms: "euro holland нидерланды" },
  { countryCode: "NZ", englishName: "New Zealand", currency: "NZD", searchTerms: "dollar новая зеландия" },
  { countryCode: "NG", englishName: "Nigeria", currency: "NGN", searchTerms: "naira нигерия" },
  { countryCode: "MK", englishName: "North Macedonia", currency: "MKD", searchTerms: "denar македония" },
  { countryCode: "NO", englishName: "Norway", currency: "NOK", searchTerms: "krone норвегия" },
  { countryCode: "PH", englishName: "Philippines", currency: "PHP", searchTerms: "peso филиппины" },
  { countryCode: "PL", englishName: "Poland", currency: "PLN", searchTerms: "zloty польша" },
  { countryCode: "PT", englishName: "Portugal", currency: "EUR", searchTerms: "euro португалия" },
  { countryCode: "QA", englishName: "Qatar", currency: "QAR", searchTerms: "riyal катар" },
  { countryCode: "RO", englishName: "Romania", currency: "RON", searchTerms: "leu румыния" },
  { countryCode: "RU", englishName: "Russia", currency: "RUB", searchTerms: "ruble рубль россия" },
  { countryCode: "SA", englishName: "Saudi Arabia", currency: "SAR", searchTerms: "riyal саудовская аравия" },
  { countryCode: "RS", englishName: "Serbia", currency: "RSD", searchTerms: "dinar сербия" },
  { countryCode: "SG", englishName: "Singapore", currency: "SGD", searchTerms: "dollar сингапур" },
  { countryCode: "SK", englishName: "Slovakia", currency: "EUR", searchTerms: "euro словакия" },
  { countryCode: "SI", englishName: "Slovenia", currency: "EUR", searchTerms: "euro словения" },
  { countryCode: "ZA", englishName: "South Africa", currency: "ZAR", searchTerms: "rand юар" },
  { countryCode: "KR", englishName: "South Korea", currency: "KRW", searchTerms: "won корея" },
  { countryCode: "ES", englishName: "Spain", currency: "EUR", searchTerms: "euro españa испания" },
  { countryCode: "SE", englishName: "Sweden", currency: "SEK", searchTerms: "krona швеция" },
  { countryCode: "CH", englishName: "Switzerland", currency: "CHF", searchTerms: "franc швейцария" },
  { countryCode: "TJ", englishName: "Tajikistan", currency: "TJS", searchTerms: "somoni таджикистан" },
  { countryCode: "TH", englishName: "Thailand", currency: "THB", searchTerms: "baht таиланд" },
  { countryCode: "TR", englishName: "Turkey", currency: "TRY", searchTerms: "lira турция türkiye" },
  { countryCode: "UA", englishName: "Ukraine", currency: "UAH", searchTerms: "hryvnia гривна украина" },
  { countryCode: "AE", englishName: "United Arab Emirates", currency: "AED", searchTerms: "dirham uae dubai оаэ" },
  { countryCode: "GB", englishName: "United Kingdom", currency: "GBP", searchTerms: "pound uk великобритания" },
  { countryCode: "US", englishName: "United States", currency: "USD", searchTerms: "dollar usa сша" },
  { countryCode: "UZ", englishName: "Uzbekistan", currency: "UZS", searchTerms: "som сум узбекистан" },
  { countryCode: "VN", englishName: "Vietnam", currency: "VND", searchTerms: "dong вьетнам" },
];

const COUNTRY_BY_CODE = new Map<string, CountryCurrencyEntry>(
  COUNTRY_CURRENCIES.map((entry) => [entry.countryCode, entry]),
);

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
  "Europe/Tirane": "AL",
};

export const COUNTRY_TO_DEFAULT_LOCALE: Record<string, Locale> = {
  // Russian-speaking / CIS
  RU: "ru",
  KZ: "ru",
  BY: "ru",
  UA: "ru",
  KG: "ru",
  UZ: "ru",
  TJ: "ru",
  AM: "ru",
  AZ: "ru",
  MD: "ru",
  // German-speaking
  DE: "de",
  AT: "de",
  CH: "de",
  LI: "de",
  // Spanish-speaking
  ES: "es",
  MX: "es",
  AR: "es",
  CO: "es",
  CL: "es",
  PE: "es",
  VE: "es",
  EC: "es",
  UY: "es",
  PY: "es",
  BO: "es",
  CR: "es",
  PA: "es",
  DO: "es",
  GT: "es",
  HN: "es",
  SV: "es",
  NI: "es",
  // French-speaking
  FR: "fr",
  BE: "fr",
  LU: "fr",
  MC: "fr",
  MA: "fr",
  DZ: "fr",
  TN: "fr",
  // Italian-speaking
  IT: "it",
  SM: "it",
  VA: "it",
  // Portuguese-speaking
  PT: "pt",
  BR: "pt",
  AO: "pt",
  MZ: "pt",
  // Finnish
  FI: "fi",
};

/** Returns the best matching supported site language for a 2-letter ISO country code. */
export function defaultLocaleForCountry(countryCode: string | null | undefined): Locale {
  if (!countryCode) return "en";
  return COUNTRY_TO_DEFAULT_LOCALE[countryCode.trim().toUpperCase()] ?? "en";
}

/** Single canonical fallback country for multi-country currencies when visitor IP is outside that currency zone. */
const DEFAULT_COUNTRY_FOR_CURRENCY: Partial<Record<CurrencyCode, string>> = {
  EUR: "DE",
  USD: "US",
  GBP: "GB",
  CHF: "CH",
  AUD: "AU",
};

/**
 * Resolves strictly ONE country code to mark active in the currency picker:
 * 1) User's explicitly clicked country (if it matches the active currency)
 * 2) Visitor's IP-detected country (if it matches the active currency)
 * 3) Canonical single country for that currency (or first matching country)
 */
export function resolveActiveCurrencyCountry(
  currency: CurrencyCode,
  selectedCountryCode: string | null,
  detectedCountryCode: string | null,
): string | null {
  if (selectedCountryCode) {
    const selected = COUNTRY_BY_CODE.get(selectedCountryCode.toUpperCase());
    if (selected && selected.currency === currency) return selected.countryCode;
  }
  if (detectedCountryCode) {
    const detected = COUNTRY_BY_CODE.get(detectedCountryCode.toUpperCase());
    if (detected && detected.currency === currency) return detected.countryCode;
  }
  const canonical = DEFAULT_COUNTRY_FOR_CURRENCY[currency];
  if (canonical) return canonical;
  const first = COUNTRY_CURRENCIES.find((entry) => entry.currency === currency);
  return first?.countryCode ?? null;
}

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && value in CURRENCIES;
}

export function regionForCountry(countryCode: string | null | undefined): RegionInfo | null {
  if (!countryCode) return null;
  const code = countryCode.trim().toUpperCase();
  const entry = COUNTRY_BY_CODE.get(code);
  if (!entry) return null;
  return {
    countryCode: entry.countryCode,
    englishName: entry.englishName,
    currency: entry.currency,
  };
}

/** Localizes any 2-letter country code into the active site language via Intl.DisplayNames. */
export function getLocalizedCountryName(
  countryCode: string,
  locale: Locale,
  fallbackEnglish?: string,
): string {
  try {
    const dn = new Intl.DisplayNames([locale], { type: "region" });
    return dn.of(countryCode.toUpperCase()) ?? fallbackEnglish ?? countryCode;
  } catch {
    return fallbackEnglish ?? countryCode;
  }
}

/** Sharp rectangular flag URL (works consistently on Windows where emoji flags do not render). */
export function countryFlagUrl(countryCode: string): string {
  return `https://flagcdn.com/24x18/${countryCode.toLowerCase()}.png`;
}

async function fetchWithTimeout(
  url: string,
  ms: number,
  parentSignal?: AbortSignal,
): Promise<Response> {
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

  try {
    const res = await fetchWithTimeout("https://api.country.is/", 3000, signal);
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country && /^[A-Z]{2}$/i.test(data.country)) {
        return data.country.toUpperCase();
      }
    }
  } catch {
    /* next */
  }

  if (signal?.aborted) return null;

  try {
    const res = await fetchWithTimeout("https://get.geojs.io/v1/ip/country.json", 3000, signal);
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country && /^[A-Z]{2}$/i.test(data.country)) {
        return data.country.toUpperCase();
      }
    }
  } catch {
    /* next */
  }

  if (signal?.aborted) return null;

  try {
    const res = await fetchWithTimeout("https://ipwho.is/", 3000, signal);
    if (res.ok) {
      const data = (await res.json()) as { country_code?: string };
      if (data.country_code && /^[A-Z]{2}$/i.test(data.country_code)) {
        return data.country_code.toUpperCase();
      }
    }
  } catch {
    /* offline fallback */
  }

  if (signal?.aborted) return null;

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

/** Fetches live EUR exchange rates from open, API-key-free public endpoints. */
export async function fetchEurRates(
  signal?: AbortSignal,
): Promise<Partial<Record<CurrencyCode, number>> | null> {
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
    /* fallback */
  }

  if (signal?.aborted) return null;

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
    /* fallback rates */
  }

  return null;
}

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

const NUMBER_LOCALES: Record<Locale, string> = {
  en: "en-GB",
  es: "es-ES",
  de: "de-DE",
  fr: "fr-FR",
  it: "it-IT",
  pt: "pt-PT",
  fi: "fi-FI",
  ru: "ru-RU",
};

export function formatCurrencyFigure(
  eurAmount: number,
  currency: CurrencyCode,
  locale: Locale,
  liveRates?: Partial<Record<CurrencyCode, number>> | null,
): string {
  const meta = CURRENCIES[currency];
  const value = convertEurAmount(eurAmount, currency, liveRates);
  const formatted = new Intl.NumberFormat(NUMBER_LOCALES[locale], {
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === "EUR" ? 0 : 1,
  }).format(value);

  return meta.position === "prefix"
    ? `${meta.symbol}${formatted}`
    : `${formatted} ${meta.symbol}`;
}
