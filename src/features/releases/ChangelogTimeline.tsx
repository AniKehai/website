import { LuArrowUpRight, LuDownload } from "react-icons/lu";
import { cleanVersion, formatMonthYear } from "@/shared/format";
import { getReleaseNotesUrl, RELEASES_URL } from "@/shared/links";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { CardTitle } from "@/shared/ui/CardTitle";
import type { ChangelogEntry } from "@/types/api";

const GROUPS = [
    {
        key: "added",
        label: "Feat",
        tone: "border-primary/30 bg-primary/15 text-primary",
    },
    {
        key: "fixed",
        label: "Fixes",
        tone: "border-success/30 bg-success/15 text-success",
    },
    {
        key: "improved",
        label: "Chore",
        tone: "border-plum/50 bg-plum/25 text-on-surface",
    },
] as const;

const EntryCard = ({
    entry,
    latest,
}: {
    entry: ChangelogEntry;
    latest: boolean;
}) => {
    const version = cleanVersion(entry.version);
    const date = formatMonthYear(entry.publishedAt);

    return (
        <Card
            className={`flex flex-col gap-4 bg-surface-container-low p-7 ${
                latest ? "border-primary/40" : ""
            }`}
        >
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-medium leading-4 text-on-surface-variant">
                <span
                    className={
                        latest
                            ? "rounded-full bg-primary px-2.5 py-0.5 text-on-primary"
                            : "rounded-full border bg-surface-container px-2.5 py-0.5 text-primary"
                    }
                >
                    {latest ? `Latest · v${version}` : `v${version}`}
                </span>
                {date && <span>{date}</span>}
            </div>

            <CardTitle>{entry.title}</CardTitle>

            <div className="flex flex-col gap-3">
                {GROUPS.map(({ key, label, tone }) =>
                    entry.changes[key].length > 0 ? (
                        <div key={key} className="flex items-start gap-3">
                            <span
                                className={`mt-0.5 w-14 shrink-0 rounded-full border px-2 py-0.5 text-center font-mono text-xs font-medium leading-4 ${tone}`}
                            >
                                {label}
                            </span>
                            <ul className="flex min-w-0 flex-col gap-1.5 text-sm leading-5.5 text-on-surface-variant">
                                {entry.changes[key].map((change) => (
                                    <li key={change}>{change}</li>
                                ))}
                            </ul>
                        </div>
                    ) : null,
                )}
            </div>

            {latest && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                        href={getReleaseNotesUrl(version)}
                        size="cta"
                        trailingIcon={LuArrowUpRight}
                    >
                        View release notes
                    </Button>
                    <Button
                        href={RELEASES_URL}
                        variant="secondary"
                        size="ctaSecondary"
                        icon={LuDownload}
                    >
                        Download ZIP
                    </Button>
                </div>
            )}
        </Card>
    );
};

export const ChangelogTimeline = ({
    entries,
}: {
    entries: ChangelogEntry[];
}) => (
    <ol className="flex flex-col gap-6 border-l pl-6">
        {entries.map((entry, index) => (
            <li
                key={entry.id}
                className={`relative before:absolute before:top-9 before:left-[-29.5px] before:size-2.5 before:rounded-full ${
                    index === 0 ? "before:bg-primary" : "before:bg-outline"
                }`}
            >
                <EntryCard entry={entry} latest={index === 0} />
            </li>
        ))}
    </ol>
);
