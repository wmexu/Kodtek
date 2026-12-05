"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Search, X } from "lucide-react";
import {
  COUNTRY_CURRENCIES,
  CURRENCIES,
  getLocalizedCountryName,
  resolveActiveCurrencyCountry,
  type CurrencyCode,
} from "@/lib/currency";
import { useI18n } from "@/lib/i18n";

export function CurrencyDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const {
    locale,
    currency,
    selectedCurrencyCountry,
    detectedCountryCode,
    setCurrency,
    t,
  } = useI18n();
  const [search, setSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeCountryCode = resolveActiveCurrencyCountry(
    currency,
    selectedCurrencyCountry,
    detectedCountryCode,
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Auto-focus search only on desktop/fine-pointer devices so mobile keyboards stay closed until tapped.
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      searchInputRef.current?.focus();
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const items = useMemo(() => {
    const mapped = COUNTRY_CURRENCIES.map((entry) => {
      const displayName = getLocalizedCountryName(
        entry.countryCode,
        locale,
        entry.englishName,
      );
      const meta = CURRENCIES[entry.currency];
      return { ...entry, displayName, meta };
    }).sort((a, b) => a.displayName.localeCompare(b.displayName, locale));

    const q = search.trim().toLowerCase();
    if (!q) return mapped;

    return mapped.filter((item) => {
      const haystack = [
        item.displayName,
        item.englishName,
        item.countryCode,
        item.currency,
        item.meta.name,
        item.meta.symbol,
        item.searchTerms ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [locale, search]);

  const handleSelect = (code: CurrencyCode, countryCode: string) => {
    setCurrency(code, true, countryCode);
    setSearch("");
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 rounded-none shadow-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="currency-drawer-title"
    >
      {/* Backdrop matching QuickSpecsDrawer */}
      <div
        className="kt-backdrop fixed inset-0 bg-black/20"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile bottom sheet (70vh) -> Desktop/tablet right drawer matching QuickSpecsDrawer */}
      <aside className="kt-picker-sheet fixed inset-x-0 bottom-0 z-10 flex h-[70vh] max-h-[70vh] w-full flex-col rounded-none border-t border-[#E5E5E5] bg-white shadow-none md:inset-y-0 md:right-0 md:bottom-auto md:left-auto md:h-full md:max-h-none md:max-w-[400px] md:border-t-0 md:border-l">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E5E5E5] px-6 py-4">
          <h2
            id="currency-drawer-title"
            className="font-sans text-[14px] font-semibold text-[#141414]"
          >
            {t("currency.selectTitle")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("drawer.close")}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-transparent text-[#444444] shadow-none transition-colors duration-150 hover:border-[#D4D4D4] hover:text-[#141414]"
          >
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Search input */}
        <div className="shrink-0 border-b border-[#E5E5E5] px-6 py-3">
          <div className="relative flex items-center">
            <Search
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none mr-2 shrink-0 text-[#666666]"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("currency.searchPh")}
              className="w-full rounded-none border-0 bg-transparent py-1 pr-6 font-sans text-[13px] text-[#141414] shadow-none outline-none placeholder:text-[#888888]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label={t("catalog.reset")}
                className="absolute right-0 flex h-5 w-5 cursor-pointer items-center justify-center rounded-none text-[#666666] shadow-none transition-colors duration-150 hover:text-[#141414]"
              >
                <X size={13} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable 1-country-per-line list */}
        <div className="flex-1 overflow-y-auto">
          {items.length > 0 ? (
            <ul className="divide-y divide-[#E5E5E5]">
              {items.map((item) => {
                const isActive = item.countryCode === activeCountryCode;
                return (
                  <li key={item.countryCode}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.currency, item.countryCode)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-none px-6 py-3 text-left shadow-none transition-colors duration-150 ${
                        isActive
                          ? "bg-[#F4F8FC] text-[#141414]"
                          : "bg-white text-[#141414] hover:bg-[#F8F8F8]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="relative inline-flex h-[15px] w-[20px] shrink-0 items-center justify-center overflow-hidden rounded-[2px]"
                        >
                          <span
                            className={`fi fi-${item.countryCode.toLowerCase()} block h-full w-full scale-[1.12] origin-center border-0 text-[15px]`}
                          />
                        </span>
                        <span className="truncate font-sans text-[13px] font-normal text-[#141414]">
                          {item.displayName}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2 font-sans text-[12px] tabular-nums">
                        <span
                          className={
                            isActive
                              ? "font-semibold text-[#006EC7]"
                              : "font-medium text-[#666666]"
                          }
                        >
                          {item.currency}
                        </span>
                        {isActive && (
                          <Check
                            size={13}
                            strokeWidth={2.25}
                            className="text-[#006EC7]"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-6 py-8 text-center font-sans text-[13px] text-[#666666]">
              {t("currency.empty")}
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
