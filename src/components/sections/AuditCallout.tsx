import { LuArrowUpRight } from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { CardTitle } from "@/components/ui/CardTitle";
import { GITHUB_REPO_URL } from "@/data";

export const AuditCallout = () => (
    <section className="flex flex-col gap-4 rounded-lg border border-plum/40 bg-surface-container p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
            <CardTitle>
                MIT Open Source — verify every permission in code
            </CardTitle>
            <p className="text-sm leading-5.5 text-on-surface-variant">
                Inspect the manifest, OAuth2 flow, and content scripts directly
                on GitHub.
            </p>
        </div>
        <Button
            href={GITHUB_REPO_URL}
            size="card"
            trailingIcon={LuArrowUpRight}
        >
            Inspect on GitHub
        </Button>
    </section>
);
