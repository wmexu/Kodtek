import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/data/services";
import { SITE_URL } from "@/lib/config";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/service/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const fullTitle = `${service.title.en} (${service.no})`;
  const url = `${SITE_URL}/service/${service.slug}`;
  const ogImages = service.imageSrc
    ? [{ url: service.imageSrc, alt: service.title.en }]
    : undefined;

  return {
    title: fullTitle,
    description: `${service.summary.en} ${service.summary.ru}`,
    alternates: {
      canonical: `/service/${service.slug}`,
    },
    openGraph: {
      type: "website",
      url,
      title: `Kodtek | ${fullTitle}`,
      description: service.summary.en,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `Kodtek | ${fullTitle}`,
      description: service.summary.en,
      images: service.imageSrc ? [service.imageSrc] : undefined,
    },
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const pageUrl = `${SITE_URL}/service/${service.slug}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title.en,
        alternateName: service.title.ru,
        serviceType: service.subtitle.en,
        description: service.description.en,
        url: pageUrl,
        image: service.imageSrc ? `${SITE_URL}${service.imageSrc}` : undefined,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "Worldwide",
        offers: {
          "@type": "Offer",
          sku: service.no,
          priceCurrency: "EUR",
          price: service.price.amount,
          availability: "https://schema.org/InStock",
          url: pageUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Kodtek Catalog",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.title.en,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailClient service={service} />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: PageProps<"/service/[slug]">) {
  return (
    <Suspense fallback={null}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
