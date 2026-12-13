import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Programs } from "@/components/sections/programs";
import { Branches } from "@/components/sections/branches";
import { People } from "@/components/sections/people";
import { Gallery } from "@/components/sections/gallery";
import { WhyUs } from "@/components/sections/why-us";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import { FloatingBar } from "@/components/floating-bar";
import { site } from "@/lib/site";
import { getContent } from "@/lib/content";
import { getPeople } from "@/lib/people";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phones[0].tel,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Behind Gurudwara Baba Fateh Singh, Near Arora Book Palace, Sector 1, Shastri Nagar",
    addressLocality: "Jammu",
    addressRegion: "Jammu and Kashmir",
    postalCode: "180004",
    addressCountry: "IN",
  },
};

export default async function Home() {
  const [{ branches, gallery, testimonials }, people] = await Promise.all([
    getContent(),
    getPeople(),
  ]);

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
        <Branches branches={branches} />
        <People people={people} />
        <Gallery photos={gallery} />
        <WhyUs />
        <Testimonials testimonials={testimonials} />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingBar />
    </>
  );
}
