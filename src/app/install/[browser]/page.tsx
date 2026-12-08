import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InstallGuideHeader } from "@/components/sections/InstallGuideHeader";
import { InstallSteps } from "@/components/sections/InstallSteps";
import { OtherBrowsers } from "@/components/sections/OtherBrowsers";
import { Container } from "@/components/ui/Section";
import { getInstallTarget, INSTALL_GUIDES } from "@/data";

export function generateStaticParams() {
    return Object.keys(INSTALL_GUIDES).map((browser) => ({ browser }));
}

export async function generateMetadata({
    params,
}: PageProps<"/install/[browser]">): Promise<Metadata> {
    const { browser } = await params;
    const guide = INSTALL_GUIDES[browser];
    return guide ? { title: guide.title, description: guide.intro } : {};
}

export default async function InstallPage({
    params,
}: PageProps<"/install/[browser]">) {
    const { browser } = await params;
    const guide = INSTALL_GUIDES[browser];
    const target = getInstallTarget(browser);
    if (!guide || !target) notFound();

    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <InstallGuideHeader target={target} guide={guide} />
                <InstallSteps browser={target.label} steps={guide.steps} />
                <OtherBrowsers currentId={target.id} />
            </Container>
        </main>
    );
}
