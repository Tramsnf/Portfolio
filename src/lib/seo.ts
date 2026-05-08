import type { Metadata } from "next";
import { SITE } from "./site";

interface PageSeoOptions {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function pageMetadata(opts: PageSeoOptions = {}): Metadata {
  const title = opts.title ? `${opts.title} — ${SITE.shortName}` : SITE.title;
  const description = opts.description ?? SITE.description;
  const url = opts.path ? new URL(opts.path, SITE.url).toString() : SITE.url;
  const ogImage = opts.ogImage ?? SITE.ogImage;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE.shortName,
      title,
      description,
      locale: SITE.locale,
      images: [
        {
          url: new URL(ogImage, SITE.url).toString(),
          width: 1200,
          height: 630,
          alt: SITE.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL(ogImage, SITE.url).toString()],
    },
    robots: opts.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    image: new URL("/profile.jpg", SITE.url).toString(),
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bensenville",
      addressRegion: "IL",
      addressCountry: "US",
    },
    jobTitle: "Data Scientist & Full-Stack Engineer",
    worksFor: {
      "@type": "Organization",
      name: "Exelon Corporation (ComEd)",
      url: "https://www.exeloncorp.com",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Western Illinois University",
        url: "https://www.wiu.edu",
      },
    ],
    sameAs: [SITE.social.github, SITE.social.linkedin, SITE.social.scholar],
    knowsAbout: [
      "Machine Learning",
      "Large Language Models",
      "Time-Series Forecasting",
      "Data Engineering",
      "Full-Stack Engineering",
      "NERC CIP Compliance",
      "Power Grid Analytics",
      "Cybersecurity",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.shortName,
    url: SITE.url,
    inLanguage: "en-US",
    description: SITE.description,
    publisher: {
      "@type": "Person",
      name: SITE.name,
    },
  };
}
