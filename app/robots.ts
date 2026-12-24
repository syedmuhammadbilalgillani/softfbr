import { SITE } from "@/lib/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Search and AI answer crawlers are all allowed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
