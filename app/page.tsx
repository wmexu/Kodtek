"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import {
  CATEGORY_IDS,
  matchesQuery,
  services,
  type CategoryFilter,
  type Service,
} from "@/data/services";
import { useCatalog } from "@/lib/catalog-state";
import { telegramUrl } from "@/lib/config";
import { useI18n, type DictKey } from "@/lib/i18n";
import { btnSecondary, serif } from "@/lib/typography";
import { ServiceCard } from "@/components/ServiceCard";
import { QuickSpecsDrawer } from "@/components/QuickSpecsDrawer";

const CATEGORY_TABS: Array<{ id: CategoryFilter; key: DictKey }> = [
  { id: "all", key: "cat.all" },
  ...CATEGORY_IDS.map((id) => ({ id, key: `cat.${id}` as DictKey })),
];

const BAND_SUBTITLE = {
  en: "Worldwide remote installation of diagnostic software via AnyDesk, TeamViewer, RustDesk",
  ru: "Удалённая установка диагностического ПО по всему миру через AnyDesk, TeamViewer, RustDesk",
} as const;

const PROMO_COPY = {
  en: {
    title: "Stand as a Pro. Scan Auto Like a Senior.",
    desc: "Take a look around our catalog. We're always here to prepare your device for diagnostics.",
    cta: "Get a consult",
  },
  ru: {
    title: "Работайте как профи. Диагностируйте на уровне мастера.",
    desc: "Изучите наш каталог. Мы всегда на связи, чтобы подготовить ваш ноутбук и оборудование к диагностике.",
    cta: "Получить консультацию",
  },
} as const;

export default function HomePage() {
  const { locale, t, formatCount } = useI18n();
  const { query, category, setCategory, reset } = useCatalog();
  const [drawerService, setDrawerService] = useState<Service | null>(null);
  const [touchCardNo, setTouchCardNo] = useState<string | null>(null);

  // Clear mobile active card bar only on a genuine tap outside a card (not during scrolling).
  useEffect(() => {
    if (!touchCardNo) return;
    let start: { x: number; y: number } | null = null;
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      start = { x: event.clientX, y: event.clientY };
    };
    const onCancel = () => {
      start = null;
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || !start) return;
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
      start = null;
      if (moved > 10) return;
      const target = event.target as HTMLElement | null;
      if (!target?.closest("[data-service-card]")) {
        setTouchCardNo(null);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onCancel);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onCancel);
    };
  }, [touchCardNo]);

  useEffect(() => {
    document.title =
      locale === "ru"
        ? "Kodtek | Удалённая установка диагностического ПО"
        : "Kodtek | Remote Diagnostic Software Installation";
  }, [locale]);

  // Keep scrollbar space reserved so switching tabs never shifts the layout horizontally.
  useEffect(() => {
    const html = document.documentElement;
    const prevGutter = html.style.scrollbarGutter;
    const prevOverflowY = html.style.overflowY;
    html.style.scrollbarGutter = "stable";
    html.style.overflowY = "scroll";
    return () => {
      html.style.scrollbarGutter = prevGutter;
      html.style.overflowY = prevOverflowY;
    };
  }, []);

  const filtered = useMemo(() => {
    return services.filter((service) => {
      if (category !== "all" && service.category !== category) return false;
      return matchesQuery(service, query);
    });
  }, [category, query]);

  const promo = PROMO_COPY[locale];

  return (
    <div>
      {/* Compact dark corporate band */}
      <section className="w-full rounded-none border-b border-[#222222] bg-[#111111] py-6 text-white shadow-none">
        <div className="mx-auto max-w-[1380px] px-6">
          <h1 className={`${serif} text-[28px] leading-[1.2] text-white`}>
            {t("catalog.title")}
          </h1>
          <p className="mt-1 font-sans text-[13px] font-normal text-[#A3A3A3]">
            {BAND_SUBTITLE[locale]}
          </p>
        </div>
      </section>

      {/* Catalog tabs & grid */}
      <div className="mx-auto max-w-[1380px] px-6 pt-7">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#E5E5E5]">
          <div
            role="tablist"
            aria-label={t("catalog.categories")}
            className="flex flex-wrap gap-6"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`-mb-px cursor-pointer rounded-none border-b-2 pb-3 font-sans text-[13px] shadow-none transition-colors duration-150 ${
                    active
                      ? "border-[#141414] font-medium text-[#141414]"
                      : "border-transparent font-medium text-[#666666] hover:text-[#141414]"
                  }`}
                >
                  {t(tab.key)}
                </button>
              );
            })}
          </div>

          <span className="shrink-0 pb-3 font-sans text-[12px] font-normal tabular-nums text-[#666666]">
            {formatCount(filtered.length)}
          </span>
        </div>

        <div className="min-h-[380px]">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((service) => (
                <ServiceCard
                  key={service.no}
                  service={service}
                  onQuickSpecs={setDrawerService}
                  isTouchActive={touchCardNo === service.no}
                  onTouchActivate={(no, mode) =>
                    setTouchCardNo((prev) =>
                      mode === "activate" ? no : prev === no ? null : no,
                    )
                  }
                />
              ))}
            </div>
          ) : (
            <div className="rounded-none border border-[#E5E5E5] bg-[#F8F8F8] px-6 py-12 text-center shadow-none">
              <p className="font-sans text-[14px] text-[#444444]">
                {query.trim()
                  ? t("catalog.empty", { q: query.trim() })
                  : t("catalog.emptyCategory")}
              </p>
              <button
                type="button"
                onClick={reset}
                className={`${btnSecondary} mt-4 inline-flex h-9 cursor-pointer items-center px-4 font-sans text-[13px] font-medium`}
              >
                {t("catalog.reset")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Full-bleed 50/50 editorial feature banner with responsive height cap & focal crop */}
      <section className="mt-14 grid w-full grid-cols-1 rounded-none border-t border-b border-[#E5E5E5] bg-[#F8F8F8] shadow-none lg:h-[clamp(300px,25vw,400px)] lg:grid-cols-2">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111111] sm:aspect-[21/9] lg:aspect-auto lg:h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/advertise-block-1/Advertise1.avif"
            alt={promo.title}
            className="absolute inset-0 h-full w-full object-cover object-[42%_38%]"
          />
        </div>

        <div className="flex flex-col justify-center bg-[#F8F8F8] px-6 py-9 sm:px-12 lg:h-full lg:px-14 lg:py-8 xl:px-20">
          <h2
            className={`${serif} max-w-[520px] text-[26px] leading-[1.2] text-[#141414] sm:text-[30px]`}
          >
            {promo.title}
          </h2>
          <p className="mt-3 max-w-[460px] font-sans text-[13.5px] leading-[1.55] text-[#444444]">
            {promo.desc}
          </p>
          <div className="mt-6">
            <a
              href={telegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-none bg-[#006EC7] px-5 font-sans text-[13px] font-semibold text-white shadow-none transition-colors duration-150 hover:bg-[#005AA3]"
            >
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
              {promo.cta}
            </a>
          </div>
        </div>
      </section>

      <QuickSpecsDrawer
        service={drawerService}
        onClose={() => setDrawerService(null)}
      />
    </div>
  );
}
