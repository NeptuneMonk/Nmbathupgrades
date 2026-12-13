import { areas } from "../data/areas";
import { business } from "../data/business";
import { services } from "../data/services";
import type { Review } from "../data/reviews";
import { pageUrl } from "./urls";

export function businessNode(): Record<string, unknown> {
  const node: Record<string, unknown> = {
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${business.url}/#business`,
    name: business.name,
    legalName: business.legalName,
    alternateName: business.alternateName,
    url: `${business.url}/`,
    telephone: business.phoneSchema,
    email: business.email,
    image: `${business.url}/og-image.jpg`,
    description: `${business.dbaLine} ${business.serviceAreaLead}, ${business.serviceAreaCoverage}.`,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: business.country,
    },
    areaServed: [
      ...areas.map((area) => ({
        "@type": "City",
        name: area.name,
        containedInPlace: { "@type": "AdministrativeArea", name: `${area.county}, South Dakota` },
      })),
      { "@type": "AdministrativeArea", name: business.serviceRegionName },
      { "@type": "State", name: "South Dakota" },
    ],
    sameAs: [business.facebookPage, business.facebookShare],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Bathroom upgrades",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: pageUrl(`/services/${service.slug}/`),
        },
      })),
    },
  };

  if (business.licenseNumber) {
    node.identifier = business.licenseNumber;
  }
  if (business.hours) {
    node.openingHours = business.hours.openingHours;
  }
  return node;
}

export function articleNode(title: string, description: string, path: string): Record<string, unknown> {
  return {
    "@type": "Article",
    headline: title,
    description,
    url: pageUrl(path),
    mainEntityOfPage: pageUrl(path),
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
    author: { "@type": "Organization", name: business.name, url: `${business.url}/` },
    publisher: { "@id": `${business.url}/#business` },
  };
}

export function webPageNode(title: string, description: string, path: string): Record<string, unknown> {
  return {
    "@type": "WebPage",
    name: title,
    description,
    url: pageUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: business.name,
      url: `${business.url}/`,
    },
    about: { "@id": `${business.url}/#business` },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function faqNode(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceNode(service: (typeof services)[number]): Record<string, unknown> {
  return {
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: pageUrl(`/services/${service.slug}/`),
    provider: { "@id": `${business.url}/#business` },
    areaServed: areas.map((area) => ({ "@type": "City", name: `${area.name}, SD` })),
  };
}

export function reviewNodes(items: Review[]): Record<string, unknown>[] {
  return items.map((review) => {
    const node: Record<string, unknown> = {
      "@type": "Review",
      reviewBody: review.quote,
      author: { "@type": "Person", name: review.name },
      itemReviewed: { "@id": `${business.url}/#business` },
    };
    if (review.date) node.datePublished = review.date;
    return node;
  });
}

export function jsonLd(graph: Record<string, unknown>[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
}
