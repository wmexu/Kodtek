"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";
import { ChevronRight, List } from "lucide-react";
import type { Service } from "@/data/services";
import { useI18n } from "@/lib/i18n";
import { serif } from "@/lib/typography";

const cardActionBtn =
  "cursor-pointer rounded-none shadow-none bg-white border border-[#D4D4D4] hover:bg-[#EAEAEA] text-[#141414] transition-colors duration-150";

const TAP_MOVE_THRESHOLD_PX = 10;

export function ServiceCard({
  service,
  onQuickSpecs,
  isTouchActive = false,
  onTouchActivate,
}: {
  service: Service;
  onQuickSpecs: (service: Service) => void;
  isTouchActive?: boolean;
  onTouchActivate?: (serviceNo: string, mode: "toggle" | "activate") => void;
}) {
  const { t, l, formatPrice } = useI18n();
  const title = l(service.title);
  const imageSrc = service.imageSrc?.trim();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    touchStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerCancel = () => {
    touchStartRef.current = null;
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" || !onTouchActivate) return;
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;

    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved > TAP_MOVE_THRESHOLD_PX) return;

    const target = event.target as HTMLElement | null;
    const hitInteractive = Boolean(target?.closest("a, button"));
    onTouchActivate(service.no, hitInteractive ? "activate" : "toggle");
  };

  return (
    <article
      data-service-card={service.no}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-none border-0 bg-[#F8F8F8] p-5 shadow-none"
    >
      <div>
        {imageSrc && (
          <Link
            href={`/service/${service.slug}`}
            aria-label={title}
            className="mb-4 flex aspect-[4/3] w-full cursor-pointer items-center justify-center p-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              className="max-h-full max-w-full object-contain mix-blend-multiply"
            />
          </Link>
        )}

        <h2
          className={`${serif} text-[19px] leading-[1.2] text-[#141414]`}
          title={title}
        >
          <Link
            href={`/service/${service.slug}`}
            className="cursor-pointer hover:underline hover:decoration-1 hover:underline-offset-4"
          >
            {title}
          </Link>
        </h2>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <p className="font-sans text-[12px] font-normal tabular-nums text-[#666666]">
            {t("card.serviceNo")}: {service.no}
          </p>
          <p className="shrink-0 font-sans text-[13px] font-semibold tabular-nums text-[#141414]">
            {formatPrice(service.price)}
          </p>
        </div>

        <p className="mt-3 line-clamp-2 font-sans text-[13px] leading-[1.45] text-[#555555]">
          {l(service.subtitle)}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#E6E6E6] pt-4">
        <button
          type="button"
          onClick={() => onQuickSpecs(service)}
          aria-label={`${t("card.quickSpecs")}: ${service.no}`}
          title={t("card.quickSpecs")}
          className={`${cardActionBtn} flex h-[38px] w-[38px] items-center justify-center text-[#333333]`}
        >
          <List size={17} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <Link
          href={`/service/${service.slug}`}
          aria-label={`${t("card.show")}: ${title}`}
          className={`${cardActionBtn} inline-flex h-[38px] items-center gap-1.5 px-4 font-sans text-[13.5px] font-semibold`}
        >
          <ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
          {t("card.show")}
        </Link>
      </div>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#006EC7] transition-[width] duration-300 ease-out [@media(hover:hover)]:group-hover:w-full ${
          isTouchActive ? "w-full" : "w-0"
        }`}
      />
    </article>
  );
}
