"use client";

import { useEffect, type MouseEvent } from "react";
import { requirementSections } from "@/data/requirements";
import { useI18n } from "@/lib/i18n";
import { serif } from "@/lib/typography";

export function RequirementsClient() {
  const { locale, t, l } = useI18n();

  useEffect(() => {
    document.title =
      locale === "ru"
        ? "Kodtek | Технические требования"
        : "Kodtek | Technical Requirements";
  }, [locale]);

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div className="mx-auto max-w-[1380px] px-6">
      <section className="border-b border-[#E5E5E5] pt-10 pb-8">
        <h1 className={`${serif} text-[32px] leading-[1.2] text-[#141414]`}>
          {t("requirements.title")}
        </h1>
        <p className="mt-2.5 max-w-[680px] font-sans text-[14px] leading-[1.6] text-[#666666]">
          {t("requirements.intro")}
        </p>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left column: Section index */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[#666666]">
              {t("requirements.contents")}
            </p>
            <nav aria-label={t("requirements.contents")} className="mt-3 border-t border-[#E5E5E5]">
              {requirementSections.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => handleSectionClick(e, section.id)}
                  className="flex cursor-pointer items-baseline gap-3 border-b border-[#E5E5E5] py-2.5 font-sans text-[13px] text-[#444444] transition-colors duration-150 hover:text-[#141414]"
                >
                  <span className="font-sans text-[12px] tabular-nums text-[#888888]">
                    {idx + 1}
                  </span>
                  <span>{l(section.title)}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right column: Technical reference tables */}
        <div className="space-y-14 lg:col-span-9">
          {requirementSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
            >
              <div className="mb-4">
                <h2 className="font-sans text-[17px] font-semibold text-[#141414]">
                  {l(section.title)}
                </h2>
                {section.note && (
                  <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-[#666666]">
                    {l(section.note)}
                  </p>
                )}
              </div>

              <div className="border-t border-[#141414]">
                <div className="hidden grid-cols-12 gap-6 border-b border-[#E5E5E5] bg-[#F8F8F8] px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-[#666666] sm:grid">
                  <div className="col-span-4">{t("requirements.parameter")}</div>
                  <div className="col-span-8">{t("requirements.value")}</div>
                </div>
                <dl className="tabular-nums">
                  {section.rows.map((row) => (
                    <div
                      key={row.label.en}
                      className="grid grid-cols-1 gap-1 border-b border-[#E5E5E5] px-4 py-3 sm:grid-cols-12 sm:gap-6"
                    >
                      <dt className="font-sans text-[13px] font-normal text-[#666666] sm:col-span-4">
                        {l(row.label)}
                      </dt>
                      <dd className="font-sans text-[13px] leading-[1.55] tabular-nums text-[#141414] sm:col-span-8">
                        {l(row.value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
