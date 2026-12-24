const rows = (siteCount: number) => [
    {
        permission: "host_permissions",
        purpose: `Allows playback detection on ${siteCount} supported sites and their embedded players. Discord handles sign-in and Rich Presence, graphql.anilist.co supplies cover art, and api.anikehai.app handles profiles, membership, settings, watch time, public data and usage reports.`,
    },
    {
        permission: "storage",
        purpose:
            "Keeps your settings, sign-in tokens, profile, playback state, pending watch time and reporting preferences in your browser.",
    },
    {
        permission: "tabs",
        purpose:
            "Uses tab IDs and URL changes to track playback, clear activity when you leave, rescan supported tabs and complete the fallback Discord sign-in flow.",
    },
    {
        permission: "scripting",
        purpose:
            "Runs the bundled playback detector in open supported tabs and player frames at startup or when you rescan tabs.",
    },
    {
        permission: "alarms",
        purpose:
            "Schedules batched watch-time uploads and retries when you enable the public leaderboard and have time waiting to sync.",
    },
    {
        permission: "identity (Chromium)",
        purpose:
            "Opens Discord’s sign-in window and handles the callback. Where the browser identity flow is unavailable, sign-in returns through anikehai.app/auth in a tab.",
    },
];

const HEAD =
    "px-4 py-3 text-left text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant";

export const PermissionsTable = ({ siteCount }: { siteCount: number }) => (
    <div className="min-w-0 rounded-base border bg-surface-container">
        <table className="block w-full table-fixed sm:table border-collapse">
            <colgroup className="max-sm:hidden">
                <col className="w-[32%]" />
                <col />
            </colgroup>
            <thead className="max-sm:sr-only max-sm:whitespace-normal">
                <tr className="border-b bg-surface-container-low">
                    <th scope="col" className={HEAD}>
                        Permission
                    </th>
                    <th scope="col" className={HEAD}>
                        Purpose & scope
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y max-sm:block">
                {rows(siteCount).map(({ permission, purpose }) => (
                    <tr key={permission} className="max-sm:block">
                        <th
                            scope="row"
                            className="block px-4 pt-3 text-left align-top sm:table-cell sm:pb-3 font-mono text-xs font-medium leading-4 text-primary"
                        >
                            {permission}
                        </th>
                        <td className="block px-4 pt-1 pb-3 align-top sm:table-cell sm:pt-3 text-sm leading-5.5 text-on-surface-variant">
                            {purpose}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
