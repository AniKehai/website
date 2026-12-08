import type { IconType } from "react-icons";
import { Button } from "@/components/ui/Button";

interface ActionButtonProps {
    href: string;
    label: string;
    icon?: IconType;
}

/** Navbar action: icon buttons are muted/compact, the icon-less one is the primary CTA. */
export const ActionButton = ({ href, label, icon }: ActionButtonProps) => (
    <Button
        href={href}
        icon={icon}
        variant={icon ? "muted" : "primary"}
        size={icon ? "xs" : "sm"}
    >
        {label}
    </Button>
);
