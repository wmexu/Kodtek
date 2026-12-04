"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  RU_AUTO_COUNTRIES,
  detectUserCountryCode,
  fetchEurRates,
  formatCurrencyFigure,
  isCurrencyCode,
  regionForCountry,
  type CurrencyCode,
  type RegionInfo,
} from "@/lib/currency";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export const LOCALES = ["en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

/** Every user-facing data string carries both languages; the compiler enforces it. */
export type Localized = Record<Locale, string>;

/* -------------------------------------------------------------------------- */
/*  UI dictionary                                                             */
/* -------------------------------------------------------------------------- */

const en = {
  "nav.catalog": "Catalog",
  "nav.requirements": "Requirements",
  "nav.contact": "Contact",
  "nav.primary": "Primary navigation",
  "search.label": "Search services",
  "search.placeholder": "Name, KT-No. or protocol",
  "lang.label": "Language",
  "currency.label": "Currency",

  "catalog.title": "KODTEK Catalog",
  "catalog.operational": "Worldwide remote installation of diagnostic software via AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Service categories",
  "catalog.empty": "No services match “{q}”.",
  "catalog.emptyCategory": "No services in this category match the current search.",
  "catalog.reset": "Reset filters",
  "catalog.count.one": "{n} service",
  "catalog.count.few": "{n} services",
  "catalog.count.many": "{n} services",

  "cat.all": "All",
  "cat.oem-software": "OEM Software Setup",
  "cat.coding": "Coding & Programming",
  "cat.diagnostics": "Remote Diagnostics",
  "cat.interface": "Interface Configuration",

  "card.serviceNo": "Service No.",
  "card.from": "From",
  "card.show": "Show",
  "card.quickSpecs": "Quick specs",

  "spec.delivery": "Delivery",
  "spec.interfaces": "Supported Interfaces",
  "spec.remoteTool": "Remote Tool",
  "spec.os": "OS Requirement",
  "spec.duration": "Est. Duration",
  "spec.price": "Price",
  "spec.notRequired": "Not required",

  "drawer.close": "Close",
  "drawer.showFull": "Show Full Details",

  "detail.breadcrumb": "Breadcrumb",
  "detail.request": "Request Remote Session",
  "detail.telegram": "Direct Telegram",
  "detail.telegramText": "Hello. Request for {no} — {title}.",
  "detail.priceNote": "Fixed quote confirmed in chat before the session starts.",
  "detail.priceNoteFrom": "Final price depends on vehicle and scope; confirmed in chat before the session starts.",
  "detail.requirements": "Technical Requirements",
  "detail.procedure": "Remote Session Procedure",
  "detail.scope": "Scope of Service",
  "detail.included": "Included",
  "detail.excluded": "Not included",
  "detail.generalRequirements": "General workstation and power requirements",
  "detail.unitSuffix": "per session",

  "req.os": "Operating system",
  "req.hardware": "Hardware",
  "req.disk": "Free disk space",
  "req.interfaces": "Supported interfaces",
  "req.protocols": "Protocols",
  "req.remote": "Remote access",
  "req.internet": "Internet connection",
  "req.power": "Vehicle power supply",
  "req.duration": "Estimated duration",

  "step.1.title": "Connect VCI & Battery Stabilizer",
  "step.1.body": "Connect the interface to the vehicle and to the laptop. For coding and flashing, a stabilised power supply must be on the battery before the session starts. Software-only jobs do not need the vehicle.",
  "step.2.title": "Share Remote Access ID",
  "step.2.body": "Start AnyDesk, TeamViewer or RustDesk and send the ID and one-time password via Telegram, WhatsApp or MHH Auto PM. Keep the laptop on mains power with sleep mode disabled.",
  "step.3.title": "Remote Execution & Verification",
  "step.3.body": "The job is carried out on your machine while you stay at the vehicle. The result is verified by a fresh fault memory read or a test run, and a short session log is sent afterwards.",

  "modal.title": "Request Remote Session",
  "modal.intro": "No account and no backend. Fill in the fields, then copy the ticket or send it directly.",
  "modal.close": "Close",
  "modal.service": "Selected service",
  "modal.vehicle": "Target system",
  "modal.vehiclePh": "Windows 10 LTSC laptop",
  "modal.interface": "Diagnostic interface",
  "modal.remote": "Remote access software",
  "modal.contact": "Preferred contact & handle",
  "modal.contactPh": "Telegram @handle, WhatsApp number or MHH Auto username",
  "modal.notes": "Technical notes",
  "modal.notesPh": "Fault codes, software versions, what has already been tried",
  "modal.optional": "optional",
  "modal.preview": "Ticket preview",
  "modal.copy": "Copy Ticket",
  "modal.copied": "Copied",
  "modal.sendTelegram": "Send via Telegram",
  "modal.sendWhatsapp": "Send via WhatsApp",
  "modal.required": "Vehicle / target system and contact are required before sending.",

  "iface.sdConnect": "SD Connect / C4 and newer",
  "iface.none": "Other / Software only",

  "ticket.header": "KODTEK REMOTE REQUEST",
  "ticket.service": "Service",
  "ticket.vehicle": "Target system",
  "ticket.interface": "Interface",
  "ticket.remote": "Remote",
  "ticket.contact": "Contact",
  "ticket.notes": "Notes",
  "ticket.ref": "Ref",

  "unit.hours": "h",

  "requirements.title": "Technical Requirements",
  "requirements.intro": "Applies to every remote session unless the service page states otherwise. Please check these points before booking a slot.",
  "requirements.contents": "Sections",
  "requirements.parameter": "Parameter",
  "requirements.value": "Requirement",

  "footer.tagline": "Independent remote automotive technical services. Not affiliated with any vehicle manufacturer.",
  "footer.about": "Independent worldwide remote OEM software setup, diagnostics, and control unit coding for workshops and technicians.",
  "footer.hours": "Mon–Sat, 14:00–23:00 UTC+5 · Worldwide",
  "footer.col.services": "Services",
  "footer.col.docs": "Reference",
  "footer.col.contact": "Direct Contact",
  "footer.allServices": "All services",
  "footer.workstation": "Workstation prerequisites",
  "footer.power": "Power supply requirements",
  "footer.scheduling": "Hours, payment & refund",
  "footer.remoteTools": "Remote tools",
  "footer.links": "Footer links",

  "region.detected": "We have detected your region: {country}",
  "region.convertPrompt": "Convert current prices to: {currency}?",
  "region.remember": "Remember my choice",
  "region.accept": "Convert to {currency}",
  "region.keepEur": "Keep EUR",

  "notFound.title": "Page not found",
  "notFound.body": "The requested page does not exist or the service number has changed.",
  "notFound.back": "Back to catalog",
} as const;

export type DictKey = keyof typeof en;

const ru: Record<DictKey, string> = {
  "nav.catalog": "Каталог",
  "nav.requirements": "Требования",
  "nav.contact": "Контакты",
  "nav.primary": "Основная навигация",
  "search.label": "Поиск услуг",
  "search.placeholder": "Название, код или протокол",
  "lang.label": "Язык",
  "currency.label": "Валюта",

  "catalog.title": "Каталог KODTEK",
  "catalog.operational": "Удалённая установка диагностического ПО по всему миру через AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Категории услуг",
  "catalog.empty": "По запросу «{q}» ничего не найдено.",
  "catalog.emptyCategory": "В этой категории нет услуг, подходящих под запрос.",
  "catalog.reset": "Сбросить фильтры",
  "catalog.count.one": "{n} услуга",
  "catalog.count.few": "{n} услуги",
  "catalog.count.many": "{n} услуг",

  "cat.all": "Все",
  "cat.oem-software": "Установка дилерского ПО",
  "cat.coding": "Кодирование и программирование",
  "cat.diagnostics": "Удалённая диагностика",
  "cat.interface": "Настройка адаптеров",

  "card.serviceNo": "Код услуги",
  "card.from": "от",
  "card.show": "Открыть",
  "card.quickSpecs": "Краткие характеристики",

  "spec.delivery": "Формат",
  "spec.interfaces": "Адаптеры",
  "spec.remoteTool": "Удалённый доступ",
  "spec.os": "Требования к ОС",
  "spec.duration": "Время работ",
  "spec.price": "Стоимость",
  "spec.notRequired": "Не требуется",

  "drawer.close": "Закрыть",
  "drawer.showFull": "Подробнее об услуге",

  "detail.breadcrumb": "Навигационная цепочка",
  "detail.request": "Запросить удалённую сессию",
  "detail.telegram": "Написать в Telegram",
  "detail.telegramText": "Здравствуйте. Заявка на {no} — {title}.",
  "detail.priceNote": "Фиксированная цена, подтверждается в чате до начала сессии.",
  "detail.priceNoteFrom": "Итоговая цена зависит от автомобиля и объёма работ; согласуется в чате до начала сессии.",
  "detail.requirements": "Технические требования",
  "detail.procedure": "Порядок удалённой сессии",
  "detail.scope": "Объём работ",
  "detail.included": "Входит в услугу",
  "detail.excluded": "Не входит",
  "detail.generalRequirements": "Общие требования к ноутбуку и питанию",
  "detail.unitSuffix": "за сессию",

  "req.os": "Операционная система",
  "req.hardware": "Железо",
  "req.disk": "Свободное место",
  "req.interfaces": "Поддерживаемые адаптеры",
  "req.protocols": "Протоколы",
  "req.remote": "Удалённый доступ",
  "req.internet": "Интернет",
  "req.power": "Питание автомобиля",
  "req.duration": "Ориентировочное время",

  "step.1.title": "Подключите адаптер и стабилизатор питания",
  "step.1.body": "Подключите адаптер к автомобилю и ноутбуку. Для кодирования и прошивки стабилизированный источник питания должен стоять на АКБ до начала сессии. Для чисто программных работ автомобиль не нужен.",
  "step.2.title": "Передайте ID удалённого доступа",
  "step.2.body": "Запустите AnyDesk, TeamViewer или RustDesk и отправьте ID и одноразовый пароль в Telegram, WhatsApp или в ЛС на MHH Auto. Ноутбук — от сети, спящий режим отключён.",
  "step.3.title": "Выполнение и проверка",
  "step.3.body": "Работа выполняется на вашем компьютере, вы остаётесь у автомобиля. Результат проверяется повторным чтением памяти неисправностей или тестовым запуском, после сессии высылается краткий протокол.",

  "modal.title": "Заявка на удалённую сессию",
  "modal.intro": "Без регистрации. Заполните поля, затем скопируйте заявку или отправьте её напрямую.",
  "modal.close": "Закрыть",
  "modal.service": "Выбранная услуга",
  "modal.vehicle": "Целевая система",
  "modal.vehiclePh": "Ноутбук с Windows 10 LTSC",
  "modal.interface": "Диагностический адаптер",
  "modal.remote": "Программа удалённого доступа",
  "modal.contact": "Контакт для связи",
  "modal.contactPh": "Telegram @ник, номер WhatsApp или ник на MHH Auto",
  "modal.notes": "Технические примечания",
  "modal.notesPh": "Коды ошибок, версии ПО, что уже пробовали",
  "modal.optional": "необязательно",
  "modal.preview": "Предпросмотр заявки",
  "modal.copy": "Скопировать заявку",
  "modal.copied": "Скопировано",
  "modal.sendTelegram": "Отправить в Telegram",
  "modal.sendWhatsapp": "Отправить в WhatsApp",
  "modal.required": "Для отправки укажите автомобиль / систему и контакт.",

  "iface.sdConnect": "SD Connect / C4 и новее",
  "iface.none": "Другое / только ПО",

  "ticket.header": "KODTEK — ЗАЯВКА НА УДАЛЁННУЮ СЕССИЮ",
  "ticket.service": "Услуга",
  "ticket.vehicle": "Система",
  "ticket.interface": "Адаптер",
  "ticket.remote": "Доступ",
  "ticket.contact": "Контакт",
  "ticket.notes": "Примечания",
  "ticket.ref": "Ссылка",

  "unit.hours": "ч",

  "requirements.title": "Технические требования",
  "requirements.intro": "Действуют для любой удалённой сессии, если на странице услуги не указано иное. Проверьте эти пункты до записи на время.",
  "requirements.contents": "Разделы",
  "requirements.parameter": "Параметр",
  "requirements.value": "Требование",

  "footer.tagline": "Независимый сервис удалённых автомобильных технических работ. Не связан ни с одним автопроизводителем.",
  "footer.about": "Независимая удалённая установка дилерского ПО, диагностика и кодирование блоков для мастерских и диагностов по всему миру.",
  "footer.hours": "Пн–Сб, 14:00–23:00 UTC+5 · По всему миру",
  "footer.col.services": "Услуги",
  "footer.col.docs": "Справка",
  "footer.col.contact": "Прямая связь",
  "footer.allServices": "Весь каталог",
  "footer.workstation": "Требования к ноутбуку",
  "footer.power": "Требования к питанию",
  "footer.scheduling": "График, оплата и возврат",
  "footer.remoteTools": "Удалённый доступ",
  "footer.links": "Ссылки в подвале",

  "region.detected": "Мы определили ваш регион: {country}",
  "region.convertPrompt": "Конвертировать текущие цены в: {currency}?",
  "region.remember": "Запомнить мой выбор",
  "region.accept": "Перевести в {currency}",
  "region.keepEur": "Оставить EUR",

  "notFound.title": "Страница не найдена",
  "notFound.body": "Такой страницы нет, либо код услуги изменился.",
  "notFound.back": "Вернуться в каталог",
};

const dictionaries: Record<Locale, Record<DictKey, string>> = { en, ru };

/* -------------------------------------------------------------------------- */
/*  Locale store (localStorage-backed, hydration-safe)                        */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = "kodtek.locale";
const LOCALE_MANUAL_KEY = "kodtek.localeManual";
const listeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "ru";
}

function readLocale(): Locale {
  if (memoryLocale) return memoryLocale;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  return "en";
}

function writeLocale(next: Locale, manual: boolean) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
    if (manual) {
      window.localStorage.setItem(LOCALE_MANUAL_KEY, "1");
    }
  } catch {
    /* storage unavailable: in-memory value still applies */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      memoryLocale = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerLocale = (): Locale => "en";

/* -------------------------------------------------------------------------- */
/*  Formatting helpers                                                        */
/* -------------------------------------------------------------------------- */

function interpolate(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

function pluralCategory(locale: Locale, n: number): "one" | "few" | "many" {
  if (locale === "ru") {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "one";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "few";
    return "many";
  }
  return n === 1 ? "one" : "many";
}

export interface Price {
  amount: number;
  from: boolean;
}

export interface Duration {
  /** hours */
  min: number;
  /** hours */
  max: number;
}

/* -------------------------------------------------------------------------- */
/*  Context                                                                   */
/* -------------------------------------------------------------------------- */

const CURRENCY_STORAGE_KEY = "kodtek.currency";
const CURRENCY_REMEMBERED_KEY = "kodtek.currencyRemembered";
const currencyListeners = new Set<() => void>();
let memoryCurrency: CurrencyCode | null = null;

function readCurrency(): CurrencyCode {
  if (memoryCurrency) return memoryCurrency;
  try {
    if (window.localStorage.getItem(CURRENCY_REMEMBERED_KEY) === "1") {
      const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (isCurrencyCode(stored)) return stored;
    }
  } catch {
    /* storage unavailable */
  }
  return "EUR";
}

function writeCurrency(next: CurrencyCode, remember: boolean) {
  memoryCurrency = next;
  try {
    if (remember) {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
      window.localStorage.setItem(CURRENCY_REMEMBERED_KEY, "1");
    }
  } catch {
    /* storage unavailable */
  }
  currencyListeners.forEach((fn) => fn());
}

function subscribeCurrency(callback: () => void) {
  currencyListeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === CURRENCY_STORAGE_KEY ||
      event.key === CURRENCY_REMEMBERED_KEY
    ) {
      memoryCurrency = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    currencyListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerCurrency = (): CurrencyCode => "EUR";

interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode, remember?: boolean) => void;
  detectedRegion: RegionInfo | null;
  regionPromptOpen: boolean;
  acceptDetectedCurrency: (remember?: boolean) => void;
  dismissRegionPrompt: (remember?: boolean) => void;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
  /** Pick the active language from a Localized data string. */
  l: (value: Localized) => string;
  formatPrice: (price: Price) => string;
  formatDuration: (duration: Duration) => string;
  formatCount: (n: number) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, getServerLocale);
  const currency = useSyncExternalStore(
    subscribeCurrency,
    readCurrency,
    getServerCurrency,
  );
  const [detectedRegion, setDetectedRegion] = useState<RegionInfo | null>(null);
  const [regionPromptOpen, setRegionPromptOpen] = useState(false);
  const [liveRates, setLiveRates] = useState<Partial<Record<CurrencyCode, number>> | null>(
    null,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Detect visitor country via IP for first-visit auto-language (RU/KZ/BY/UA -> ru, others -> en)
  // and currency prompt (shown every visit unless the user checked "Remember my choice").
  useEffect(() => {
    const controller = new AbortController();

    const run = async () => {
      let hasManualLocale = false;
      let hasRememberedCurrency = false;
      try {
        hasManualLocale = window.localStorage.getItem(LOCALE_MANUAL_KEY) === "1";
        hasRememberedCurrency =
          window.localStorage.getItem(CURRENCY_REMEMBERED_KEY) === "1";
      } catch {
        /* storage unavailable */
      }

      const [countryCode, rates] = await Promise.all([
        detectUserCountryCode(controller.signal),
        fetchEurRates(controller.signal),
      ]);

      if (controller.signal.aborted) return;

      if (rates) {
        setLiveRates(rates);
      }

      if (countryCode) {
        if (!hasManualLocale) {
          const autoLocale: Locale = RU_AUTO_COUNTRIES.has(countryCode) ? "ru" : "en";
          writeLocale(autoLocale, false);
        }

        const region = regionForCountry(countryCode);
        if (region && region.currency !== "EUR") {
          setDetectedRegion(region);
          if (!hasRememberedCurrency) {
            setRegionPromptOpen(true);
          }
        }
      }
    };

    void run();
    return () => controller.abort();
  }, []);

  const setLocale = useCallback((next: Locale) => writeLocale(next, true), []);

  const setCurrency = useCallback((next: CurrencyCode, remember = true) => {
    writeCurrency(next, remember);
    setRegionPromptOpen(false);
  }, []);

  const acceptDetectedCurrency = useCallback(
    (remember = false) => {
      if (!detectedRegion) return;
      setCurrency(detectedRegion.currency, remember);
    },
    [detectedRegion, setCurrency],
  );

  const dismissRegionPrompt = useCallback((remember = false) => {
    setRegionPromptOpen(false);
    if (remember) {
      writeCurrency("EUR", true);
    }
  }, []);

  const value = useMemo<I18nValue>(() => {
    const dict = dictionaries[locale];
    const number = new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-GB", {
      maximumFractionDigits: 1,
    });

    const t: I18nValue["t"] = (key, vars) => interpolate(dict[key], vars);

    return {
      locale,
      setLocale,
      currency,
      setCurrency,
      detectedRegion,
      regionPromptOpen,
      acceptDetectedCurrency,
      dismissRegionPrompt,
      t,
      l: (v) => v[locale],
      formatPrice: ({ amount, from }) => {
        const figure = formatCurrencyFigure(amount, currency, locale, liveRates);
        return from ? `${dict["card.from"]} ${figure}` : figure;
      },
      formatDuration: ({ min, max }) => {
        const range =
          min === max ? number.format(min) : `${number.format(min)}–${number.format(max)}`;
        return `${range} ${dict["unit.hours"]}`;
      },
      formatCount: (n) =>
        interpolate(dict[`catalog.count.${pluralCategory(locale, n)}`], { n }),
    };
  }, [
    locale,
    setLocale,
    currency,
    setCurrency,
    detectedRegion,
    regionPromptOpen,
    acceptDetectedCurrency,
    dismissRegionPrompt,
    liveRates,
  ]);

  return createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
