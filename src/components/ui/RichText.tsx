/** Renders `code` and **bold** markers inside a plain string. */
export const RichText = ({ text }: { text: string }) =>
    text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) => {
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
        return part;
    });
