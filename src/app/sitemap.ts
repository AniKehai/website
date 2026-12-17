import type { MetadataRoute } from "next";
import { INSTALL_TARGETS } from "@/features/install/browsers";
import { getSites } from "@/shared/api/queries";
import { guidePath, origin } from "@/shared/seo/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const sites = await getSites();
    const paths = [
        "/",
        guidePath,
        "/about",
        "/compare/premid",
        "/changelog",
        "/troubleshooting",
        "/privacy",
        ...INSTALL_TARGETS.map(({ id }) => `/install/${id}`),
        ...sites.map(({ key }) => `/sites/${encodeURIComponent(key)}`),
    ];
    return paths.map((path) => ({ url: new URL(path, origin).href }));
}
