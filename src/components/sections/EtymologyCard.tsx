import { Card } from "@/components/ui/Card";

export const EtymologyCard = () => (
    <Card className="flex flex-col gap-4 border-plum/40 bg-surface-container-low p-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
            <p className="font-mono text-xs font-medium leading-4 text-primary">
                Etymology
            </p>
            <h2 className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface">
                What does 気配 (kehai) mean?
            </h2>
            <p className="text-sm leading-5.5 text-on-surface-variant">
                <span className="font-medium text-on-surface">
                    気配 (kehai)
                </span>{" "}
                is Japanese for a presence, a sign, or the subtle sense that
                someone is there—your friends can see what you’re watching right
                on your Discord profile.
            </p>
        </div>
        <span
            aria-hidden
            className="shrink-0 text-[52px] leading-14 tracking-[-1.8px] text-primary"
        >
            気配
        </span>
    </Card>
);
