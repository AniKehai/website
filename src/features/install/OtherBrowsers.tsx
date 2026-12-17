import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { INSTALL_TARGETS } from "@/features/install/browsers";
import { CardTitle } from "@/shared/ui/CardTitle";

export const OtherBrowsers = ({ currentId }: { currentId?: string }) => (
    <section className="flex flex-col gap-4">
        {currentId && <CardTitle>Other browsers</CardTitle>}
        <ul className="flex flex-col gap-3 sm:flex-row">
            {INSTALL_TARGETS.filter(({ id }) => id !== currentId).map(
                ({ id, label, icon: Icon }) => (
                    <li key={id} className="flex-1">
                        <Link
                            href={`/install/${id}`}
                            className="flex items-center justify-between rounded-base border bg-surface-container p-4 transition-colors hover:border-outline/50"
                        >
                            <span className="flex items-center gap-2.5 text-sm font-medium leading-5 text-on-surface">
                                <Icon
                                    size={20}
                                    aria-hidden
                                    className="text-primary"
                                />
                                Install on {label}
                            </span>
                            <LuArrowRight
                                size={18}
                                aria-hidden
                                className="text-primary"
                            />
                        </Link>
                    </li>
                ),
            )}
        </ul>
    </section>
);
