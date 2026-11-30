import { HeroLeft } from "@/components/sections/HeroLeft";

export default function Home() {
    return (
        <main className="flex flex-col justify-center min-h-[calc(100vh-3.75rem)] bg-surface px-4">
            <div className="max-w-6xl mx-auto w-full lg:w-[55%] min-h-0">
                <HeroLeft />
            </div>
        </main>
    );
}
