import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { translationFor, translations } from "@/features/sites/translations";
import { getSites } from "@/shared/api/queries";
import { pageMetadata } from "@/shared/seo/metadata";
import { Button } from "@/shared/ui/Button";
import { CardTitle } from "@/shared/ui/CardTitle";
import { Container } from "@/shared/ui/Section";

type Props = Pick<PageProps<"/[lang]/sites/[slug]">, "params">;

export function generateStaticParams() {
    return translations.map(({ lang, slug }) => ({ lang, slug }));
}

async function resolveGuide(params: Props["params"]) {
    const { lang, slug } = await params;
    const guide = translationFor(slug);
    if (!guide || guide.lang !== lang) notFound();
    return guide;
}

export async function generateMetadata({ params }: Props) {
    const guide = await resolveGuide(params);
    return pageMetadata(
        guide.path,
        guide.title,
        guide.description,
        guide.alternates,
    );
}

async function Guide({ params }: Props) {
    const guide = await resolveGuide(params);
    const site = (await getSites()).find((item) => item.key === guide.slug);
    if (!site) notFound();
    return (
        <article lang={guide.lang} className="flex flex-col gap-7">
            <header className="flex flex-col gap-3">
                <Link
                    href={`/sites/${guide.slug}`}
                    hrefLang="en"
                    lang="en"
                    className="self-start text-sm text-primary underline underline-offset-4"
                >
                    English guide
                </Link>
                <h1 className="font-display text-[32px] font-semibold leading-tight tracking-tight md:text-5xl">
                    {guide.title}
                </h1>
                <p className="text-lg text-on-surface-variant">
                    {guide.description}
                </p>
            </header>
            <div className="flex flex-col gap-3 rounded-lg border bg-surface-container-low p-5">
                <CardTitle>{guide.domains}</CardTitle>
                <p className="wrap-anywhere font-mono text-sm text-primary">
                    {site.domains.join(" · ")}
                </p>
                <p>{guide.setup}</p>
                <Button href="/#install" className="self-start">
                    {guide.install}
                </Button>
            </div>
            <section className="flex flex-col gap-2">
                <CardTitle>{guide.question}</CardTitle>
                <p>{guide.answer}</p>
            </section>
            <section className="flex flex-col gap-2">
                <CardTitle>{guide.issue}</CardTitle>
                <p>{guide.fix}</p>
            </section>
        </article>
    );
}

export default function LocalizedSitePage({ params }: Props) {
    return (
        <main className="flex-1">
            <Container width="3xl" className="py-12">
                <Suspense fallback={null}>
                    <Guide params={params} />
                </Suspense>
            </Container>
        </main>
    );
}
