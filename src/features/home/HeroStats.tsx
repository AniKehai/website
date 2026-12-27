import type { IconType } from "react-icons";
import {
    LuActivity,
    LuCodeXml,
    LuGlobe,
    LuPanelsTopLeft,
    LuUsers,
} from "react-icons/lu";
import { getSites, getStats } from "@/shared/api/queries";
import { formatCompact } from "@/shared/format";

interface StatProps {
    icon: IconType;
    value: string;
    label: string;
}

function Stat({ icon: Icon, value, label }: StatProps) {
    return (
        <div className="flex min-w-0 flex-col items-center gap-1 text-center md:border-l md:first:border-l-0 lg:grid lg:grid-cols-[auto_auto] lg:justify-center lg:gap-x-3 xl:gap-x-4 lg:text-left">
            <dt className="text-balance text-xs font-medium leading-4 text-on-surface-variant max-[360px]:text-[11px] lg:col-start-2 lg:row-start-2 lg:text-sm">
                {label}
            </dt>
            <dd className="order-first flex items-center gap-2 font-display text-xl font-bold leading-tight tracking-tight tabular-nums sm:text-2xl lg:contents">
                <span className="hidden text-primary sm:flex lg:col-start-1 lg:row-start-1 lg:row-end-3 lg:size-11 lg:items-center lg:justify-center lg:rounded-md lg:bg-primary/8">
                    <Icon
                        aria-hidden
                        className="size-5 lg:size-6"
                        strokeWidth={1.75}
                    />
                </span>
                <span className="lg:col-start-2 lg:row-start-1 lg:text-[28px]">
                    {value}
                </span>
            </dd>
        </div>
    );
}

export async function HeroStats() {
    const [stats, sites] = await Promise.all([getStats(), getSites()]);
    return (
        <dl
            aria-label="About AniKehai"
            className={`grid gap-y-3 border-t py-4 sm:gap-y-5 sm:py-8 lg:py-10 ${
                stats
                    ? "grid-cols-6 max-md:[&>div]:col-span-2 max-md:[&>div:nth-child(-n+2)]:col-span-3 md:grid-cols-5"
                    : "grid-cols-3"
            }`}
        >
            <Stat icon={LuPanelsTopLeft} value="100%" label="Browser native" />
            <Stat icon={LuCodeXml} value="MIT" label="Open source" />
            <Stat
                icon={LuGlobe}
                value={String(sites.length)}
                label="Supported sites"
            />
            {stats && (
                <>
                    <Stat
                        icon={LuActivity}
                        value={formatCompact(stats.dailyActiveUsers)}
                        label="Active today"
                    />
                    <Stat
                        icon={LuUsers}
                        value={formatCompact(stats.weeklyActiveUsers)}
                        label="Active this week"
                    />
                </>
            )}
        </dl>
    );
}
