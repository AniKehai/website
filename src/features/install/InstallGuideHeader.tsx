import { LuDownload } from "react-icons/lu";
import {
    type InstallGuide,
    type InstallTarget,
    LAST_UPDATED,
} from "@/features/install/browsers";
import { Button } from "@/shared/ui/Button";

interface InstallGuideHeaderProps {
    version: string | null;
    target: InstallTarget;
    guide: InstallGuide;
}

export const InstallGuideHeader = ({
    version,
    target,
    guide,
}: InstallGuideHeaderProps) => (
    <header className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 font-mono text-xs font-medium leading-4 text-primary">
                    {version && `v${version} · `}
                    {target.badge}
                </span>
                <span className="font-mono text-xs font-medium leading-4 text-on-surface-variant">
                    Updated {LAST_UPDATED}
                </span>
            </div>
            <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                {guide.title}
            </h1>
            <p className="max-w-2xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                {guide.intro}
            </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href={target.href} icon={LuDownload}>
                {target.cta}
            </Button>
            <Button href="/troubleshooting" variant="secondary" size="lgSlim">
                Troubleshooting checklist
            </Button>
        </div>
    </header>
);
