import type { MetadataRoute } from "next";
import { origin } from "@/shared/seo/metadata";

export default function robots(): MetadataRoute.Robots {
    // Allow crawlers to see noindex on previews, admin and sign-in pages.
    return {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: `${origin}/sitemap.xml`,
    };
}
