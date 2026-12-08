interface SectionHeadingProps {
    title: string;
    description: string;
    align?: "left" | "center";
}

export const SectionHeading = ({
    title,
    description,
    align = "left",
}: SectionHeadingProps) => (
    <div
        className={
            align === "center"
                ? "flex flex-col items-center gap-2 text-center"
                : "flex flex-col gap-1.5"
        }
    >
        <h2 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
            {title}
        </h2>
        <p className="text-sm leading-5.5 text-on-surface-variant">
            {description}
        </p>
    </div>
);
