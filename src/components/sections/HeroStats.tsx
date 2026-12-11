import { HeroLeft } from "@/components/sections/HeroLeft";
import { getSites, getStats } from "@/lib/cached-api";

export const HeroStats = async () => {
    const [stats, sites] = await Promise.all([getStats(), getSites()]);
    return <HeroLeft stats={stats} siteCount={sites.length} />;
};
