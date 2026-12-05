import { DiscordPreviewCard } from "@/components/sections/DiscordPreviewCard";
import { HeroLeft } from "@/components/sections/HeroLeft";

export default function Home() {
    return (
        <main className="">
            <section className="bg-surface border-b border-on-surface-variant/10 content-stretch flex flex-col items-center justify-center pb-px px-16 relative size-full min-h-[calc(100vh-3.75rem)]">
                <div className="max-w-6xl mx-auto">
                    <div className="w-full px-6 py-20 relative">
                        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-x-12 lg:gap-y-12 lg:grid-rows-[336px] gap-10">
                            <div className="lg:col-[1/span_7] flex flex-col gap-6 items-start shrink-0 min-h-0">
                                <HeroLeft />
                            </div>
                            <div className="lg:col-[8/span_5] flex flex-col items-center shrink-0 min-h-0">
                                <DiscordPreviewCard />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
