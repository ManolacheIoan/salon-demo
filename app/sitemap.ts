import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/theme";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/preturi/", "/confidentialitate/", "/cookies/"].map((p, i) => ({
    url: siteUrl + p,
    changeFrequency: "monthly",
    priority: i === 0 ? 1 : i === 1 ? 0.8 : 0.3,
  }));
}
