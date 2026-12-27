import type { IconType } from "react-icons";
import { Button } from "@/shared/ui/Button";

interface ActionButtonProps {
    href: string;
    label: string;
    icon: IconType;
}

export const ActionButton = ({ href, label, icon }: ActionButtonProps) => (
    <Button href={href} icon={icon} variant="muted" size="xs">
        {label}
    </Button>
);
