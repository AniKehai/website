import type { ReactNode } from "react";

const WIDTHS = {
    "6xl": "max-w-6xl",
    "5xl": "max-w-5xl",
    "4xl": "max-w-4xl",
    "3xl": "max-w-3xl",
};

interface ContainerProps {
    width?: keyof typeof WIDTHS;
    className?: string;
    children: ReactNode;
}

/** Fixed-max-width shell with the 24px page margin. */
export const Container = ({
    width = "6xl",
    className = "",
    children,
}: ContainerProps) => (
    <div
        className={`mx-auto min-w-0 w-full px-4 sm:px-6 ${WIDTHS[width]} ${className}`}
    >
        {children}
    </div>
);

interface SectionProps extends ContainerProps {
    id?: string;
    /** Bottom hairline; turn off when the next element draws its own top border. */
    bordered?: boolean;
}

/** Full-bleed landing section with a bottom hairline. Pass spacing/bg via className. */
export const Section = ({
    id,
    className = "",
    width,
    bordered = true,
    children,
}: SectionProps) => (
    <section id={id} className={`${bordered ? "border-b" : ""} ${className}`}>
        <Container width={width}>{children}</Container>
    </section>
);
