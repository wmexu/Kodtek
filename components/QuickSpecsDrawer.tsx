"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";
import { REMOTE_TOOLS, type Service } from "@/data/services";
import { useI18n } from "@/lib/i18n";
import { btnSecondary, serif } from "@/lib/typography";

export function QuickSpecsDrawer({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  const { t, l, formatPrice, formatDuration } = useI18n();

  useEffect(() => {
    if (!service) return;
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
  }, [service, onClose]);

  if (!service) return null;

  const title = l(service.title);
  const rows: Array<{ label: string; value: string; tabular?: boolean }> = [
    { label: t("spec.delivery"), value: l(service.delivery) },
    {
      label: t("spec.interfaces"),
      value: service.interfaces.length > 0 ? service.interfaces.join(", ") : t("spec.notRequired"),
    },
    { label: t("spec.remoteTool"), value: REMOTE_TOOLS.join(" / ") },
    { label: t("spec.os"), value: l(service.os) },
    { label: t("spec.duration"), value: formatDuration(service.duration), tabular: true },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end rounded-none shadow-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-specs-title"
    >
      {/* Backdrop */}
      <div
        className="kt-backdrop fixed inset-0 bg-black/20"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside className="kt-drawer relative z-10 flex h-full w-full max-w-[460px] flex-col justify-between overflow-y-auto rounded-none border-l border-[#E5E5E5] bg-white shadow-none">
        <div>
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-4">
            <span className="font-sans text-[12px] font-normal tabular-nums text-[#666666]">
              {t("card.serviceNo")}: {service.no}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("drawer.close")}
              className="flex h-8 w-8 items-center justify-center rounded-none border border-transparent text-[#444444] shadow-none transition-colors duration-150 hover:border-[#D4D4D4] hover:text-[#141414]"
            >
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="p-6">
            {service.imageSrc?.trim() && (
              <div className="mb-6 flex aspect-[4/3] w-full items-center justify-center rounded-none bg-[#F8F8F8] p-5 shadow-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.imageSrc.trim()}
                  alt={title}
                  className="max-h-full max-w-full object-contain mix-blend-multiply"
                />
              </div>
            )}

            <h2
              id="quick-specs-title"
              className={`${serif} text-[24px] leading-[1.2] text-[#141414]`}
            >
              {title}
            </h2>

            <p className="mt-2 font-sans text-[12px] font-normal tabular-nums text-[#666666]">
              {t("card.serviceNo")}: {service.no}
            </p>
            <p className="mt-1.5 font-sans text-[16px] font-semibold tabular-nums text-[#141414]">
              {formatPrice(service.price)}
            </p>

            <p className="mt-4 font-sans text-[13px] leading-[1.6] text-[#444444]">
              {l(service.summary)}
            </p>

            {/* Hairline specification table */}
            <dl className="mt-6 border-t border-[#E5E5E5] tabular-nums">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-12 gap-3 border-b border-[#E5E5E5] py-2.5 text-[12px]"
                >
                  <dt className="col-span-5 font-sans font-normal text-[#666666]">
                    {row.label}
                  </dt>
                  <dd
                    className={`col-span-7 font-sans text-[#141414] ${
                      row.tabular ? "tabular-nums" : ""
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom action */}
        <div className="border-t border-[#E5E5E5] bg-white px-6 py-4">
          <Link
            href={`/service/${service.slug}`}
            onClick={onClose}
            className={`${btnSecondary} inline-flex h-10 w-full items-center justify-center gap-1.5 px-4 font-sans text-[13px] font-semibold`}
          >
            <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
            {t("drawer.showFull")}
          </Link>
        </div>
      </aside>
    </div>
  );
}
