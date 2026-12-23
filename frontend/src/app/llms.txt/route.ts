import { publishedResources, resourcePreview } from "@/lib/resources";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  if (resourcePreview) return new Response(null, { status: 404 });

  const text = [
    "# VetTrials",
    "",
    "> VetTrials aggregates listings for veterinary clinical trials. Confirm enrollment, eligibility and costs with the institution and your veterinarian.",
    "",
    "## Search and reference",
    "",
    `- [Search veterinary clinical trials](${absoluteUrl("/")})`,
    `- [About VetTrials](${absoluteUrl("/about")})`,
    `- [Data source status](${absoluteUrl("/status")})`,
    `- [Data use and takedown policy](${absoluteUrl("/legal")})`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    "",
    "## Published guides",
    "",
    ...publishedResources.map(({ title, canonical }) => `- [${title}](${absoluteUrl(canonical)})`),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
