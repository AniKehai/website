import Image from "next/image";
import Link from "next/link";
import { guidePath, pageMetadata } from "@/shared/seo/metadata";
import { CardTitle } from "@/shared/ui/CardTitle";
import { Container } from "@/shared/ui/Section";

export const metadata = pageMetadata(
    "/guides/anime-discord-rpc",
    "Anime Discord RPC without a desktop companion app",
    "See how Discord Rich Presence works for anime, what changes when you pause and how to hide episode spoilers or stop sharing from your browser.",
);

const link = "text-primary underline underline-offset-4";

export default function RpcGuide() {
    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-8 py-12">
                <header className="flex flex-col gap-4">
                    <h1 className="font-display text-[32px] font-semibold leading-tight tracking-tight md:text-5xl">
                        How anime Discord RPC works in your browser
                    </h1>
                    <p className="text-lg leading-7 text-on-surface-variant">
                        Discord Rich Presence (RPC) gives your profile an
                        activity card that follows playback. A custom status
                        stays as you typed it. An activity card can change
                        episodes, show the current time and react when you
                        pause.
                    </p>
                </header>
                <section className="flex flex-col gap-3">
                    <CardTitle>Do I need a desktop app?</CardTitle>
                    <p>
                        AniKehai connects to Discord from your browser. Install
                        the extension where you watch, link Discord once and
                        play an episode on a{" "}
                        <Link className={link} href="/sites">
                            supported site
                        </Link>
                        . You can also use a{" "}
                        <Link className={link} href="/install/android">
                            compatible Android browser
                        </Link>
                        .
                    </p>
                    <Link className={link} href={guidePath}>
                        Set up your first activity
                    </Link>
                </section>
                <figure className="flex flex-col gap-3">
                    <Image
                        src="/images/og-image-1200x630.png"
                        width={1200}
                        height={630}
                        className="rounded-lg border"
                        unoptimized
                        alt="AniKehai’s Now tab showing episode 7 on Miruro, playback progress and privacy controls"
                    />
                    <figcaption className="text-sm text-on-surface-variant">
                        In this{" "}
                        <Link className={link} href="/sites/miruro">
                            Miruro example
                        </Link>
                        , Now shows episode 7 at 10:56. Check this panel first
                        if Discord shows a different episode.
                    </figcaption>
                </figure>
                <section className="flex flex-col gap-3">
                    <CardTitle>What can friends see?</CardTitle>
                    <dl className="divide-y rounded-lg border bg-surface-container-low">
                        {[
                            [
                                "Playing",
                                "With progress enabled, the activity shows a timer once the player reports the current time and duration.",
                            ],
                            [
                                "Paused",
                                "The episode stays on your profile. The pause icon replaces the play icon and the progress bar disappears.",
                            ],
                            [
                                "Avoid spoilers",
                                "Turn off Show Episode Title to keep the episode number while hiding its name.",
                            ],
                            [
                                "Keep a session private",
                                "Go Incognito shows a generic Private Session. Hide Activity clears the activity card entirely.",
                            ],
                        ].map(([title, text]) => (
                            <div className="p-5" key={title}>
                                <dt className="font-semibold">{title}</dt>
                                <dd className="mt-1 text-on-surface-variant">
                                    {text}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <p>
                        If Now has the right episode but your profile is empty,
                        check Discord’s activity privacy settings and follow the{" "}
                        <Link className={link} href="/troubleshooting">
                            RPC checklist
                        </Link>
                        .
                    </p>
                </section>
            </Container>
        </main>
    );
}
