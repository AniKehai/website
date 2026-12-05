import { DiscordPreviewCard } from "@/components/sections/DiscordPreviewCard";
import { HeroLeft } from "@/components/sections/HeroLeft";

export default function Home() {
    return (
        <main className="">
            <section className="flex flex-col lg:flex-row items-center justify-center bg-surface border-b border-on-surface-variant/20 min-h-[calc(100vh-3.75rem)]">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-18 items-stretch">
                        <div className="lg:w-[55%] min-h-0">
                            <HeroLeft />
                        </div>
                        <div className="lg:w-[45%] min-h-0">
                            <DiscordPreviewCard />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
