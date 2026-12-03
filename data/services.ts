import type { Duration, Localized, Price } from "@/lib/i18n";

export const CATEGORY_IDS = ["oem-software", "coding", "diagnostics", "interface"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];
export type CategoryFilter = CategoryId | "all";

export const REMOTE_TOOLS = ["AnyDesk", "TeamViewer", "RustDesk"] as const;

export interface Service {
  /** Service number, e.g. KT-101 */
  no: string;
  slug: string;
  category: CategoryId;
  /**
   * Optional main thumbnail image path under /public (e.g. "/product-elements-1/main-1.png").
   * Only rendered when set to a non-empty string.
   */
  imageSrc?: string;
  /** Optional additional photos shown in the gallery switcher on the service detail page. */
  gallery?: string[];
  price: Price;
  duration: Duration;
  /** Short 2–4 word catalog title guaranteed to stay on one line in desktop cards. */
  title: Localized;
  /** Concise scope summary shown on catalog cards and indexed by search. */
  subtitle: Localized;
  summary: Localized;
  description: Localized;
  delivery: Localized;
  /** Technical identifiers, language-neutral. */
  interfaces: string[];
  protocols: string[];
  os: Localized;
  hardware: Localized;
  disk: Localized;
  internet: Localized;
  power: Localized;
  included: Localized[];
  excluded: Localized[];
}

export const services: Service[] = [
  {
    no: "KT-101",
    slug: "xentry-openshell-2026-06",
    category: "oem-software",
    imageSrc: "/product-elements-1/main-1.png",
    gallery: [
      "/product-elements-1/photo_5229240129220716222_y.jpg",
      "/product-elements-1/photo_5229240129220716217_y.jpg",
      "/product-elements-1/photo_5229240129220716218_y.jpg",
      "/product-elements-1/photo_5229240129220716220_y.jpg",
    ],
    price: { amount: 20, from: false },
    duration: { min: 1.5, max: 2.5 },
    title: {
      en: "XENTRY OpenShell 2026.06",
      ru: "XENTRY OpenShell 2026.06",
    },
    subtitle: {
      en: "Remote installation with DAS and StartKey activation",
      ru: "Удалённая установка с DAS и активацией StartKey",
    },
    summary: {
      en: "Full remote install of XENTRY OpenShell 2026.06 and DAS on Windows x64 with StartKey activation, configured for your multiplexer.",
      ru: "Полная удалённая установка XENTRY OpenShell 2026.06 и DAS на Windows x64 с активацией StartKey и настройкой под ваш мультиплексор.",
    },
    description: {
      en: "Clean installation of XENTRY Diagnosis OpenShell 06.2026 and DAS on a prepared Windows x64 system. Includes offline StartKey activation, offline login fix, language setup, and VCI configuration for Mercedes-Benz, Maybach, and smart.",
      ru: "Чистая установка XENTRY Diagnosis OpenShell 06.2026 и DAS на Windows x64. Включает активацию StartKey, фикс офлайн-входа, выбор языка и настройку связи с адаптером для Mercedes-Benz, Maybach и smart.",
    },
    delivery: {
      en: "Remote via AnyDesk / TeamViewer",
      ru: "Удалённо через AnyDesk / TeamViewer",
    },
    interfaces: [
      "SD Connect C4 / C4 DoIP",
      "C5 / C6 / VCI",
      "VXDIAG VCX SE",
    ],
    protocols: [
      "DoIP (ISO 13400)",
      "CAN (ISO 15765)",
      "K-Line",
    ],
    os: {
      en: "Windows 10 / 11 x64 (Pro or LTSC)",
      ru: "Windows 10 / 11 x64 (Pro или LTSC)",
    },
    hardware: {
      en: "Core i5 / Ryzen 5, 8 GB RAM min",
      ru: "Core i5 / Ryzen 5, от 8 ГБ ОЗУ",
    },
    disk: {
      en: "120 GB free on SSD",
      ru: "120 ГБ свободно на SSD",
    },
    internet: {
      en: "20 Mbit/s+, stable",
      ru: "от 20 Мбит/с, стабильный",
    },
    power: {
      en: "Laptop on AC power (charger on car if testing)",
      ru: "Ноутбук от сети (зарядное на АКБ при тесте)",
    },
    included: [
      {
        en: "XENTRY OpenShell 2026.06 + DAS installation",
        ru: "Установка XENTRY OpenShell 2026.06 + DAS",
      },
      {
        en: "StartKey activation and offline login fix",
        ru: "Активация StartKey и фикс офлайн-входа",
      },
      {
        en: "VCI driver and network configuration",
        ru: "Настройка драйверов и связи с мультиплексором",
      },
      {
        en: "Language setup and launch verification",
        ru: "Настройка языка и проверка запуска",
      },
    ],
    excluded: [
      {
        en: "Online Daimler account or SCN coding",
        ru: "Онлайн-доступ Daimler и SCN-кодирование",
      },
      {
        en: "VCI hardware repair or firmware recovery",
        ru: "Ремонт адаптера и восстановление прошивки",
      },
      {
        en: "Engineering tools (Vediamo / DTS Monaco)",
        ru: "Инженерное ПО (Vediamo / DTS Monaco)",
      },
    ],
  },
  {
    no: "KT-102",
    slug: "wis-asra-2022-11",
    category: "oem-software",
    imageSrc: "/product-elements-2/main-2.png",
    gallery: [
      "/product-elements-2/photo_5229240129220716316_y.jpg",
      "/product-elements-2/photo_5229240129220716312_y.jpg",
      "/product-elements-2/photo_5229240129220716313_y.jpg",
      "/product-elements-2/photo_5229240129220716315_y.jpg",
    ],
    price: { amount: 15, from: false },
    duration: { min: 1, max: 1.5 },
    title: {
      en: "WIS/ASRA 2022.11",
      ru: "WIS/ASRA 2022.11",
    },
    subtitle: {
      en: "Offline workshop manuals, wiring diagrams and labor times",
      ru: "Офлайн-база ремонтов, электросхем и нормо-часов",
    },
    summary: {
      en: "Remote installation of Mercedes-Benz WIS/ASRA 2022.11 offline database with activation and optional XENTRY integration.",
      ru: "Удалённая установка офлайн-базы Mercedes-Benz WIS/ASRA 2022.11 с активацией и привязкой к XENTRY при необходимости.",
    },
    description: {
      en: "Full offline setup of WIS/ASRA 11.2022 for Mercedes-Benz, Maybach, and smart. Provides repair procedures, wiring diagrams, pinouts, torque specs, fluid capacities, and ASRA labor times. Can run standalone or linked directly inside an existing XENTRY installation.",
      ru: "Полная офлайн-установка WIS/ASRA 11.2022 для Mercedes-Benz, Maybach и smart. Содержит руководства по ремонту, электросхемы, распиновки, моменты затяжки, заправочные объёмы и нормо-часы ASRA. Работает автономно или в связке с установленным XENTRY.",
    },
    delivery: {
      en: "Remote via AnyDesk / TeamViewer",
      ru: "Удалённо через AnyDesk / TeamViewer",
    },
    interfaces: [
      "Not required (PC only)",
    ],
    protocols: [
      "Offline database",
      "VIN / FIN lookup",
    ],
    os: {
      en: "Windows 10 / 11 x64 (Pro or LTSC)",
      ru: "Windows 10 / 11 x64 (Pro или LTSC)",
    },
    hardware: {
      en: "Core i3 / i5, 8 GB RAM min",
      ru: "Core i3 / i5, от 8 ГБ ОЗУ",
    },
    disk: {
      en: "45 GB free on SSD",
      ru: "45 ГБ свободно на SSD",
    },
    internet: {
      en: "20 Mbit/s+, stable",
      ru: "от 20 Мбит/с, стабильный",
    },
    power: {
      en: "Laptop on AC power",
      ru: "Ноутбук от сети",
    },
    included: [
      {
        en: "WIS/ASRA 2022.11 offline database installation",
        ru: "Установка офлайн-базы WIS/ASRA 2022.11",
      },
      {
        en: "Offline activation and local server setup",
        ru: "Офлайн-активация и настройка локального сервера",
      },
      {
        en: "Link to existing XENTRY installation (if present)",
        ru: "Интеграция с установленным XENTRY (при наличии)",
      },
      {
        en: "Language setup and VIN lookup verification",
        ru: "Настройка языка и проверка поиска по VIN",
      },
    ],
    excluded: [
      {
        en: "EPC parts catalog (separate setup)",
        ru: "Каталог запчастей EPC (отдельная установка)",
      },
      {
        en: "XENTRY / DAS installation (see KT-101)",
        ru: "Установка XENTRY / DAS (см. KT-101)",
      },
      {
        en: "Online Daimler portal access",
        ru: "Онлайн-доступ к порталу Daimler",
      },
    ],
  },
  {
    no: "KT-103",
    slug: "starfinder-2023-12-sdmedia",
    category: "oem-software",
    imageSrc: "/product-elements-3/main-3.jpg",
    gallery: [
      "/product-elements-3/photo_5229240129220716417_y.jpg",
      "/product-elements-3/photo_5229240129220716403_y.jpg",
      "/product-elements-3/photo_5229240129220716408_y.jpg",
      "/product-elements-3/photo_5229240129220716411_y.jpg",
    ],
    price: { amount: 15, from: false },
    duration: { min: 1, max: 1.5 },
    title: {
      en: "StarFinder 2023.12 + SDMedia",
      ru: "StarFinder 2023.12 + SDMedia",
    },
    subtitle: {
      en: "Offline wiring diagrams, pinouts, component locations and SDMedia repair videos",
      ru: "Офлайн-электросхемы, распиновки, расположение узлов и видеоинструкции SDMedia",
    },
    summary: {
      en: "Remote installation of Mercedes-Benz StarFinder 2023.12 (WebETM) bundled with the SDMedia offline video and repair guide library.",
      ru: "Удалённая установка Mercedes-Benz StarFinder 2023.12 (WebETM) в комплекте с офлайн-библиотекой видео и руководств SDMedia.",
    },
    description: {
      en: "Offline setup of StarFinder 2023.12 (WebETM) and SDMedia for Mercedes-Benz chassis. Provides interactive wiring diagrams, connector pinouts, fuse/relay charts, component location photos, and SDMedia step-by-step repair and diagnostic videos. Runs via a standalone launcher without legacy Internet Explorer dependencies.",
      ru: "Офлайн-установка StarFinder 2023.12 (WebETM) и SDMedia для моделей Mercedes-Benz. Содержит интерактивные электросхемы, распиновки разъёмов, таблицы предохранителей и реле, фото расположения узлов, а также обучающие и ремонтные видеоинструкции SDMedia. Запускается через автономную оболочку без устаревшего Internet Explorer.",
    },
    delivery: {
      en: "Remote via AnyDesk / TeamViewer",
      ru: "Удалённо через AnyDesk / TeamViewer",
    },
    interfaces: [
      "Not required (PC only)",
    ],
    protocols: [
      "Offline WebETM",
      "SDMedia library",
      "Chassis / Model selection",
    ],
    os: {
      en: "Windows 10 / 11 x64 (Pro or LTSC)",
      ru: "Windows 10 / 11 x64 (Pro или LTSC)",
    },
    hardware: {
      en: "Core i3 / i5, 4 GB RAM min",
      ru: "Core i3 / i5, от 4 ГБ ОЗУ",
    },
    disk: {
      en: "45 GB free on SSD",
      ru: "45 ГБ свободно на SSD",
    },
    internet: {
      en: "20 Mbit/s+, stable",
      ru: "от 20 Мбит/с, стабильный",
    },
    power: {
      en: "Laptop on AC power",
      ru: "Ноутбук от сети",
    },
    included: [
      {
        en: "StarFinder 2023.12 (WebETM) offline database installation",
        ru: "Установка офлайн-базы StarFinder 2023.12 (WebETM)",
      },
      {
        en: "SDMedia offline video and guide library setup",
        ru: "Установка офлайн-библиотеки видео и инструкций SDMedia",
      },
      {
        en: "Standalone viewer, codecs and shortcut configuration",
        ru: "Настройка автономного просмотрщика, кодеков и ярлыков",
      },
      {
        en: "Wiring diagram, pinout and SDMedia playback check",
        ru: "Проверка открытия электросхем, распиновок и видео SDMedia",
      },
    ],
    excluded: [
      {
        en: "Frames that are newer than 2023",
        ru: "Кузовы новее 2023 года",
      },
      {
        en: "Any other languages than english",
        ru: "Другие языки помимо Английского",
      },
    ],
  },
  {
    no: "KT-104",
    slug: "bmw-ista-plus-2026-10",
    category: "oem-software",
    imageSrc: "/product-elements-4/main-4.png",
    gallery: [
      "/product-elements-4/photo_5229240129220716603_y.jpg",
      "/product-elements-4/photo_5229240129220716601_y.jpg",
      "/product-elements-4/photo_5229240129220716555_y.jpg",
      "/product-elements-4/photo_5229240129220716512_y.jpg",
    ],
    price: { amount: 20, from: false },
    duration: { min: 1, max: 1.5 },
    title: {
      en: "BMW ISTA+ 2026.10",
      ru: "BMW ISTA+ 2026.10",
    },
    subtitle: {
      en: "Diagnostics-only setup",
      ru: "Только диагностика",
    },
    summary: {
      en: "Remote installation of BMW ISTA+ 2026.10 for diagnostics and service functions without programming data (no SDP). Includes English only by default; additional languages are available via us on request.",
      ru: "Удалённая установка BMW ISTA+ 2026.10 для диагностики и сервисных функций без программирования (без SDP). В базе идёт только английский язык, установка дополнительных языков доступна через нас.",
    },
    description: {
      en: "Clean remote installation of BMW ISTA+ 2026.10 (BLP diagnostics-only build, without SDP flashing databases) for BMW, MINI, and Rolls-Royce. Configured for ENET, ICOM, K+DCAN, or J2534 interfaces. Default setup includes English only; extra language packs can be installed through us upon request.",
      ru: "Чистая удалённая установка BMW ISTA+ 2026.10 (версия только для диагностики с BLP, без баз программирования SDP) для BMW, MINI и Rolls-Royce. Настраивается под ENET, ICOM, K+DCAN или J2534. По умолчанию ставится только английский язык — при необходимости установим дополнительные языки через нас.",
    },
    delivery: {
      en: "Remote via AnyDesk / TeamViewer",
      ru: "Удалённо через AnyDesk / TeamViewer",
    },
    interfaces: [
      "BMW ICOM / ICOM Next",
      "ENET Cable",
      "K+DCAN",
      "J2534 Pass-Thru",
    ],
    protocols: [
      "DoIP / Ethernet (ENET)",
      "D-CAN / K-Line",
      "SAE J2534-1",
    ],
    os: {
      en: "Windows 10 / 11 x64 (Pro or LTSC)",
      ru: "Windows 10 / 11 x64 (Pro или LTSC)",
    },
    hardware: {
      en: "Core i5 / Ryzen 5, 8 GB RAM min",
      ru: "Core i5 / Ryzen 5, от 8 ГБ ОЗУ",
    },
    disk: {
      en: "110 GB free on SSD",
      ru: "110 ГБ свободно на SSD",
    },
    internet: {
      en: "20 Mbit/s+, stable",
      ru: "от 20 Мбит/с, стабильный",
    },
    power: {
      en: "Laptop on AC power",
      ru: "Ноутбук от сети",
    },
    included: [
      {
        en: "BMW ISTA+ 2026.10 diagnostics-only installation (BLP, no SDP)",
        ru: "Установка BMW ISTA+ 2026.10 только для диагностики (BLP, без SDP)",
      },
      {
        en: "English language database (extra languages available via us)",
        ru: "Английская база данных (доп. языки доступны через нас)",
      },
      {
        en: "EDIABAS and ENET / ICOM / K+DCAN / J2534 interface setup",
        ru: "Настройка EDIABAS и адаптера ENET / ICOM / K+DCAN / J2534",
      },
      {
        en: "Application launch and VIN readout verification",
        ru: "Проверка запуска программы и чтения VIN",
      },
    ],
    excluded: [
      {
        en: "ECU programming / flashing databases (SDP / PSdZData)",
        ru: "Базы программирования и прошивки ЭБУ (SDP / PSdZData)",
      },
      {
        en: "Additional languages unless requested separately",
        ru: "Дополнительные языки (устанавливаются отдельно через нас)",
      },
      {
        en: "E-Sys coding setup or VCI hardware repair",
        ru: "Настройка E-Sys и ремонт адаптеров",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Case-insensitive match on title, subtitle (both languages), service number, interfaces and protocols. */
export function matchesQuery(service: Service, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    service.no,
    service.no.replace("-", ""),
    service.title.en,
    service.title.ru,
    service.subtitle.en,
    service.subtitle.ru,
    ...service.interfaces,
    ...service.protocols,
  ]
    .join(" \u0000 ")
    .toLowerCase();
  return q.split(/\s+/).every((token) => haystack.includes(token));
}
