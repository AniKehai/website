import { PermissionsTable } from "@/components/sections/PermissionsTable";
import {
    PolicyMiniCard,
    PolicySection,
    PolicyText,
} from "@/components/sections/PolicySection";
import { DISCORD_SERVER_URL, GITHUB_REPO_URL, ISSUES_URL, SITES } from "@/data";

const LABEL =
    "text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant";

export const PolicyClauses = () => (
    <div className="flex flex-col gap-6">
        <PolicySection
            id="legal-entity"
            number="01"
            aside="Controller & Operator"
            title="Legal Entity & Data Controller"
        >
            <PolicyText text="**AniKehai** is an independent, non-commercial, open-source software project published and maintained by **Minkxx** (“Project Maintainer”, “we”, or “us”) under the MIT License. For the purposes of applicable data protection laws (including GDPR, UK GDPR, and CCPA/CPRA), the Project Maintainer acts as the sole controller of the software’s client-side operations." />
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
            <PolicyText text="AniKehai operates entirely inside your browser without a backend server. We do not collect, sell, rent, or transmit your personal browsing history to any AniKehai-operated server." />
            <div className="flex flex-col gap-3 md:flex-row">
                <PolicyMiniCard
                    title="Supported Site Metadata"
                    body={`On the ${SITES.length} supported anime domains only, the extension reads the episode title, episode number, cover artwork URL, and playback timestamps.`}
                />
                <PolicyMiniCard
                    title="Website & Analytics"
                    body="This website uses no user accounts, no advertising trackers, and no third-party behavioral analytics cookies."
                />
            </div>
        </PolicySection>

        <PolicySection
            id="permissions"
            number="03"
            title="Browser Permissions & Justification"
        >
            <PolicyText text="AniKehai requests the minimum browser permissions necessary to detect anime playback and update your Discord Rich Presence:" />
            <PermissionsTable />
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
            <PolicyText text="Because AniKehai stores zero data on external servers, all state resides solely in your browser’s local extension storage and can be cleared or restricted at any time:" />
            <div className="flex flex-col gap-3 md:flex-row">
                <PolicyMiniCard
                    titleSize="sm"
                    title="Privacy Mode"
                    body="Masks your title and episode as “Anime — Private Session”."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Broadcast Toggle"
                    body="Immediately halts all Discord status updates without signing out."
                />
                <PolicyMiniCard
                    titleSize="sm"
                    title="Full Erasure"
                    body="Signing out or uninstalling the extension erases all local tokens."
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
