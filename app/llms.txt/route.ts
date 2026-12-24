import { disclaimer, faqs, features, plans, rupees, steps } from "@/lib/content";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description}

Website: ${SITE.url}
Log in or create an account: ${SITE.portalUrl}
Contact: ${SITE.email}, ${SITE.phone}

## Features

${features.map((f) => `- ${f.title}: ${f.text}`).join("\n")}

## Setup

${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

## Pricing (per month, plus 5% service tax)

${plans.map((p) => `- ${p.name}: ${rupees(p.price)}, ${p.invoices} FBR invoices`).join("\n")}

## Questions

${faqs.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

${disclaimer}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
