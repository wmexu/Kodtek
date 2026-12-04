"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCatalog } from "@/lib/catalog-state";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale, currency, setCurrency, detectedRegion, t } = useI18n();
  const { query, setQuery, reset } = useCatalog();
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(true);
  const mobileNavOpenRef = useRef(true);
  const lastScrollYRef = useRef(0);
  const lockUntilRef = useRef(0);

  // Always land at the exact top (y = 0) when navigating to a new route without a hash.
  useEffect(() => {
    if (typeof window === "undefined" || window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  // Mobile nav bar: hysteresis + transition cooldown prevents sticky-header scroll feedback loops.
  useEffect(() => {
    const setOpen = (next: boolean) => {
      if (mobileNavOpenRef.current === next) return;
      mobileNavOpenRef.current = next;
      lockUntilRef.current = performance.now() + 360;
      setMobileNavOpen(next);
    };

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const now = performance.now();

      if (now < lockUntilRef.current) {
        lastScrollYRef.current = y;
        return;
      }

      const prev = lastScrollYRef.current;
      const delta = y - prev;
      lastScrollYRef.current = y;

      if (y <= 10) {
        setOpen(true);
      } else if (mobileNavOpenRef.current && delta > 3 && y > 72) {
        setOpen(false);
      } else if (!mobileNavOpenRef.current && delta < -3 && y <= 52) {
        setOpen(true);
      }
    };

    lastScrollYRef.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const altCurrency =
    detectedRegion && detectedRegion.currency !== "EUR"
      ? detectedRegion.currency
      : currency !== "EUR"
        ? currency
        : null;

  const mobileSearchExpanded = searchFocused || query.trim().length > 0;

  const handleSearchChange = (value: string) => {
    setQuery(value);
    if (pathname !== "/" && value.trim().length > 0) {
      router.push("/");
    }
  };

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("contact");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navLinkClass = (active: boolean) =>
    `font-sans text-[13px] font-medium transition-colors duration-150 ${
      active ? "text-white" : "text-[#B3B3B3] hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-30 w-full rounded-none border-b border-[#222222] bg-[#000000] text-white shadow-none">
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between px-6 py-3 md:relative md:h-16 md:flex-nowrap md:py-0">
        {/* Left: Wordmark */}
        <Link
          href="/"
          onClick={() => reset()}
          className="font-sans text-[15px] font-semibold uppercase tracking-[0.16em] text-white"
        >
          KODTEK
        </Link>

        {/* True center on desktop; collapsible top-only row on mobile */}
        <nav
          aria-label={t("nav.primary")}
          className={`order-3 flex w-full items-center gap-6 overflow-hidden transition-[max-height,opacity,margin,padding,border-color] duration-250 ease-out md:pointer-events-auto md:absolute md:left-1/2 md:order-2 md:mt-0 md:max-h-none md:w-auto md:-translate-x-1/2 md:overflow-visible md:border-t-0 md:pt-0 md:opacity-100 ${
            mobileNavOpen
              ? "mt-3 max-h-12 border-t border-[#222222] pt-2.5 opacity-100"
              : "pointer-events-none mt-0 max-h-0 border-t border-transparent pt-0 opacity-0"
          }`}
        >
          <Link
            href="/"
            className={navLinkClass(pathname === "/" || pathname.startsWith("/service/"))}
          >
            {t("nav.catalog")}
          </Link>
          <Link
            href="/requirements"
            className={navLinkClass(pathname === "/requirements")}
          >
            {t("nav.requirements")}
          </Link>
          <a href="#contact" onClick={handleContactClick} className={navLinkClass(false)}>
            {t("nav.contact")}
          </a>
        </nav>

        {/* Right: Underlined live search + Currency & EN/RU switchers */}
        <div className="order-2 mt-2.5 flex w-full items-center md:order-3 md:mt-0 md:w-auto md:gap-5">
          <div className="relative flex min-w-0 flex-1 items-center transition-all duration-300 ease-out md:flex-none">
            <label htmlFor="catalog-search" className="sr-only">
              {t("search.label")}
            </label>
            <Search
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none mr-1.5 shrink-0 text-white"
            />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t("search.placeholder")}
              className="w-full min-w-0 rounded-none border-0 border-b border-[#555555] bg-transparent py-1 pr-5 font-sans text-[13px] text-white shadow-none placeholder:text-[#999999] transition-[border-color,width] duration-300 ease-out focus:border-white md:w-52"
            />
            {query && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setQuery("")}
                aria-label={t("catalog.reset")}
                className="absolute right-0 flex h-5 w-5 cursor-pointer items-center justify-center rounded-none text-[#BBBBBB] shadow-none transition-colors duration-150 hover:text-white"
              >
                <X size={13} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className={`flex shrink-0 items-center overflow-hidden transition-[max-width,opacity,margin] duration-300 ease-out md:pointer-events-auto md:ml-0 md:max-w-none md:overflow-visible md:opacity-100 ${
              mobileSearchExpanded
                ? "pointer-events-none ml-0 max-w-0 opacity-0"
                : "ml-4 max-w-[220px] opacity-100"
            }`}
          >
            {altCurrency && (
              <div
                role="group"
                aria-label={t("currency.label")}
                className="mr-4 flex items-center gap-0.5 whitespace-nowrap border-r border-[#333333] pr-4 font-sans text-[12px] font-medium tabular-nums tracking-[0.06em]"
              >
                <button
                  type="button"
                  onClick={() => setCurrency("EUR")}
                  aria-pressed={currency === "EUR"}
                  className={`cursor-pointer rounded-none shadow-none transition-colors duration-150 ${
                    currency === "EUR" ? "text-white" : "text-[#888888] hover:text-white"
                  }`}
                >
                  EUR
                </button>
                <span className="select-none text-[#555555]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => setCurrency(altCurrency)}
                  aria-pressed={currency === altCurrency}
                  className={`cursor-pointer rounded-none shadow-none transition-colors duration-150 ${
                    currency === altCurrency ? "text-white" : "text-[#888888] hover:text-white"
                  }`}
                >
                  {altCurrency}
                </button>
              </div>
            )}

            <div
              role="group"
              aria-label={t("lang.label")}
              className="flex items-center gap-0.5 whitespace-nowrap font-sans text-[12px] font-medium tracking-[0.06em]"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`cursor-pointer rounded-none shadow-none transition-colors duration-150 ${
                  locale === "en" ? "text-white" : "text-[#888888] hover:text-white"
                }`}
              >
                EN
              </button>
              <span className="select-none text-[#555555]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLocale("ru")}
                aria-pressed={locale === "ru"}
                className={`cursor-pointer rounded-none shadow-none transition-colors duration-150 ${
                  locale === "ru" ? "text-white" : "text-[#888888] hover:text-white"
                }`}
              >
                RU
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
