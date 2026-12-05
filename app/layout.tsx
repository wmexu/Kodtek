import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";
import { services } from "@/data/services";
import { SITE_URL, SUPPORT_EMAIL, telegramUrl } from "@/lib/config";
import { I18nProvider } from "@/lib/i18n";
import { CatalogProvider } from "@/lib/catalog-state";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RegionCurrencyPrompt } from "@/components/RegionCurrencyPrompt";

const sourceSerif = Source_Serif_4({
  weight: ["400"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-source-serif",
  display: "swap",
});

const ibmSans = IBM_Plex_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-ibm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kodtek | Remote Diagnostic Software Installation",
    template: "Kodtek | %s",
  },
  description:
    "Remote installation of XENTRY OpenShell 2026.06, WIS/ASRA, StarFinder, SDMedia, and BMW ISTA+ on Windows x64 via AnyDesk, TeamViewer, or RustDesk. Удалённая установка диагностического ПО.",
  keywords: [
    "Kodtek",
    "XENTRY OpenShell 2026.06",
    "XENTRY installation",
    "DAS StartKey",
    "WIS ASRA 2022.11",
    "StarFinder 2023.12",
    "SDMedia",
    "BMW ISTA+ 2026.10",
    "remote diagnostic software installation",
    "SD Connect C4 DoIP",
    "VXDIAG VCX SE",
    "ENET",
    "удаленная установка XENTRY",
    "установка BMW ISTA",
    "установка WIS ASRA",
    "установка StarFinder",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kodtek",
    title: "Kodtek | Remote Diagnostic Software Installation",
    description:
      "Worldwide remote installation of XENTRY OpenShell, WIS/ASRA, StarFinder, and BMW ISTA+ for workshops and technicians.",
    locale: "en_US",
    alternateLocale: ["ru_RU"],
    images: [
      {
        url: "/product-elements-1/main-1.png",
        width: 1200,
        height: 1200,
        alt: "Kodtek remote automotive diagnostic software catalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodtek | Remote Diagnostic Software Installation",
    description:
      "Worldwide remote installation of XENTRY OpenShell, WIS/ASRA, StarFinder, and BMW ISTA+ via AnyDesk, TeamViewer, or RustDesk.",
    images: ["/product-elements-1/main-1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Kodtek",
      url: SITE_URL,
      email: SUPPORT_EMAIL,
      sameAs: [telegramUrl()],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "technical support",
        email: SUPPORT_EMAIL,
        availableLanguage: [
          "English",
          "Spanish",
          "German",
          "French",
          "Italian",
          "Portuguese",
          "Finnish",
          "Russian",
        ],
        areaServed: "Worldwide",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Kodtek",
      inLanguage: ["en", "es", "de", "fr", "it", "pt", "fi", "ru"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#catalog`,
      name: "Kodtek Catalog",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/service/${service.slug}`,
        name: service.title.en,
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${ibmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-[#141414]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <I18nProvider>
          <CatalogProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <RegionCurrencyPrompt />
          </CatalogProvider>
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
