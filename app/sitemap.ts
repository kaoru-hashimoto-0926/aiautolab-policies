import type { MetadataRoute } from "next";
import { apps, hasDetailPage } from "./data";
import { SITE_URL } from "./site-facts";

export const dynamic = "force-static";

/** /sitemap.xml（正規 URL だけを載せる。旧 URL・別名 slug の転送ページは載せない） */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about/", "/contact/", "/legal/", "/legal/privacy/", "/legal/terms/"];
  for (const app of apps) {
    if (app.slug === "build-diary" || hasDetailPage(app)) pages.push(`/apps/${app.slug}/`);
    pages.push(`/apps/${app.slug}/privacy/`, `/apps/${app.slug}/terms/`);
    if (app.slug === "droneworlds") pages.push(`/apps/${app.slug}/tokushoho/`);
  }
  return pages.map((path) => ({ url: `${SITE_URL}${path}` }));
}
