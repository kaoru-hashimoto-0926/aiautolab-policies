import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-facts";

export const dynamic = "force-static";

/** /robots.txt（検索エンジン・AI のクローラーを含め、すべて許可） */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
