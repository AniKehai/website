const rows = (siteCount: number) => [
    {
        permission: "host_permissions",
        purpose: `Runs content scripts on the ${siteCount} supported anime sites and connects to discord.com and gateway.discord.gg (sign-in and Rich Presence), graphql.anilist.co (cover art fallback), and api.anikehai.workers.dev (account, leaderboard, and telemetry).`,
    },
    {
        permission: "storage",
        purpose:
            "Saves your settings (Privacy Mode, activity toggle, presence options, disabled sites) and your sign-in session locally in the browser.",
    },
    {
        permission: "tabs",
        purpose:
            "Detects which tab is playing an anime on a supported site, and completes the Discord sign-in redirect on Firefox and Android.",
    },
    {
        permission: "scripting",
        purpose:
            "Injects the playback-detection script into supported anime pages so title, episode, and progress can be read.",
    },
    {
        permission: "alarms",
        purpose:
            "Schedules the periodic activity check and clears your presence after a configurable period of inactivity.",
    },
    {
        permission: "identity (Chromium)",
        purpose:
            "Opens Discord’s official OAuth2 sign-in flow in Chromium browsers. Firefox and Android redirect through anikehai.vercel.app/auth instead.",
    },
];

const HEAD =
    "px-4 py-3 text-left text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant";

export const PermissionsTable = ({ siteCount }: { siteCount: number }) => (
    <div className="overflow-x-auto rounded-base border bg-surface-container">
        <table className="w-full min-w-md table-fixed border-collapse">
            <colgroup>
                <col className="w-[32%]" />
                <col />
            </colgroup>
            <thead>
                <tr className="border-b bg-surface-container-low">
                    <th scope="col" className={HEAD}>
                        Permission
                    </th>
                    <th scope="col" className={HEAD}>
                        Purpose & scope
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y">
                {rows(siteCount).map(({ permission, purpose }) => (
                    <tr key={permission}>
                        <th
                            scope="row"
                            className="px-4 py-3 text-left align-top font-mono text-xs font-medium leading-4 text-primary"
                        >
                            {permission}
                        </th>
                        <td className="px-4 py-3 align-top text-sm leading-5.5 text-on-surface-variant">
                            {purpose}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
