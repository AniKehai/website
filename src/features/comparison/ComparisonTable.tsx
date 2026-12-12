import { COMPARISON_ROWS } from "@/features/comparison/content";
import { Card } from "@/shared/ui/Card";

export const ComparisonTable = () => (
    <Card className="relative overflow-clip bg-surface-container-low">
        <div className="overflow-x-auto">
            <table className="w-full min-w-xl table-fixed border-collapse text-left">
                <thead>
                    <tr className="border-b bg-surface-container">
                        <th
                            scope="col"
                            className="px-5 py-3.5 text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant"
                        >
                            Feature
                        </th>
                        <th
                            scope="col"
                            className="px-5 py-3.5 text-lg font-semibold leading-6 tracking-[-0.2px] text-primary"
                        >
                            AniKehai
                        </th>
                        <th
                            scope="col"
                            className="px-5 py-3.5 text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface-variant"
                        >
                            PreMiD
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y text-sm leading-5.5">
                    {COMPARISON_ROWS.map(({ feature, anikehai, premid }) => (
                        <tr key={feature}>
                            <th
                                scope="row"
                                className="px-5 py-3.5 font-normal text-on-surface"
                            >
                                {feature}
                            </th>
                            <td
                                className={`px-5 py-3.5 ${
                                    anikehai.positive
                                        ? "font-medium text-success"
                                        : "text-on-surface"
                                }`}
                            >
                                {anikehai.text}
                            </td>
                            <td className="px-5 py-3.5 text-on-surface-variant">
                                {premid}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        {/* Top inner-edge highlight, drawn above the header row */}
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_var(--border-highlight)]"
        />
    </Card>
);
