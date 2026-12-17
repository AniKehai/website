import { COMPARISON_ROWS } from "@/features/comparison/content";
import { Card } from "@/shared/ui/Card";

export const ComparisonTable = () => (
    <Card className="relative overflow-clip bg-surface-container-low">
        <div className="min-w-0 wrap-anywhere">
            <table className="block w-full sm:table table-fixed border-collapse text-left">
                <thead className="max-sm:sr-only max-sm:whitespace-normal">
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
                <tbody className="divide-y max-sm:block text-sm leading-5.5">
                    {COMPARISON_ROWS.map(({ feature, anikehai, premid }) => (
                        <tr key={feature} className="max-sm:block max-sm:p-4">
                            <th
                                scope="row"
                                className="block font-semibold sm:table-cell sm:px-5 sm:py-3.5 sm:font-normal text-on-surface"
                            >
                                {feature}
                            </th>
                            <td
                                className={`block pt-3 sm:table-cell sm:px-5 sm:py-3.5 ${
                                    anikehai.positive
                                        ? "font-medium text-success"
                                        : "text-on-surface"
                                }`}
                            >
                                <span
                                    aria-hidden
                                    className="block text-xs font-medium text-primary sm:hidden"
                                >
                                    AniKehai
                                </span>
                                {anikehai.text}
                            </td>
                            <td className="block pt-3 text-on-surface-variant sm:table-cell sm:px-5 sm:py-3.5">
                                <span
                                    aria-hidden
                                    className="block text-xs font-medium text-on-surface-variant sm:hidden"
                                >
                                    PreMiD
                                </span>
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
