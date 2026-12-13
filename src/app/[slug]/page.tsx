import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingBar } from "@/components/floating-bar";
import { Faq } from "@/components/sections/faq";
import { Gallery } from "@/components/sections/gallery";
import {
  Achievements,
  Banner,
  BranchProgrammes,
  Instructors,
  QuickFacts,
  Reviews,
  Strengths,
  Timings,
  Visit,
} from "@/components/branch/sections";
import { getBranch, getContent } from "@/lib/content";
import { getPeople } from "@/lib/people";
import { toDialNumber } from "@/lib/phone";

export async function generateStaticParams() {
  const { branches } = await getContent();
  // The main academy is the home page, so it gets no page of its own
  return branches.filter((b) => !b.isMain).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const branch = await getBranch(slug);
  if (!branch) return {};
  const title = `${branch.name} – ${branch.location}`;
  const description =
    branch.intro ||
    `${branch.name}, a GAMA martial arts branch in ${branch.location}.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: "/opengraph-image.png",
    },
  };
}

export default async function BranchPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const [branch, people] = await Promise.all([getBranch(slug), getPeople()]);
  if (!branch) notFound();

  // Everyone under "People" who teaches at or heads this branch
  const teachers = people
    .filter(
      (p) =>
        p.branches.some((b) => b.slug === slug) &&
        p.roles.some((r) => r === "Instructor" || r === "Branch head"),
    )
    .map((p) => ({
      name: p.name,
      rank: p.rank ?? undefined,
      note: p.note ?? undefined,
      photo: p.photo ? { src: p.photo, position: "center" } : null,
    }));

  const phone = toDialNumber(branch.phone);
  const whatsapp = toDialNumber(branch.whatsapp || branch.phone);

  return (
    <>
      <Navbar />
      {/* Backgrounds alternate by what is visible, so hidden sections leave no gaps */}
      <main className="[&>section:nth-of-type(even)]:border-y [&>section:nth-of-type(even)]:bg-card">
        {/* The order here is the order on every branch page */}
        <Banner branch={branch} />
        <QuickFacts branch={branch} />
        <Timings batches={branch.batches} />
        <BranchProgrammes programmes={branch.programmes} />
        <Instructors
          instructors={teachers.length ? teachers : branch.instructors}
        />
        <Strengths strengths={branch.strengths} />
        {branch.photos.length > 0 && (
          <Gallery
            photos={branch.photos}
            accent={branch.short || branch.name}
          />
        )}
        <Achievements achievements={branch.achievements} />
        <Reviews branch={branch} />
        <Visit branch={branch} />
        {branch.faqs.length > 0 && <Faq items={branch.faqs} />}
      </main>
      <Footer />
      {phone && whatsapp && (
        <FloatingBar
          tel={`+${phone}`}
          whatsappUrl={`https://wa.me/${whatsapp}`}
        />
      )}
    </>
  );
}
