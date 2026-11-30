"use client";

interface TrustItemProps {
    icon: React.ReactNode;
    label: string;
}

export const TrustItem = ({ icon, label }: TrustItemProps) => {
    return (
        <div className="flex gap-1.5 items-center shrink-0">
            {icon}
            <span className="font-sans font-medium text-[12px] tracking-[0.2px] text-on-surface-variant whitespace-nowrap leading-4">
                {label}
            </span>
        </div>
    );
};
