import { Metadata } from "next";
import { BUSINESS_INFO } from "./constants";

export function generateLocalSEO(options: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${BUSINESS_INFO.websiteUrl}${options.path}`;
  const keywords = options.keywords || [
    "HVAC Baton Rouge",
    "AC repair Baton Rouge",
    "emergency HVAC service Baton Rouge",
    "heating repair Louisiana",
    "air conditioning service Baton Rouge",
    "heater repair Baton Rouge",
    "furnace installation Baton Rouge"
  ];

  return {
    title: `${options.title} | ${BUSINESS_INFO.name}`,
    description: options.description,
    keywords: keywords.join(", "),
    metadataBase: new URL(BUSINESS_INFO.websiteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: options.title,
      description: options.description,
      url: url,
      siteName: BUSINESS_INFO.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/og-image.jpg", // can generate later or use static
          width: 1200,
          height: 630,
          alt: `${BUSINESS_INFO.name} - HVAC Experts in Baton Rouge`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    }
  };
}

export function getLocalBusinessSchema() {
  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HVACBusiness",
      "@id": BUSINESS_INFO.websiteUrl,
      "name": BUSINESS_INFO.name,
      "url": BUSINESS_INFO.websiteUrl,
      "telephone": "+12252633644",
      "priceRange": "$$",
      "image": `${BUSINESS_INFO.websiteUrl}/og-image.jpg`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": BUSINESS_INFO.address.street,
        "addressLocality": BUSINESS_INFO.address.city,
        "addressRegion": BUSINESS_INFO.address.state,
        "postalCode": BUSINESS_INFO.address.zip,
        "addressCountry": BUSINESS_INFO.address.country
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "30.4515",
        "longitude": "-91.1871"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "sameAs": [
        BUSINESS_INFO.facebookLink,
        BUSINESS_INFO.instagramLink
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": BUSINESS_INFO.rating,
        "reviewCount": BUSINESS_INFO.reviewCount
      }
    })
  };
}

export function getFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    })
  };
}

export function getHVACServiceSchema(serviceName: string, serviceDescription: string) {
  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "HVAC Service",
      "provider": {
        "@type": "HVACBusiness",
        "name": BUSINESS_INFO.name,
        "telephone": "+12252633644",
        "url": BUSINESS_INFO.websiteUrl
      },
      "name": serviceName,
      "description": serviceDescription,
      "areaServed": [
        {
          "@type": "City",
          "name": "Baton Rouge"
        },
        {
          "@type": "City",
          "name": "Denham Springs"
        },
        {
          "@type": "City",
          "name": "Zachary"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "HVAC Services Catalog",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Air Conditioning Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Air Conditioning Installation"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Heating Repair"
            }
          }
        ]
      }
    })
  };
}
