import { PermissionsTable } from "@/features/privacy/PermissionsTable";
import {
    PolicyMiniCard,
    PolicySection,
    PolicyText,
} from "@/features/privacy/PolicySection";
import {
    DISCORD_SERVER_URL,
    GITHUB_REPO_URL,
    ISSUES_URL,
} from "@/shared/links";

const LABEL =
    "text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant";

export const PolicyClauses = ({ siteCount }: { siteCount: number }) => (
    <div className="flex flex-col gap-6">
        <PolicySection
            id="legal-entity"
            number="01"
            aside="Controller & Operator"
            title="Legal Entity & Data Controller"
        >
            <PolicyText text="**AniKehai** is an independent, non-commercial, open-source software project published and maintained by **Minkxx** (“Project Maintainer”, “we”, or “us”) under the MIT License. For the purposes of applicable data protection laws (including GDPR, UK GDPR, and CCPA/CPRA), the Project Maintainer acts as the sole controller of the extension’s client-side operations and of the AniKehai API (api.anikehai.workers.dev) described below." />
            <dl className="grid gap-3 rounded-base border bg-surface-container p-4 sm:grid-cols-2">
                <div className="flex flex-col">
                    <dt className={LABEL}>Operator / Maintainer</dt>
                    <dd className="text-sm leading-5.5 text-on-surface">
                        AniKehai Project (Minkxx)
                    </dd>
                </div>
                <div className="flex flex-col gap-1">
                    <dt className={LABEL}>Source repository</dt>
                    <dd className="font-mono text-xs font-medium leading-4 text-primary">
                        <a
                            href={GITHUB_REPO_URL}
                            target="_blank"
                            rel="noreferrer"
                        >
                            github.com/AniKehai/extension
                        </a>
                    </dd>
                </div>
                <div className="flex flex-col">
                    <dt className={LABEL}>Legal & privacy contact</dt>
                    <dd className="text-sm leading-5.5 text-primary">
                        <a href={ISSUES_URL} target="_blank" rel="noreferrer">
                            GitHub Issues / Security Advisories
                        </a>
                    </dd>
                </div>
                <div className="flex flex-col">
                    <dt className={LABEL}>Affiliation status</dt>
                    <dd className="text-sm leading-5.5 text-on-surface-variant">
                        Independent · Not affiliated with Discord Inc.
                    </dd>
                </div>
            </dl>
        </PolicySection>

        <PolicySection
            id="information"
            number="02"
            title="Information We Process"
        >
            <PolicyText text="AniKehai is a browser extension with an optional account backed by the AniKehai API, a Cloudflare Worker at api.anikehai.workers.dev. We do not sell or rent your data, and we do not collect your browsing history." />
            <div className="grid gap-3 md:grid-cols-2">
                <PolicyMiniCard
                    title="Supported Site Metadata"
                    body={`On the ${siteCount} supported anime sites only, the extension reads the episode title, episode number, cover artwork URL, and playback timestamps. This is processed in your browser to build your Rich Presence and is sent to Discord.`}
                />
                <PolicyMiniCard
                    title="Account & Leaderboard Data"
                    body="When you sign in, the API exchanges your Discord OAuth token for a 7-day session token. With leaderboard participation enabled, it stores your Discord ID, username, display name, avatar hash, server membership, and watch-time totals (daily, weekly, monthly, all-time). You appear on the public leaderboard only if you are also a member of the AniKehai Discord server."
                />
                <PolicyMiniCard
                    title="Optional usage statistics"
                    body="When enabled, daily usage statistics include your browser, operating system, extension version and a random installation ID that links reports from the same installation. Firefox requires permission and the Account toggle. On Chrome and Edge, you can opt out in Account settings."
                />
                <PolicyMiniCard
                    title="Website & Analytics"
                    body="This website uses no user accounts, no advertising trackers, and no third-party behavioral analytics cookies. It loads public changelog, leaderboard, and usage-count data from the AniKehai API."
                />
            </div>
        </PolicySection>

        <PolicySection
            id="permissions"
            number="03"
            title="Browser Permissions & Justification"
        >
            <PolicyText text="AniKehai requests only the browser permissions it needs to detect anime playback, sign you in, and update your Discord Rich Presence:" />
            <PermissionsTable siteCount={siteCount} />
        </PolicySection>

        <PolicySection
            id="third-party"
            number="04"
            title="Third-Party Services & Data Transfers"
        >
            <PolicyText text="When you actively use AniKehai, your browser communicates directly with the following independent third-party services, each governed by its own privacy policy:" />
            <div className="flex flex-col gap-3">
                <PolicyMiniCard
                    title="Discord Inc. (OAuth2 & WebSocket Gateway)"
                    body="Receives your Rich Presence payload (anime title, episode, cover art, and timestamps) directly over an encrypted WebSocket connection from your browser."
                />
                <PolicyMiniCard
                    title="Cloudflare (AniKehai API hosting)"
                    body="The AniKehai API runs on Cloudflare Workers, so requests from the extension and website are processed on Cloudflare’s infrastructure under its own privacy policy."
                />
                <PolicyMiniCard
                    title="AniList (Optional Cover Art Fallback)"
                    body="When an anime site restricts hotlinking of its cover artwork, AniKehai queries AniList’s public GraphQL API using only the anime title to fetch a displayable cover image."
                />
            </div>
        </PolicySection>

        <PolicySection
            id="retention"
            number="05"
            title="Data Retention, Controls & User Rights"
        >
            <PolicyText text="Your settings live in your browser’s local extension storage. Account data held by the API is limited to what is described above, and you stay in control of it. Session tokens expire after 7 days." />
            <div className="grid gap-3 md:grid-cols-2">
                <PolicyMiniCard
                    titleSize="sm"
                    title="Privacy Mode"
                    body="Masks your title and episode as “Anime — Private Session”."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Activity Toggle"
                    body="Immediately halts all Discord status updates without signing out. You can also disable individual sites."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Leaderboard & Telemetry"
                    body="Turn off leaderboard participation to stop sharing watch-time totals, and turn off usage statistics, in the extension’s settings."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Sign-out & Deletion"
                    body="Signing out or uninstalling the extension erases all local tokens. To request deletion of server-side account data, contact the maintainer using the details in Section 06."
                />
            </div>
        </PolicySection>

        <PolicySection
            id="disclaimers"
            number="06"
            title="Legal Disclaimers, Age & Policy Updates"
        >
            <PolicyText text="AniKehai is provided “as is” without warranty of any kind under the MIT License. Users must meet the minimum age required by Discord’s Terms of Service in their jurisdiction. AniKehai does not host, stream, or distribute any video content." />
            <PolicyText
                text={`Material updates to this policy are published alongside extension releases in our [Changelog](/changelog). For privacy requests, DMCA/legal notices, or security disclosures, contact the maintainer via [GitHub](${GITHUB_REPO_URL}) or the [Discord community server](${DISCORD_SERVER_URL}).`}
            />
        </PolicySection>
    </div>
);
