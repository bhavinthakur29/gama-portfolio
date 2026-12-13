import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Programs } from "@/components/sections/programs";
import { Branches } from "@/components/sections/branches";
import { Gallery } from "@/components/sections/gallery";
import { WhyUs } from "@/components/sections/why-us";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import { FloatingBar } from "@/components/floating-bar";
import { faqs, programs, site } from "@/lib/site";
import { getContent } from "@/lib/content";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: site.name,
    alternateName: site.short,
    description: site.description,
    url: site.url,
    telephone: site.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.address.geo.latitude,
      longitude: site.address.geo.longitude,
    },
    openingHoursSpecification: site.hours
      .filter((h) => h.time !== "Closed")
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: h.opens,
        closes: h.closes,
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Martial Arts & Fitness Programs",
      itemListElement: programs.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: p.title,
          description: p.desc,
        },
      })),
    },
    // Update ratingValue and reviewCount to match your live Google Business Profile
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "85",
    },
    sameAs: [site.address.mapsUrl],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  },
];

async function DynamicSections() {
  const { branches, gallery, testimonials } = await getContent();

  return (
    <>
      <Branches branches={branches} />
      <Gallery photos={gallery} />
      <WhyUs />
      <Testimonials testimonials={testimonials} />
    </>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Programs />
        <Suspense fallback={<div className="min-h-[600px]" />}>
          <DynamicSections />
        </Suspense>
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingBar />
    </>
  );
}
