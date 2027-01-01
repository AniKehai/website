import Link from "next/link";
import { DecisionCard } from "@/features/comparison/DecisionCard";
import { guidePath, pageMetadata } from "@/shared/seo/metadata";
import { CardTitle } from "@/shared/ui/CardTitle";
import { Container } from "@/shared/ui/Section";

export const metadata = pageMetadata(
    "/compare/malsync",
    "AniKehai vs MAL-Sync for anime on Discord",
    "Compare browser-based Discord Rich Presence with anime list tracking. Learn when to use AniKehai, MAL-Sync or both without duplicate activity.",
);

const link = "text-primary underline underline-offset-4";

export default function CompareMalSync() {
    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-8 py-12">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-tight tracking-tight">
                        AniKehai vs MAL-Sync for anime on Discord
                    </h1>
                    <p className="max-w-2xl text-[17px] leading-7 text-on-surface-variant">
                        AniKehai shares the episode you’re playing with friends.
                        MAL-Sync can update your anime list as you watch and
                        also supports Discord Rich Presence.
                    </p>
                </header>
                <div className="flex flex-col gap-4 md:flex-row">
                    <DecisionCard
                        title="Choose AniKehai if"
                        items={[
                            "You want to share anime activity directly from your browser.",
                            "You want to hide episode names or switch to a private session.",
                            "You want to track watch time and join an optional leaderboard.",
                        ]}
                        cta={{ href: guidePath, label: "Set up AniKehai" }}
                    />
                    <DecisionCard
                        title="Choose MAL-Sync if"
                        items={[
                            "You want to update MyAnimeList, AniList or another supported list automatically.",
                            "You want your episode progress saved to a tracking service.",
                            "You already use its list integration and prefer its Discord setup.",
                        ]}
                    />
                </div>
                <section className="flex flex-col gap-3">
                    <CardTitle>How does Discord setup differ?</CardTitle>
                    <p>
                        AniKehai needs the extension and a linked Discord
                        account. The{" "}
                        <a
                            className={link}
                            href="https://github.com/MALSync/MALSync/wiki/Discord-Rich-Presence"
                        >
                            MAL-Sync Discord guide
                        </a>{" "}
                        describes a companion application and the Discord
                        desktop client. Check the{" "}
                        <a className={link} href="https://malsync.moe/">
                            MAL-Sync site list
                        </a>{" "}
                        and{" "}
                        <Link className={link} href="/sites">
                            AniKehai site guides
                        </Link>{" "}
                        for the domain you use.
                    </p>
                </section>
                <section className="flex flex-col gap-3">
                    <CardTitle>Can I use both?</CardTitle>
                    <p>
                        For list updates and a single activity card, keep list
                        tracking enabled in MAL-Sync and use only one tool to
                        publish Discord activity. If you choose AniKehai for
                        that, leave MAL-Sync’s Discord integration off.
                    </p>
                    <Link className={link} href="/compare/premid">
                        Compare AniKehai with PreMiD
                    </Link>
                </section>
            </Container>
        </main>
    );
}
