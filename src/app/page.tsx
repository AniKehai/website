import { HeroLeft } from "@/components/sections/HeroLeft";

export default function Home() {
    return (
        <main className="">
            <section className="flex flex-col justify-center bg-surface border-b border-on-surface-variant/20 min-h-[calc(100vh-3.75rem)] px-4">
                <div className="max-w-6xl mx-auto w-full lg:w-[55%] min-h-0">
                    <HeroLeft />
                </div>
            </section>
        </main>
    );
}
