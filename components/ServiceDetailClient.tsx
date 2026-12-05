"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { REMOTE_TOOLS, type Service } from "@/data/services";
import { useCatalog } from "@/lib/catalog-state";
import { telegramUrl } from "@/lib/config";
import { useI18n, type DictKey } from "@/lib/i18n";
import { btnPrimary, btnSecondary, serif } from "@/lib/typography";
import { RequestSessionModal } from "@/components/RequestSessionModal";

const SWIPE_THRESHOLD_PX = 40;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const DOUBLE_TAP_ZOOM = 2.25;

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

export function ServiceDetailClient({ service }: { service: Service }) {
  const router = useRouter();
  const { t, l, formatPrice, formatDuration } = useI18n();
  const { setCategory, setQuery } = useCatalog();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [useCrossfade, setUseCrossfade] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Lightbox zoom & pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const lightboxStageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(
    null,
  );
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressNextClickRef = useRef(false);

  const images = [
    service.imageSrc?.trim(),
    ...(service.gallery ?? []).map((src) => src.trim()),
  ].filter((src): src is string => Boolean(src));
  const activeImage = images[activeImageIdx] ?? images[0];

  const title = l(service.title);
  const categoryLabel = t(`cat.${service.category}` as DictKey);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  useEffect(() => {
    document.title = `Kodtek | ${title} (${service.no})`;
  }, [title, service.no]);

  // Ensure product page always opens at y = 0 on mobile even after Suspense resolution.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [service.slug]);

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    dragStartRef.current = null;
  };

  const clampPan = (x: number, y: number, scale: number, rect: DOMRect) => {
    if (scale <= 1) return { x: 0, y: 0 };
    const maxX = ((scale - 1) * rect.width) / 2;
    const maxY = ((scale - 1) * rect.height) / 2;
    return {
      x: clamp(x, -maxX, maxX),
      y: clamp(y, -maxY, maxY),
    };
  };

  const zoomAtPoint = (nextZoom: number, clientX: number, clientY: number) => {
    const stage = lightboxStageRef.current;
    const clampedZoom = clamp(Math.round(nextZoom * 100) / 100, MIN_ZOOM, MAX_ZOOM);
    if (!stage || clampedZoom <= 1) {
      resetZoom();
      return;
    }

    const rect = stage.getBoundingClientRect();
    const curZoom = zoomRef.current;
    const curPan = panRef.current;
    const offsetX = clientX - (rect.left + rect.width / 2);
    const offsetY = clientY - (rect.top + rect.height / 2);

    const ratio = clampedZoom / curZoom;
    const nextX = offsetX - (offsetX - curPan.x) * ratio;
    const nextY = offsetY - (offsetY - curPan.y) * ratio;

    setZoom(clampedZoom);
    setPan(clampPan(nextX, nextY, clampedZoom, rect));
  };

  // Lightbox body scroll lock, keyboard navigation & non-passive wheel zoom.
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
        resetZoom();
      } else if (event.key === "ArrowRight" && images.length > 1) {
        setUseCrossfade(false);
        resetZoom();
        setActiveImageIdx((prev) => (prev + 1) % images.length);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        setUseCrossfade(false);
        resetZoom();
        setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    const stage = lightboxStageRef.current;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.18 : 1 / 1.18;
      const next = zoomRef.current * factor;
      zoomAtPoint(next < 1.04 ? 1 : next, event.clientX, event.clientY);
    };

    window.addEventListener("keydown", onKeyDown);
    stage?.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      stage?.removeEventListener("wheel", onWheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxOpen, images.length]);

  const isTouchEnvironment = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  const selectImage = (index: number, crossfade: boolean) => {
    setUseCrossfade(crossfade);
    resetZoom();
    setActiveImageIdx(index);
  };

  const stepImage = (delta: 1 | -1, crossfade: boolean) => {
    if (images.length <= 1) return;
    setUseCrossfade(crossfade);
    resetZoom();
    setActiveImageIdx((prev) => (prev + delta + images.length) % images.length);
  };

  const openLightbox = () => {
    resetZoom();
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    resetZoom();
  };

  // Inline gallery touch swipe
  const handleInlineTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleInlineTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length === 0) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      suppressNextClickRef.current = true;
      stepImage(dx < 0 ? 1 : -1, true);
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 250);
    }
  };

  const handleMainImageClick = () => {
    if (suppressNextClickRef.current) return;
    openLightbox();
  };

  // Lightbox double-click zoom (PC)
  const handleLightboxDoubleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (zoomRef.current > 1) {
      resetZoom();
    } else {
      zoomAtPoint(DOUBLE_TAP_ZOOM, event.clientX, event.clientY);
    }
  };

  // Lightbox pointer pan when zoomed in (mouse & touch)
  const handleLightboxPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (zoomRef.current <= 1) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      panX: panRef.current.x,
      panY: panRef.current.y,
    };
  };

  const handleLightboxPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    const stage = lightboxStageRef.current;
    if (!start || !stage || zoomRef.current <= 1) return;
    const rect = stage.getBoundingClientRect();
    const nextX = start.panX + (event.clientX - start.x);
    const nextY = start.panY + (event.clientY - start.y);
    setPan(clampPan(nextX, nextY, zoomRef.current, rect));
  };

  const handleLightboxPointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  // Lightbox mobile touch: double-tap to zoom in/out, swipe left/right when zoom === 1
  const handleLightboxTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleLightboxTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length === 0) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const moved = Math.hypot(dx, dy);

    // Detect double-tap on touch screens
    if (moved < 12) {
      const now = Date.now();
      const prev = lastTapRef.current;
      if (
        prev &&
        now - prev.time < 320 &&
        Math.hypot(touch.clientX - prev.x, touch.clientY - prev.y) < 32
      ) {
        lastTapRef.current = null;
        if (zoomRef.current > 1) {
          resetZoom();
        } else {
          zoomAtPoint(DOUBLE_TAP_ZOOM, touch.clientX, touch.clientY);
        }
        return;
      }
      lastTapRef.current = { time: now, x: touch.clientX, y: touch.clientY };
      return;
    }

    // Swipe between photos only when not zoomed in
    if (
      zoomRef.current <= 1 &&
      Math.abs(dx) >= SWIPE_THRESHOLD_PX &&
      Math.abs(dx) > Math.abs(dy)
    ) {
      stepImage(dx < 0 ? 1 : -1, true);
    }
  };

  const handleCategoryClick = () => {
    setQuery("");
    setCategory(service.category);
    router.push("/");
  };

  const telegramMessage = t("detail.telegramText", {
    no: service.no,
    title,
  });

  const requirementRows: Array<{
    label: string;
    value: string;
    tabular?: boolean;
  }> = [
    { label: t("req.os"), value: l(service.os) },
    { label: t("req.hardware"), value: l(service.hardware), tabular: true },
    { label: t("req.disk"), value: l(service.disk), tabular: true },
    {
      label: t("req.interfaces"),
      value:
        service.interfaces.length > 0
          ? service.interfaces.join(" / ")
          : t("spec.notRequired"),
    },
    {
      label: t("req.protocols"),
      value:
        service.protocols.length > 0
          ? service.protocols.join(" · ")
          : t("spec.notRequired"),
    },
    { label: t("req.remote"), value: REMOTE_TOOLS.join(" / ") },
    { label: t("req.internet"), value: l(service.internet), tabular: true },
    { label: t("req.power"), value: l(service.power), tabular: true },
    {
      label: t("req.duration"),
      value: formatDuration(service.duration),
      tabular: true,
    },
  ];

  const steps: Array<{ n: string; titleKey: DictKey; bodyKey: DictKey }> = [
    { n: "1", titleKey: "step.1.title", bodyKey: "step.1.body" },
    { n: "2", titleKey: "step.2.title", bodyKey: "step.2.body" },
    { n: "3", titleKey: "step.3.title", bodyKey: "step.3.body" },
  ];

  const renderInlineStage = () => (
    <div
      role="button"
      tabIndex={0}
      aria-label={t("detail.zoom")}
      onClick={handleMainImageClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox();
        }
      }}
      onTouchStart={handleInlineTouchStart}
      onTouchEnd={handleInlineTouchEnd}
      className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-none bg-[#F8F8F8] shadow-none select-none"
    >
      {images.map((src, idx) => {
        const isCurrent = idx === activeImageIdx;
        return (
          <div
            key={src}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 flex items-center justify-center bg-[#F8F8F8] p-6 sm:p-8 ${
              useCrossfade ? "transition-opacity duration-300 ease-out" : "transition-none"
            } ${isCurrent ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={isCurrent ? title : ""}
              draggable={false}
              className={`max-h-full max-w-full object-contain ${
                idx === 0 && service.imageSrc?.trim() ? "mix-blend-multiply" : ""
              }`}
            />
          </div>
        );
      })}
    </div>
  );

  const renderThumbnails = (containerClass: string, itemClass = "aspect-[4/3]") =>
    images.length > 1 ? (
      <div className={containerClass}>
        {images.map((src, idx) => {
          const isActive = idx === activeImageIdx;
          return (
            <button
              key={src}
              type="button"
              onClick={() => selectImage(idx, isTouchEnvironment())}
              aria-label={`${title} (${idx + 1}/${images.length})`}
              aria-pressed={isActive}
              className={`flex ${itemClass} w-full cursor-pointer items-center justify-center overflow-hidden rounded-none bg-[#F8F8F8] p-1.5 shadow-none transition-colors duration-150 ${
                isActive
                  ? "border-2 border-[#006EC7]"
                  : "border border-[#E5E5E5] hover:border-[#999999]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                draggable={false}
                className={`max-h-full max-w-full object-contain ${
                  idx === 0 && service.imageSrc?.trim() ? "mix-blend-multiply" : ""
                }`}
              />
            </button>
          );
        })}
      </div>
    ) : null;

  return (
    <div className="mx-auto max-w-[1380px] px-6 pt-8">
      {/* Breadcrumb */}
      <nav
        aria-label={t("detail.breadcrumb")}
        className="mb-8 flex flex-wrap items-center gap-2 font-sans text-[12px] text-[#666666]"
      >
        <Link
          href="/"
          className="transition-colors duration-150 hover:text-[#141414]"
        >
          {t("nav.catalog")}
        </Link>
        <span aria-hidden="true" className="text-[#CCCCCC]">
          /
        </span>
        <button
          type="button"
          onClick={handleCategoryClick}
          className="cursor-pointer rounded-none shadow-none transition-colors duration-150 hover:text-[#141414]"
        >
          {categoryLabel}
        </button>
        <span aria-hidden="true" className="text-[#CCCCCC]">
          /
        </span>
        <span className="text-[#141414]">{title}</span>
      </nav>

      {/* Above the fold: showcase (when images exist) & action column */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {activeImage ? (
          <>
            <div className="lg:col-span-7">
              {renderInlineStage()}
              {renderThumbnails("mt-3 grid grid-cols-5 gap-2.5")}
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h1 className={`${serif} text-[30px] leading-[1.2] text-[#141414]`}>
                  {title}
                </h1>

                <p className="mt-2.5 font-sans text-[12px] font-normal tabular-nums text-[#666666]">
                  {t("card.serviceNo")}: {service.no}
                </p>

                <div className="mt-5 border-t border-[#E5E5E5] pt-5">
                  <div className="flex items-baseline gap-2.5">
                    <p className="font-sans text-[20px] font-semibold tabular-nums text-[#141414]">
                      {formatPrice(service.price)}
                    </p>
                    <span className="font-sans text-[12px] tabular-nums text-[#666666]">
                      {formatDuration(service.duration)} · {t("detail.unitSuffix")}
                    </span>
                  </div>
                  <p className="mt-1.5 font-sans text-[12px] text-[#666666]">
                    {service.price.from
                      ? t("detail.priceNoteFrom")
                      : t("detail.priceNote")}
                  </p>
                </div>

                <p className="mt-6 font-sans text-[14px] leading-[1.65] text-[#333333]">
                  {l(service.description)}
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className={`${btnPrimary} inline-flex h-11 w-full cursor-pointer items-center justify-center px-5 font-sans text-[13px] font-semibold`}
                  >
                    {t("detail.request")}
                  </button>

                  <a
                    href={telegramUrl(telegramMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnSecondary} inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 px-5 font-sans text-[13px] font-semibold`}
                  >
                    <span>{t("detail.telegram")}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E5E5E5] pt-4">
                <Link
                  href="/requirements"
                  className="inline-flex items-center gap-1 font-sans text-[12px] text-[#666666] transition-colors duration-150 hover:text-[#141414]"
                >
                  <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t("detail.generalRequirements")}</span>
                </Link>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="lg:col-span-7">
              <p className="font-sans text-[12px] font-normal tabular-nums text-[#666666]">
                {t("card.serviceNo")}: {service.no}
              </p>
              <h1 className={`${serif} mt-2 text-[32px] leading-[1.2] text-[#141414]`}>
                {title}
              </h1>
              <p className="mt-2 font-sans text-[14px] text-[#666666]">
                {l(service.subtitle)}
              </p>
              <p className="mt-6 max-w-[640px] font-sans text-[14px] leading-[1.7] text-[#333333]">
                {l(service.description)}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-none bg-[#F8F8F8] p-6 shadow-none">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-sans text-[22px] font-semibold tabular-nums text-[#141414]">
                    {formatPrice(service.price)}
                  </p>
                  <span className="font-sans text-[12px] tabular-nums text-[#666666]">
                    {formatDuration(service.duration)} · {t("detail.unitSuffix")}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-[12px] text-[#666666]">
                  {service.price.from
                    ? t("detail.priceNoteFrom")
                    : t("detail.priceNote")}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className={`${btnPrimary} inline-flex h-11 w-full cursor-pointer items-center justify-center px-5 font-sans text-[13px] font-semibold`}
                  >
                    {t("detail.request")}
                  </button>

                  <a
                    href={telegramUrl(telegramMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnSecondary} inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 px-5 font-sans text-[13px] font-semibold`}
                  >
                    <span>{t("detail.telegram")}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-6 border-t border-[#E5E5E5] pt-4">
                  <Link
                    href="/requirements"
                    className="inline-flex items-center gap-1 font-sans text-[12px] text-[#666666] transition-colors duration-150 hover:text-[#141414]"
                  >
                    <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t("detail.generalRequirements")}</span>
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Below the fold: Technical Requirements */}
      <section className="mt-16 border-t border-[#E5E5E5] pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-sans text-[15px] font-semibold text-[#141414]">
              {t("detail.requirements")}
            </h2>
            <p className="mt-1.5 font-sans text-[12px] tabular-nums text-[#666666]">
              {service.no} · {l(service.delivery)}
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="border-t border-[#E5E5E5] tabular-nums">
              {requirementRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-[#E5E5E5] py-3 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="font-sans text-[13px] font-normal text-[#666666] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd
                    className={`font-sans text-[13px] text-[#141414] sm:col-span-8 ${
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
      </section>

      {/* Below the fold: Remote Session Procedure */}
      <section className="mt-14 border-t border-[#E5E5E5] pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-sans text-[15px] font-semibold text-[#141414]">
              {t("detail.procedure")}
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {steps.map((step) => (
              <li key={step.n} className="border-t border-[#E5E5E5] pt-4">
                <p className="font-sans text-[12px] tabular-nums text-[#666666]">
                  {step.n}.
                </p>
                <h3 className="mt-2 font-sans text-[14px] font-semibold text-[#141414]">
                  {t(step.titleKey)}
                </h3>
                <p className="mt-2 font-sans text-[13px] leading-[1.6] text-[#444444]">
                  {t(step.bodyKey)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Below the fold: Scope of Service */}
      <section className="mt-14 border-t border-[#E5E5E5] pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-sans text-[15px] font-semibold text-[#141414]">
              {t("detail.scope")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
            <div className="border-t border-[#E5E5E5] pt-4">
              <h3 className="font-sans text-[13px] font-semibold text-[#141414]">
                {t("detail.included")}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.included.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-2.5 font-sans text-[13px] leading-[1.55] text-[#333333]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-[#141414]"
                    />
                    <span>{l(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E5E5E5] pt-4">
              <h3 className="font-sans text-[13px] font-semibold text-[#666666]">
                {t("detail.excluded")}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.excluded.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-2.5 font-sans text-[13px] leading-[1.55] text-[#666666]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-[#999999]"
                    />
                    <span>{l(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer:
          - PC (md+): 5 vertical thumbnails aligned line-to-line on the left of the 4:3 main gray rectangle
          - Phone (<md): 1:1 main gray rectangle with 5 thumbnails underneath
          - Double-click/tap + mouse wheel zoom + drag-to-pan */}
      {lightboxOpen && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={closeLightbox}
          className="kt-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-8"
        >
          <div className="kt-dialog flex w-full max-w-[960px] flex-col gap-3 md:flex-row md:items-stretch">
            {/* Thumbnails: left vertical column line-to-line on PC, bottom 5-row on phone */}
            {images.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="order-2 w-full md:order-1 md:w-[132px] md:shrink-0"
              >
                {renderThumbnails(
                  "grid grid-cols-5 gap-2 md:h-full md:grid-cols-1 md:grid-rows-5 md:gap-2.5",
                  "aspect-[4/3] md:aspect-auto md:h-full",
                )}
              </div>
            )}

            {/* Main gray stage: 1:1 on phones, 4:3 on PC */}
            <div
              ref={lightboxStageRef}
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={handleLightboxDoubleClick}
              onPointerDown={handleLightboxPointerDown}
              onPointerMove={handleLightboxPointerMove}
              onPointerUp={handleLightboxPointerUp}
              onPointerCancel={handleLightboxPointerUp}
              onTouchStart={handleLightboxTouchStart}
              onTouchEnd={handleLightboxTouchEnd}
              className={`relative order-1 aspect-square w-full overflow-hidden rounded-none bg-[#F8F8F8] shadow-none select-none md:order-2 md:aspect-[4/3] md:flex-1 ${
                zoom > 1
                  ? dragging
                    ? "cursor-grabbing touch-none"
                    : "cursor-grab touch-none"
                  : "cursor-zoom-in"
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                aria-label={t("drawer.close")}
                className="absolute top-3 right-3 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-[#D4D4D4] bg-white text-[#141414] shadow-none transition-colors duration-150 hover:bg-[#EAEAEA]"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>

              {images.map((src, idx) => {
                const isCurrent = idx === activeImageIdx;
                return (
                  <div
                    key={src}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 flex items-center justify-center bg-[#F8F8F8] p-3 sm:p-5 md:p-8 ${
                      useCrossfade
                        ? "transition-opacity duration-300 ease-out"
                        : "transition-none"
                    } ${isCurrent ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={isCurrent ? title : ""}
                      draggable={false}
                      style={
                        isCurrent
                          ? {
                              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                              transition: dragging ? "none" : "transform 160ms ease-out",
                            }
                          : undefined
                      }
                      className={`max-h-full max-w-full object-contain will-change-transform ${
                        idx === 0 && service.imageSrc?.trim()
                          ? "mix-blend-multiply"
                          : ""
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <RequestSessionModal
        service={service}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
