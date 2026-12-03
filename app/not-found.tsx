"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { btnSecondary, serif } from "@/lib/typography";

export default function NotFound() {
  const { locale, t } = useI18n();

  useEffect(() => {
    document.title =
      locale === "ru"
        ? "Kodtek | Страница не найдена"
        : "Kodtek | Page Not Found";
  }, [locale]);

  return (
    <div className="mx-auto max-w-[1380px] px-6 py-20">
      <p className="font-sans text-[12px] tabular-nums text-[#666666]">404</p>
      <h1 className={`${serif} mt-2 text-[32px] leading-[1.2] text-[#141414]`}>
        {t("notFound.title")}
      </h1>
      <p className="mt-3 max-w-[460px] font-sans text-[14px] text-[#666666]">
        {t("notFound.body")}
      </p>
      <Link
        href="/"
        className={`${btnSecondary} mt-8 inline-flex h-10 items-center gap-1.5 px-4 font-sans text-[13px] font-semibold`}
      >
        <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
        {t("notFound.back")}
      </Link>
    </div>
  );
}
