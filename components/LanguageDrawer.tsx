"use client";

import { useEffect } from "react";
import { Check, X } from "lucide-react";
import { LANGUAGE_OPTIONS, useI18n, type Locale } from "@/lib/i18n";

export function LanguageDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale, setLocale, t } = useI18n();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleSelect = (next: Locale) => {
    setLocale(next);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 rounded-none shadow-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-drawer-title"
    >
      {/* Backdrop matching QuickSpecsDrawer */}
      <div
        className="kt-backdrop fixed inset-0 bg-black/20"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile bottom sheet sized tightly to the 8-language list (~3% scroll, zero empty space) -> Desktop/tablet right drawer */}
      <aside className="kt-picker-sheet fixed inset-x-0 bottom-0 z-10 flex h-auto max-h-[min(440px,70vh)] w-full flex-col rounded-none border-t border-[#E5E5E5] bg-white shadow-none md:inset-y-0 md:right-0 md:bottom-auto md:left-auto md:h-full md:max-h-none md:max-w-[360px] md:border-t-0 md:border-l">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E5E5E5] px-6 py-4">
          <h2
            id="language-drawer-title"
            className="font-sans text-[14px] font-semibold text-[#141414]"
          >
            {t("lang.selectTitle")}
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

        {/* Scrollable 1-language-per-line list */}
        <div className="flex-1 overflow-y-auto">
          <ul className="divide-y divide-[#E5E5E5]">
            {LANGUAGE_OPTIONS.map((option) => {
              const isActive = option.code === locale;
              return (
                <li key={option.code}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option.code)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-none px-6 py-3.5 text-left shadow-none transition-colors duration-150 ${
                      isActive
                        ? "bg-[#F4F8FC] text-[#141414]"
                        : "bg-white text-[#141414] hover:bg-[#F8F8F8]"
                    }`}
                  >
                    <span className="font-sans text-[13.5px] font-normal text-[#141414]">
                      {option.nativeName}
                    </span>

                    <span className="flex items-center gap-2 font-sans text-[12px] tracking-[0.06em]">
                      <span
                        className={
                          isActive
                            ? "font-semibold text-[#006EC7]"
                            : "font-medium text-[#666666]"
                        }
                      >
                        {option.shortLabel}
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
        </div>
      </aside>
    </div>
  );
}
