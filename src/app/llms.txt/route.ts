import { faqs, programs, site } from "@/lib/site";
import { getContent } from "@/lib/content";

export async function GET() {
  const { branches, testimonials } = await getContent();

  const md = `# ${site.name} (${site.short})

> ${site.description}

## Location & Contact
- **Address:** ${site.address.lines.join(", ")}
- **Phone / WhatsApp:** ${site.phones.map((p) => p.label).join(" / ")}
- **Hours:** Monday to Friday, 5:00 PM – 7:30 PM (Closed Saturday & Sunday)
- **Google Maps:** ${site.address.mapsUrl}

## Programs Offered
${programs.map((p) => `- **${p.title}:** ${p.desc}`).join("\n")}

## Branches
${branches.map((b) => `- **${b.name}** (${b.location})${b.blurb ? `: ${b.blurb}` : ""}`).join("\n")}

## Frequently Asked Questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Student & Parent Reviews
${testimonials.map((t) => `- "${t.text}" — ${t.name}`).join("\n")}
`;

  return new Response(md, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
