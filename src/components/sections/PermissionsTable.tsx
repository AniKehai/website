import { SITES } from "@/data";

const ROWS = [
    {
        permission: `Host permissions (${SITES.length} sites)`,
        purpose: `Allows content scripts to run exclusively on the ${SITES.length} listed anime streaming domains to read playback state.`,
    },
    {
        permission: "storage",
        purpose:
            "Saves your local preferences (Privacy toggle, Broadcast toggle) and your Discord OAuth2 session locally on your device.",
    },
    {
        permission: "identity / OAuth2",
        purpose:
            "Authenticates directly with Discord’s official OAuth2 endpoint so the extension can open a Rich Presence WebSocket.",
    },
];

const HEAD =
    "px-4 py-3 text-left text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant";

export const PermissionsTable = () => (
    <div className="overflow-x-auto rounded-base border bg-surface-container">
        <table className="w-full min-w-md table-fixed border-collapse">
            <colgroup>
                <col className="w-[28%]" />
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
                {ROWS.map(({ permission, purpose }) => (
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
