import type { InstallGuide } from "@/features/install/browsers";
import { Card } from "@/shared/ui/Card";
import { CopyField } from "@/shared/ui/CopyField";
import { RichText } from "@/shared/ui/RichText";
import { StepNumber } from "@/shared/ui/StepNumber";

interface InstallStepsProps {
    browser: string;
    steps: InstallGuide["steps"];
}

export const InstallSteps = ({ browser, steps }: InstallStepsProps) => (
    <Card className="flex flex-col gap-6 bg-surface-container-low p-8">
        <h2 className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface">
            {browser} install steps
        </h2>
        <ol className="flex flex-col gap-5">
            {steps.map(({ title, body, code }, index) => (
                <li key={title} className="flex items-start gap-4">
                    <StepNumber size="lg">{index + 1}</StepNumber>
                    <div
                        className={`flex min-w-0 flex-1 flex-col ${code ? "gap-2" : "gap-1"}`}
                    >
                        <h3 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                            {title}
                        </h3>
                        <p className="text-sm leading-5.5 text-on-surface-variant">
                            <RichText text={body} />
                        </p>
                        {code && <CopyField value={code} />}
                    </div>
                </li>
            ))}
        </ol>
    </Card>
);
