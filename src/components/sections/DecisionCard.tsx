import { LuCheck } from "react-icons/lu";
import { Button } from "@/components/ui/Button";

interface DecisionCardProps {
    title: string;
    items: string[];
    /** Highlighted card: primary outline, check bullets and a CTA. */
    cta?: { href: string; label: string };
}

export const DecisionCard = ({ title, items, cta }: DecisionCardProps) => (
    <section
        className={`flex flex-1 flex-col gap-3 rounded-lg border bg-surface-container-low p-6 ${
            cta ? "border-primary/40" : ""
        }`}
    >
        <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
            {title}
        </h2>
        <ul className="flex flex-col gap-2 text-sm leading-5.5 text-on-surface-variant">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                    {cta ? (
                        <LuCheck
                            size={10}
                            aria-hidden
                            className="shrink-0 text-success"
                        />
                    ) : (
                        <span aria-hidden>•</span>
                    )}
                    <span>{item}</span>
                </li>
            ))}
        </ul>
        {cta && (
            <div className="pt-2">
                <Button href={cta.href} size="card" className="w-full">
                    {cta.label}
                </Button>
            </div>
        )}
    </section>
);
