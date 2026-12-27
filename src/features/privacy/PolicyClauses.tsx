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
            <PolicyText text="**AniKehai** is an independent, non-commercial, open-source software project published and maintained by **Minkxx** (“Project Maintainer”, “we”, or “us”) under the MIT License. For the purposes of applicable data protection laws (including GDPR, UK GDPR, and CCPA/CPRA), the Project Maintainer acts as the sole controller of the extension’s client-side operations and of the AniKehai API (api.anikehai.app) described below." />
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
            <PolicyText text="Linking Discord creates or updates your AniKehai account at api.anikehai.app. Discord activity works without public leaderboard participation. We do not sell or rent your data. The extension processes tab changes and current page addresses to detect episodes, handle sign-in and clear stale activity. It does not query your saved browser history." />
            <div className="grid gap-3 md:grid-cols-2">
                <PolicyMiniCard
                    title="Supported Site Metadata"
                    body={`On the ${siteCount} supported sites and their players, the extension reads the watch page address, series title, episode information, artwork and playback state. A session snapshot helps the popup show current playback. Discord receives the activity details you enable, which can include the site name, artwork and timing. The activity does not include the watch page address.`}
                />
                <PolicyMiniCard
                    title="Discord account"
                    body="Our API uses your Discord access token to sign you in and issue a session token. It stores your Discord ID, username, display name, avatar hash, server membership and preferences. Our bot may also save your profile and membership when you join the Discord server, even before you link the extension."
                />
                <PolicyMiniCard
                    title="Watch time"
                    body="Public leaderboard is off for new accounts. Existing accounts keep their setting. When enabled, the extension uploads eligible watch time in batches with a stream ID and sequence number to prevent double counting. These uploads omit episode names and watch page addresses. We keep daily, weekly, monthly and all-time totals."
                />
                <PolicyMiniCard
                    title="Public rankings"
                    body="If you enable the leaderboard and belong to our Discord server, anyone can see your Discord ID, username, display name, avatar, rank and watch time. The weekly leader’s profile may also appear in the website’s Discord preview. The bot uses watch time to assign server roles."
                />
                <PolicyMiniCard
                    title="Optional usage statistics"
                    body="When enabled, daily usage statistics include your browser, operating system, extension version and a random installation ID that links reports from the same installation. Daily usage statistics are on by default in Chrome and Edge. You can switch them off before linking Discord or later in Account. In Firefox, reports are off by default. They require both Firefox’s optional technical and interaction data permission and the Daily usage statistics switch. You can stop reports in Account or in Firefox’s Add-ons Manager. Reports can be sent without signing in."
                />
                <PolicyMiniCard
                    title="Website & Analytics"
                    body="The website loads changelogs, public rankings and usage counts from our API. On supported browsers, anikehai.app can ask the extension for its installed version, sign-in status, Discord connection status and activity setting. This status check does not return account tokens or episode details."
                />
            </div>
        </PolicySection>

        <PolicySection
            id="permissions"
            number="03"
            title="Browser Permissions & Justification"
        >
            <PolicyText text="The extension uses these permissions for playback detection, Discord sign-in, presence updates and optional watch-time sync." />
            <PermissionsTable siteCount={siteCount} />
            <PolicyMiniCard
                title="Firefox data permissions"
                body="Firefox asks for authentication and personally identifying information because signing in uses your Discord access token and profile, including your Discord ID. Rich Presence uses browsing activity (the supported site name), website content (anime title, episode and artwork) and website activity (play, pause and progress). You can hide activity or disable individual sites. These permissions do not enable public rankings or daily usage statistics."
            />
        </PolicySection>

        <PolicySection
            id="third-party"
            number="04"
            title="Third-Party Services & Data Transfers"
        >
            <PolicyText text="The extension and our API use the following services. Each service has its own privacy policy." />
            <div className="flex flex-col gap-3">
                <PolicyMiniCard
                    title="Discord Inc. (OAuth2 & WebSocket Gateway)"
                    body="Discord handles authorization, profile and server membership checks. It receives Rich Presence updates directly from your browser over an encrypted connection. Your Discord activity settings affect who can see these updates."
                />
                <PolicyMiniCard
                    title="Cloudflare (AniKehai API hosting)"
                    body="Cloudflare processes requests to api.anikehai.app. Our API uses the connecting IP address to limit requests and protect service availability. The extension does not request GPS coordinates."
                />
                <PolicyMiniCard
                    title="AniList (Optional Cover Art Fallback)"
                    body="When a usable cover is missing, the extension may send the anime title or AniList ID to AniList to find artwork."
                />
                <PolicyMiniCard
                    title="Site icons and episode information"
                    body="Google’s favicon service can receive domains from the supported sites list to display their icons, including sites you have never visited. Supported sites may receive series or episode identifiers when their own services supply missing details. Image hosts receive requests for profile pictures and artwork."
                />
            </div>
        </PolicySection>

        <PolicySection
            id="retention"
            number="05"
            title="Data Retention, Controls & User Rights"
        >
            <PolicyText text="Local extension storage holds settings, authorization tokens, cached profile data and pending watch time. Session storage holds the current activity and connection status. The AniKehai API session token expires after 7 days. Discord authorization tokens have their own expiry and refresh cycle." />
            <div className="grid gap-3 md:grid-cols-2">
                <PolicyMiniCard
                    titleSize="sm"
                    title="Go Incognito"
                    body="Shows “Anime — Private Session” on Discord without the title, episode details, site, artwork or progress. Play or pause state can still appear. New watch time does not count while this is on."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Hide Activity"
                    body="Clears AniKehai’s Discord activity and pauses watch-time tracking. It leaves your Discord online status alone. You can also disable individual sites."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Public leaderboard"
                    body="In Account, turn off Public leaderboard to stop new watch-time uploads and leave public rankings. Once the server confirms your choice, the extension discards unsynced time. Cached results may take time to refresh. This does not delete existing server records. The Daily usage statistics switch is separate."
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
