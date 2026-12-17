import { FAQS } from "@/features/faq/defaults";
import { getFaqs } from "@/shared/api/queries";
import { Accordion } from "@/shared/ui/Accordion";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/SectionHeading";

export const FaqSection = async () => {
    const managed = await getFaqs();
    const items = managed ?? FAQS;

    return (
        <Section id="faq" width="3xl" bordered={false} className="py-16">
            <div className="flex flex-col gap-8">
                <SectionHeading
                    title="Frequently asked questions"
                    description="Top setup and troubleshooting answers."
                />
                {items.length ? (
                    <Accordion items={items} />
                ) : (
                    <p>No questions have been published yet.</p>
                )}
            </div>
        </Section>
    );
};
