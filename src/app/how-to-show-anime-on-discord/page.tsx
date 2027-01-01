import Link from "next/link";
import { OtherBrowsers } from "@/features/install/OtherBrowsers";
import { guidePath, pageMetadata } from "@/shared/seo/metadata";
import { CardTitle } from "@/shared/ui/CardTitle";
import { Container } from "@/shared/ui/Section";

export const metadata = pageMetadata(
    guidePath,
    "How to Show What Anime You’re Watching on Discord",
    "Set up anime Rich Presence in your browser, link Discord, check what friends can see and hide episode titles to avoid spoilers.",
);

const link = "text-primary underline underline-offset-4";
const checks = [
    [
        "Site · Not detected",
        "Compare the hostname in your address bar with the supported domains. Open an episode on a listed domain and reload the tab if it was open before you installed AniKehai.",
    ],
    [
        "Playback · Waiting for player",
        "Start the video and wait for its timer to move. If an embedded player never starts, try another player on the same episode page.",
    ],
    [
        "Presence · Disabled",
        "Open Privacy in the extension and switch off Hide Activity when you’re ready to share again.",
    ],
    [
        "Presence · Sent to Discord",
        "AniKehai has sent the update. If friends still can’t see it, check activity sharing in Discord and confirm that you linked the account they’re looking at.",
    ],
];
export default function Guide() {
    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-9 py-12">
                <header className="flex flex-col gap-4">
                    <h1 className="font-display text-[32px] font-semibold leading-tight tracking-tight md:text-5xl">
                        How to show what anime you’re watching on Discord
                    </h1>
                    <p className="text-lg leading-7 text-on-surface-variant">
                        Install AniKehai in the browser where you watch anime,
                        link your Discord account and play an episode on a
                        supported site. Discord Rich Presence can then show the
                        series, episode and playback progress on your profile.
                        <Link className={link} href="/guides/anime-discord-rpc">
                            See how anime RPC works without a desktop app
                        </Link>
                        .
                    </p>
                </header>
                <section className="flex flex-col gap-3">
                    <CardTitle>1. Choose your browser</CardTitle>
                    <p>
                        On desktop, use the Chrome Web Store for Chrome, Brave,
                        Opera or Vivaldi. Firefox and Edge have their own add-on
                        stores. On a phone, start with the Android guide.
                    </p>
                    <OtherBrowsers />
                </section>
                <section className="flex flex-col gap-3">
                    <CardTitle>
                        2. Link Discord and choose what friends can see
                    </CardTitle>
                    <p>
                        Open AniKehai from your browser toolbar and select{" "}
                        <strong>Link with Discord</strong>. Check the account
                        shown on the approval screen, especially if you use more
                        than one Discord account.
                    </p>
                    <p>
                        To avoid spoilers, turn off{" "}
                        <strong>Show Episode Title</strong>. You can leave{" "}
                        <strong>Show Progress Bar</strong> on. To hide the
                        series and episode together, use{" "}
                        <strong>Go Incognito</strong>. To stop sharing
                        altogether, turn on <strong>Hide Activity</strong>.
                    </p>
                </section>
                <section className="flex flex-col gap-3">
                    <CardTitle>
                        3. Start an episode and check your profile
                    </CardTitle>
                    <p>
                        Open a player on a{" "}
                        <Link className={link} href="/sites">
                            supported anime site
                        </Link>
                        . A series listing alone won’t start playback. Once the
                        video is playing, open your Discord profile and check
                        the activity card. Pause the video and see whether the
                        card updates.
                    </p>
                    <p>
                        If you use a mirror, check its exact domain in the{" "}
                        <Link className={link} href="/sites/hianime">
                            HiAnime
                        </Link>
                        ,{" "}
                        <Link className={link} href="/sites/animepahe">
                            AnimePahe
                        </Link>{" "}
                        or{" "}
                        <Link className={link} href="/sites/miruro">
                            Miruro
                        </Link>{" "}
                        setup guide.
                    </p>
                </section>
                <section className="flex flex-col gap-4">
                    <CardTitle>
                        Why isn’t my anime showing on Discord?
                    </CardTitle>
                    <p>
                        Open Diagnostics in AniKehai while the video is playing.
                        Match the status you see to the next step below.
                    </p>
                    <dl className="divide-y rounded-lg border bg-surface-container-low">
                        {checks.map(([status, step]) => (
                            <div className="p-5" key={status}>
                                <dt className="font-semibold">{status}</dt>
                                <dd className="mt-1 text-on-surface-variant">
                                    {step}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <Link className={link} href="/troubleshooting">
                        Run the Discord Rich Presence troubleshooting checklist
                    </Link>
                </section>
            </Container>
        </main>
    );
}
