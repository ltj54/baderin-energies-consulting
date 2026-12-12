import type { MetadataRoute } from "next";
import { isProduction, siteUrl } from "../../site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return isProduction ? [{ url: `${siteUrl}/` }] : [];
}
