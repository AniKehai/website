import Link from "next/link";
import { isExternal } from "@/shared/links";

/** Renders `code`, **bold** and [link](/href) markers inside a plain string. */
export const RichText = ({ text }: { text: string }) =>
    text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const key = `${i}-${part}`;
        if (part.startsWith("`")) {
            return (
                <code
                    key={key}
                    className="font-mono text-xs font-medium text-on-surface"
                >
                    {part.slice(1, -1)}
                </code>
            );
        }
        if (part.startsWith("**")) {
            return (
                <strong key={key} className="font-medium text-on-surface">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        const link = part.match(/^\[(.+)\]\((.+)\)$/);
        if (link) {
            return (
                <Link
                    key={key}
                    href={link[2]}
                    target={isExternal(link[2]) ? "_blank" : undefined}
                    rel={isExternal(link[2]) ? "noreferrer" : undefined}
                    className="text-primary underline underline-offset-2 transition-opacity hover:opacity-80"
                >
                    {link[1]}
                </Link>
            );
        }
        return part;
    });
