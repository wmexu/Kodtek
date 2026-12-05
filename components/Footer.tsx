"use client";

import Link from "next/link";
import { REMOTE_TOOLS, services } from "@/data/services";
import {
  SITE_DOMAIN,
  SUPPORT_EMAIL,
  TELEGRAM_HANDLE,
  WHATSAPP_NUMBER,
  telegramUrl,
  whatsappUrl,
} from "@/lib/config";
import { useI18n } from "@/lib/i18n";

function formatWhatsappDisplay(digits: string): string {
  if (/^7\d{10}$/.test(digits)) {
    return `+7 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
  }
  return `+${digits}`;
}

export function Footer() {
  const { t, l } = useI18n();

  const headingClass =
    "font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[#666666]";
  const linkClass =
    "cursor-pointer font-sans text-[13px] text-[#444444] transition-colors duration-150 hover:text-[#141414]";

  return (
    <footer
      id="contact"
      className="mt-20 w-full rounded-none border-t border-[#E5E5E5] bg-white text-[#141414] shadow-none"
    >
      <div className="mx-auto max-w-[1380px] px-6 pt-12 pb-8">
        {/* Top 4-column B2B grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & operating hours */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-sans text-[15px] font-semibold uppercase tracking-[0.16em] text-[#141414]"
            >
              KODTEK
            </Link>
            <p className="mt-3 max-w-[340px] font-sans text-[13px] leading-[1.6] text-[#666666]">
              {t("footer.about")}
            </p>
            <p className="mt-4 font-sans text-[12px] tabular-nums text-[#666666]">
              {t("footer.hours")}
            </p>
          </div>

          {/* Column 2: Active catalog services */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>{t("footer.col.services")}</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.no}>
                  <Link
                    href={`/service/${service.slug}`}
                    className={`${linkClass} inline-flex items-baseline gap-2`}
                  >
                    <span className="text-[11px] tabular-nums text-[#888888]">
                      {service.no}
                    </span>
                    <span>{l(service.title)}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/"
                  className="cursor-pointer font-sans text-[12px] text-[#666666] transition-colors duration-150 hover:text-[#141414]"
                >
                  {t("footer.allServices")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Technical reference links */}
          <div className="lg:col-span-2">
            <h2 className={headingClass}>{t("footer.col.docs")}</h2>
            <nav aria-label={t("footer.links")} className="mt-4">
              <ul className="space-y-2.5">
                <li>
                  <Link href="/requirements" className={linkClass}>
                    {t("nav.requirements")}
                  </Link>
                </li>
                <li>
                  <Link href="/requirements#windows" className={linkClass}>
                    {t("footer.workstation")}
                  </Link>
                </li>
                <li>
                  <Link href="/requirements#power" className={linkClass}>
                    {t("footer.power")}
                  </Link>
                </li>
                <li>
                  <Link href="/requirements#scheduling" className={linkClass}>
                    {t("footer.scheduling")}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 4: Direct contact channels */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>{t("footer.col.contact")}</h2>
            <dl className="mt-4 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] tabular-nums">
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="font-sans text-[12px] text-[#666666]">Telegram</dt>
                <dd>
                  <a
                    href={telegramUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    @{TELEGRAM_HANDLE}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="font-sans text-[12px] text-[#666666]">WhatsApp</dt>
                <dd>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {formatWhatsappDisplay(WHATSAPP_NUMBER)}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="font-sans text-[12px] text-[#666666]">Email</dt>
                <dd>
                  <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
                    {SUPPORT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="shrink-0 whitespace-nowrap font-sans text-[12px] text-[#666666]">
                  {t("footer.remoteTools")}
                </dt>
                <dd className="text-right font-sans text-[12px] text-[#666666]">
                  {REMOTE_TOOLS.join(" / ")}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom hairline legal bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5E5E5] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[12px] font-medium tabular-nums text-[#141414]">
            © 2026 kodtek · {SITE_DOMAIN}
          </p>
          <p className="font-sans text-[12px] text-[#666666]">
            {t("footer.tagline")}
          </p>
        </div>
      </div>
    </footer>
  );
}
