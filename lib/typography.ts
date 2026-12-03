/**
 * Source Serif 4 treatment — service names and page headings only.
 * Always weight 400, optical size 56, tight tracking. Never bold.
 */
export const serif =
  "font-serif font-normal tracking-[-0.015em] [font-variation-settings:'opsz'_56]";

/** Card action button: white, #D4D4D4 hairline, border darkens on hover only. */
export const btnOutline =
  "rounded-none shadow-none bg-white border border-[#D4D4D4] hover:border-[#141414] text-[#141414] transition-colors duration-150";

/** Secondary button (detail page, drawer, modal): border darkens and surface tints to #F4F4F4. */
export const btnSecondary = `${btnOutline} hover:bg-[#F4F4F4]`;

/** Primary solid CTA — detail page and modal only. */
export const btnPrimary =
  "rounded-none shadow-none bg-[#141414] border border-[#141414] text-white hover:bg-[#2B2B2B] hover:border-[#2B2B2B] transition-colors duration-150";

export const inputBase =
  "w-full rounded-none shadow-none border border-[#D4D4D4] bg-white px-3 text-[13px] text-[#141414] placeholder:text-[#999999] outline-none transition-colors duration-150 focus:border-[#141414]";
