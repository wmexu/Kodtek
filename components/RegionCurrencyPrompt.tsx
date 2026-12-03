"use client";

import { X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function RegionCurrencyPrompt() {
  const {
    t,
    l,
    detectedRegion,
    regionPromptOpen,
    setCurrency,
    acceptDetectedCurrency,
    dismissRegionPrompt,
  } = useI18n();

  if (!regionPromptOpen || !detectedRegion) return null;

  const country = l(detectedRegion.countryName);
  const currency = detectedRegion.currency;

  return (
    <div
      role="status"
      aria-live="polite"
      className="kt-dialog fixed right-5 bottom-5 z-40 w-[calc(100vw-2.5rem)] max-w-[380px] rounded-none border border-[#141414] border-t-2 border-t-[#006EC7] bg-white p-5 shadow-none"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-sans text-[13px] font-semibold leading-[1.35] text-[#141414]">
          {t("region.detected", { country })}
        </p>
        <button
          type="button"
          onClick={dismissRegionPrompt}
          aria-label={t("drawer.close")}
          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-none text-[#666666] shadow-none transition-colors duration-150 hover:text-[#141414]"
        >
          <X size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-1.5 font-sans text-[13px] leading-[1.45] text-[#555555]">
        {t("region.convertPrompt", { currency })}
      </p>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={acceptDetectedCurrency}
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-none bg-[#006EC7] px-4 font-sans text-[12.5px] font-semibold text-white shadow-none transition-colors duration-150 hover:bg-[#005AA3]"
        >
          {t("region.accept", { currency })}
        </button>
        <button
          type="button"
          onClick={() => setCurrency("EUR")}
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-none border border-[#D4D4D4] bg-white px-4 font-sans text-[12.5px] font-medium text-[#141414] shadow-none transition-colors duration-150 hover:bg-[#EAEAEA]"
        >
          {t("region.keepEur")}
        </button>
      </div>
    </div>
  );
}
