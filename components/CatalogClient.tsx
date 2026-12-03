"use client";

import { useMemo, useState } from "react";
import {
  CATEGORY_IDS,
  matchesQuery,
  services,
  type CategoryFilter,
  type Service,
} from "@/data/services";
import { useCatalog } from "@/lib/catalog-state";
import { useI18n, type DictKey } from "@/lib/i18n";
import { btnSecondary, serif } from "@/lib/typography";
import { ServiceCard } from "@/components/ServiceCard";
import { QuickSpecsDrawer } from "@/components/QuickSpecsDrawer";

const CATEGORY_TABS: Array<{ id: CategoryFilter; key: DictKey }> = [
  { id: "all", key: "cat.all" },
  ...CATEGORY_IDS.map((id) => ({ id, key: `cat.${id}` as DictKey })),
];

export function CatalogClient() {
  const { t, formatCount } = useI18n();
  const { query, category, setCategory, reset } = useCatalog();
  const [drawerService, setDrawerService] = useState<Service | null>(null);

  const filtered = useMemo(() => {
    return services.filter((service) => {
      if (category !== "all" && service.category !== category) return false;
      return matchesQuery(service, query);
    });
  }, [category, query]);

  return (
    <div className="mx-auto max-w-[1380px] px-6">
      {/* Compact top bar */}
      <section className="pt-10 pb-6">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h1 className={`${serif} text-[32px] leading-[1.2] text-[#141414]`}>
            {t("catalog.title")}
          </h1>
          <span className="font-sans text-[13px] font-normal tabular-nums text-[#666666]">
            {formatCount(filtered.length)}
          </span>
        </div>
        <p className="mt-2 font-sans text-[13px] font-normal text-[#666666]">
          {t("catalog.operational")}
        </p>
      </section>

      {/* Hairline category tabs */}
      <div
        role="tablist"
        aria-label={t("catalog.categories")}
        className="mb-8 flex flex-wrap gap-6 border-b border-[#E5E5E5]"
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
              className={`rounded-none font-sans text-[13px] shadow-none transition-colors duration-150 ${
                active
                  ? "-mb-px border-b-2 border-[#141414] pb-2.5 font-medium text-[#141414]"
                  : "pb-2.5 font-normal text-[#666666] hover:text-[#141414]"
              }`}
            >
              {t(tab.key)}
            </button>
          );
        })}
      </div>

      {/* 4-column catalog grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((service) => (
            <ServiceCard
              key={service.no}
              service={service}
              onQuickSpecs={setDrawerService}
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
            className={`${btnSecondary} mt-4 inline-flex h-9 items-center px-4 font-sans text-[13px] font-medium`}
          >
            {t("catalog.reset")}
          </button>
        </div>
      )}

      <QuickSpecsDrawer
        service={drawerService}
        onClose={() => setDrawerService(null)}
      />
    </div>
  );
}
