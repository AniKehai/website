import type { MetadataRoute } from "next";
import { INSTALL_TARGETS } from "@/features/install/browsers";
import { getSiteSlug } from "@/features/sites/helpers";
import { translations } from "@/features/sites/translations";
import { getSites } from "@/shared/api/queries";
import { guidePath, origin } from "@/shared/seo/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const sites = await getSites();
    const paths = [
        "/",
        guidePath,
        "/guides/anime-discord-rpc",
        "/compare/malsync",
        "/sites",
        ...translations.map(({ lang, slug }) => `/${lang}/sites/${slug}`),
        "/about",
        "/compare/premid",
        "/changelog",
        "/troubleshooting",
        "/privacy",
        ...INSTALL_TARGETS.map(({ id }) => `/install/${id}`),
        ...sites.map((site) => `/sites/${getSiteSlug(site)}`),
    ];
    return paths.map((path) => ({ url: new URL(path, origin).href }));
}
