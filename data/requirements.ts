import type { Localized } from "@/lib/i18n";

export interface RequirementRow {
  label: Localized;
  value: Localized;
}

export interface RequirementSection {
  id: string;
  title: Localized;
  note?: Localized;
  rows: RequirementRow[];
}

const same = (s: string): Localized => ({ en: s, ru: s });

export const requirementSections: RequirementSection[] = [
  {
    id: "windows",
    title: { en: "Windows workstation", ru: "Рабочая станция Windows" },
    note: {
      en: "The laptop that stays connected to the vehicle. A dedicated diagnostic machine is strongly preferred.",
      ru: "Ноутбук, который остаётся подключённым к автомобилю. Желательно отдельная диагностическая машина.",
    },
    rows: [
      {
        label: { en: "Operating system", ru: "Операционная система" },
        value: {
          en: "Windows 10 / 11 x64, 21H2 or newer. LTSC 2019 / 2021 accepted.",
          ru: "Windows 10 / 11 x64, версия 21H2 и новее. LTSC 2019 / 2021 подходят.",
        },
      },
      {
        label: { en: "Architecture", ru: "Разрядность" },
        value: {
          en: "64-bit only. 32-bit and ARM builds are not supported.",
          ru: "Только 64-бит. 32-битные и ARM-сборки не поддерживаются.",
        },
      },
      {
        label: { en: "CPU / RAM", ru: "Процессор / ОЗУ" },
        value: {
          en: "Core i5 / Ryzen 5 or better, 8 GB RAM minimum, 16 GB recommended.",
          ru: "Core i5 / Ryzen 5 и выше, ОЗУ от 8 ГБ, рекомендуется 16 ГБ.",
        },
      },
      {
        label: { en: "Storage", ru: "Накопитель" },
        value: {
          en: "SSD with the free space stated on the service page.",
          ru: "SSD со свободным местом, указанным на странице услуги.",
        },
      },
      {
        label: { en: "User account", ru: "Учётная запись" },
        value: {
          en: "Local administrator rights for the duration of the session.",
          ru: "Права локального администратора на время сессии.",
        },
      },
      {
        label: { en: "Antivirus", ru: "Антивирус" },
        value: {
          en: "Real-time protection paused, or exclusions added for C:\\ProgramData and the installation directory.",
          ru: "Защита в реальном времени приостановлена или добавлены исключения для C:\\ProgramData и каталога установки.",
        },
      },
      {
        label: { en: "Windows Update", ru: "Обновления Windows" },
        value: {
          en: "Paused for 7 days before and after the job.",
          ru: "Приостановлены на 7 дней до и после работ.",
        },
      },
      {
        label: { en: "Power plan", ru: "Схема питания" },
        value: {
          en: "Mains power, sleep and hibernation disabled, USB selective suspend off.",
          ru: "Питание от сети, сон и гибернация отключены, выборочная приостановка USB выключена.",
        },
      },
    ],
  },
  {
    id: "internet",
    title: { en: "Internet connection", ru: "Интернет-соединение" },
    note: {
      en: "A dropped connection during flashing is the most common cause of a failed job. Plan for a stable line.",
      ru: "Обрыв связи во время прошивки — самая частая причина неудачной работы. Обеспечьте стабильный канал.",
    },
    rows: [
      {
        label: { en: "Bandwidth", ru: "Скорость" },
        value: {
          en: "10 Mbit/s up and down.",
          ru: "10 Мбит/с в обе стороны.",
        },
      },
      {
        label: { en: "Connection type", ru: "Тип подключения" },
        value: {
          en: "Wired Ethernet preferred. Stable Wi-Fi is required while master does the stream installation.",
          ru: "Желательно кабель. Во время потоковой установки специалистом требуется стабильный Wi-Fi.",
        },
      },
      {
        label: { en: "VPN / proxy", ru: "VPN / прокси" },
        value: {
          en: "Disabled during the session unless your network requires it.",
          ru: "Отключены на время сессии, если этого не требует ваша сеть.",
        },
      },
    ],
  },
  {
    id: "power",
    title: { en: "External power for programming", ru: "Внешнее питание при программировании" },
    note: {
      en: "Mandatory for coding and flashing. Sessions are not started without it.",
      ru: "Обязательно для кодирования и прошивки. Без него сессия не начинается.",
    },
    rows: [
      {
        label: { en: "Supply type", ru: "Тип источника" },
        value: {
          en: "Stabilised power supply / battery support unit. A standard charger is not sufficient.",
          ru: "Стабилизированный источник / блок поддержки АКБ. Обычного зарядного устройства недостаточно.",
        },
      },
      {
        label: { en: "Output voltage", ru: "Выходное напряжение" },
        value: { en: "13.5–14.2 V, constant.", ru: "13,5–14,2 В, постоянное." },
      },
      {
        label: { en: "Output current", ru: "Выходной ток" },
        value: {
          en: "Min. 50 A for coding; min. 70 A for flashing and DoIP vehicles.",
          ru: "От 50 А для кодирования; от 70 А для прошивки и автомобилей с DoIP.",
        },
      },
      {
        label: { en: "Battery condition", ru: "Состояние АКБ" },
        value: {
          en: "Fully charged before the session, open-circuit voltage above 12.4 V.",
          ru: "Полностью заряжена до сессии, напряжение покоя выше 12,4 В.",
        },
      },
      {
        label: { en: "Electrical consumers", ru: "Потребители" },
        value: {
          en: "Lights, climate control, seat heating and infotainment off; doors closed.",
          ru: "Свет, климат, обогрев сидений и мультимедиа выключены; двери закрыты.",
        },
      },
      {
        label: { en: "Key / ignition", ru: "Ключ / зажигание" },
        value: {
          en: "Key inside the vehicle; ignition state as instructed during the session.",
          ru: "Ключ в салоне; положение зажигания — по указанию во время сессии.",
        },
      },
    ],
  },
  {
    id: "interfaces",
    title: { en: "Supported interfaces", ru: "Поддерживаемые адаптеры" },
    note: {
      en: "Clones are accepted if the driver registers correctly. Hardware faults are diagnosed, not repaired.",
      ru: "Клоны подходят, если драйвер корректно регистрируется. Аппаратные неисправности диагностируются, но не ремонтируются.",
    },
    rows: [
      {
        label: same("DoIP / ENET"),
        value: {
          en: "ISO 13400 Ethernet diagnostics via OBD-Ethernet cable or DoIP VCI.",
          ru: "Диагностика по Ethernet ISO 13400 через OBD-Ethernet кабель или DoIP-адаптер.",
        },
      },
      {
        label: same("SD Connect C4 / C5"),
        value: {
          en: "Multiplexer in LAN or Wi-Fi mode with current firmware.",
          ru: "Мультиплексор в режиме LAN или Wi-Fi с актуальной прошивкой.",
        },
      },
      {
        label: same("VXDIAG VCX"),
        value: {
          en: "VCX Nano, VCX SE and VCX Plus families with current VX Manager.",
          ru: "Семейства VCX Nano, VCX SE и VCX Plus с актуальным VX Manager.",
        },
      },
      {
        label: { en: "Other", ru: "Прочие" },
        value: {
          en: "Confirm compatibility in chat before booking.",
          ru: "Совместимость подтверждается в чате до записи.",
        },
      },
    ],
  },
  {
    id: "scheduling",
    title: { en: "Time zones and scheduling", ru: "Часовые пояса и запись" },
    note: {
      en: "Worldwide coverage. All times are agreed in writing before the session.",
      ru: "Работаем по всему миру. Время сессии согласуется письменно заранее.",
    },
    rows: [
      {
        label: { en: "Coverage", ru: "География" },
        value: {
          en: "Worldwide. Slots are agreed in the client's local time.",
          ru: "По всему миру. Время согласуется по местному времени клиента.",
        },
      },
      {
        label: { en: "Base time zone", ru: "Базовый часовой пояс" },
        value: same("UTC+5"),
      },
      {
        label: { en: "Standard hours", ru: "Стандартные часы" },
        value: { en: "Mon–Sat, 14:00–23:00 UTC+5.", ru: "Пн–Сб, 14:00–23:00 UTC+5." },
      },
      {
        label: { en: "Booking", ru: "Запись" },
        value: {
          en: "Via Telegram, WhatsApp or MHH Auto PM; usually confirmed within 24 h.",
          ru: "Через Telegram, WhatsApp или ЛС на MHH Auto; подтверждение обычно в течение 24 ч.",
        },
      },
      {
        label: { en: "Late start", ru: "Опоздание" },
        value: {
          en: "The slot is released after 15 minutes without a remote access ID.",
          ru: "Слот освобождается через 15 минут без ID удалённого доступа.",
        },
      },
      {
        label: { en: "Payment", ru: "Оплата" },
        value: {
          en: "Price, payment method and time are agreed in chat before the session starts.",
          ru: "Цена, способ оплаты и время согласуются в чате до начала сессии.",
        },
      },
      {
        label: { en: "Refund", ru: "Возврат" },
        value: {
          en: "Seller provides refund if the installation was unsuccessful.",
          ru: "Продавец оформляет возврат, если установка прошла неудачно.",
        },
      },
    ],
  },
];
