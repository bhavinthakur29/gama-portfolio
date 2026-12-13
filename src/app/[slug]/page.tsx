import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CtaLink } from "@/components/cta-link";
import { Section, SectionHeading } from "@/components/section";
import { getContent } from "@/lib/content";

// The main academy is the home page, so it gets no page of its own
async function getBranchPages() {
  const { branches } = await getContent();
  return branches.filter((b) => !b.isMain);
}

export async function generateStaticParams() {
  return (await getBranchPages()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const branch = (await getBranchPages()).find((b) => b.slug === slug);
  if (!branch) return {};
  const title = `${branch.name} – ${branch.location} | GAMA`;
  const description =
    branch.blurb ??
    `${branch.name}, a GAMA martial arts branch in ${branch.location}.`;
  return {
    title,
    description,
    alternates: {
      canonical: `/${branch.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function BranchPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const branch = (await getBranchPages()).find((b) => b.slug === slug);
  if (!branch) notFound();

  const digits = branch.phone?.replace(/\D/g, "");

  return (
    <>
      <Navbar />
      <main>
        <Section>
          <SectionHeading eyebrow="Branch" title={branch.name} />
          <p className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-4 text-primary" /> {branch.location}
          </p>
          <p className="mt-4">{branch.blurb}</p>
          {digits && (
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaLink href={`tel:+${digits}`}>
                <Phone className="mr-2 size-4" /> {branch.phone}
              </CtaLink>
              <CtaLink href={`https://wa.me/${digits}`} external variant="ink">
                <MessageCircle className="mr-2 size-4" /> WhatsApp
              </CtaLink>
            </div>
          )}
        </Section>
      </main>
      <Footer />
    </>
  );
}
