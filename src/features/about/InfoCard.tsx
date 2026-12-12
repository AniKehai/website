import { CardTitle } from "@/shared/ui/CardTitle";
import { RichText } from "@/shared/ui/RichText";

interface InfoCardProps {
    title: string;
    body: string;
}

export const InfoCard = ({ title, body }: InfoCardProps) => (
    <article className="flex flex-1 flex-col gap-2 rounded-lg border bg-surface-container-low p-6">
        <CardTitle>{title}</CardTitle>
        <p className="text-sm leading-5.5 text-on-surface-variant">
            <RichText text={body} />
        </p>
    </article>
);
