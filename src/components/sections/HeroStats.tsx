import { HeroLeft } from "@/components/sections/HeroLeft";
import { getStats } from "@/lib/cached-api";

export const HeroStats = async () => {
    const stats = await getStats();
    return <HeroLeft stats={stats} />;
};
