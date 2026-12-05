"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { getLocalizedCountryName } from "@/lib/currency";
import { useI18n } from "@/lib/i18n";

const APPEAR_DELAY_MS = 1000;
const FADE_DURATION_MS = 400;

export function RegionCurrencyPrompt() {
  const {
    locale,
    t,
    detectedRegion,
    regionPromptOpen,
    setCurrency,
    acceptDetectedCurrency,
    dismissRegionPrompt,
  } = useI18n();

  const [remember, setRemember] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  // Wait 1 second after entering the site, then mount and fade in over 400ms.
  useEffect(() => {
    if (!regionPromptOpen || !detectedRegion) return;

    let rafId = 0;
    const showTimer = window.setTimeout(() => {
      setReady(true);
      rafId = window.requestAnimationFrame(() => {
        setVisible(true);
      });
    }, APPEAR_DELAY_MS);

    return () => {
      window.clearTimeout(showTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [regionPromptOpen, detectedRegion]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  if (!detectedRegion || !ready || (!regionPromptOpen && !closing)) {
    return null;
  }

  const country = getLocalizedCountryName(
    detectedRegion.countryCode,
    locale,
    detectedRegion.englishName,
  );
  const currency = detectedRegion.currency;

  const fadeOutThen = (action: () => void) => {
    if (closing) return;
    setClosing(true);
    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      action();
      setReady(false);
      setClosing(false);
      closeTimerRef.current = null;
    }, FADE_DURATION_MS);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-5 bottom-5 z-40 w-[calc(100vw-2.5rem)] max-w-[380px] rounded-none border border-[#141414] border-t-2 border-t-[#006EC7] bg-white p-5 shadow-none transition-opacity duration-[400ms] ease-out ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-sans text-[13px] font-semibold leading-[1.35] text-[#141414]">
          {t("region.detected", { country })}
        </p>
        <button
          type="button"
          onClick={() => fadeOutThen(() => dismissRegionPrompt(remember))}
          aria-label={t("drawer.close")}
          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-none text-[#666666] shadow-none transition-colors duration-150 hover:text-[#141414]"
        >
          <X size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-1.5 font-sans text-[13px] leading-[1.45] text-[#555555]">
        {t("region.convertPrompt", { currency })}
      </p>

      <label className="mt-3 inline-flex cursor-pointer select-none items-center gap-2 font-sans text-[12px] text-[#555555]">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-none border shadow-none transition-colors duration-150 peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#141414] ${
            remember
              ? "border-[#006EC7] bg-[#006EC7] text-white"
              : "border-[#BBBBBB] bg-white text-transparent hover:border-[#141414]"
          }`}
        >
          <Check size={10} strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="transition-colors duration-150 hover:text-[#141414]">
          {t("region.remember")}
        </span>
      </label>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => fadeOutThen(() => acceptDetectedCurrency(remember))}
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-none bg-[#006EC7] px-4 font-sans text-[12.5px] font-semibold text-white shadow-none transition-colors duration-150 hover:bg-[#005AA3]"
        >
          {t("region.accept", { currency })}
        </button>
        <button
          type="button"
          onClick={() => fadeOutThen(() => setCurrency("EUR", remember))}
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-none border border-[#D4D4D4] bg-white px-4 font-sans text-[12.5px] font-medium text-[#141414] shadow-none transition-colors duration-150 hover:bg-[#EAEAEA]"
        >
          {t("region.keepEur")}
        </button>
      </div>
    </div>
  );
}
