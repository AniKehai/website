import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQS } from "@/data";
import { getFaqs } from "@/lib/cached-api";

export const FaqSection = async () => {
    // FAQs managed in the admin panel replace the built-in list once any exist
    const managed = await getFaqs();
    const items = managed?.length ? managed : FAQS;

    return (
        <Section width="3xl" bordered={false} className="py-16">
            <div className="flex flex-col gap-8">
                <SectionHeading
                    title="Frequently asked questions"
                    description="Top setup and troubleshooting answers."
                />
                <Accordion items={items} />
            </div>
        </Section>
    );
};
