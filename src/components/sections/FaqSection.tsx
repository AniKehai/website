import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQS } from "@/data";

export const FaqSection = () => (
    <Section id="faq" width="3xl" bordered={false} className="py-16">
        <div className="flex flex-col gap-8">
            <SectionHeading
                title="Frequently asked questions"
                description="Top setup and troubleshooting answers."
            />
            <Accordion items={FAQS} />
        </div>
    </Section>
);
