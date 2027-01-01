import assert from "node:assert/strict";
import { test } from "node:test";
import config from "../next.config.ts";
import { SITES } from "../src/features/sites/catalog.ts";
import { episodeChecks } from "../src/features/sites/detectionTips.ts";
import { getRelatedSites } from "../src/features/sites/helpers.ts";
import {
    translationFor,
    translations,
} from "../src/features/sites/translations.ts";
import { origin, pageMetadata } from "../src/shared/seo/metadata.ts";

test("related guides stay reachable and never link to themselves", () => {
    const sites = [...SITES, { key: "added-by-api" }];
    const links = sites.map((site) => {
        const keys = getRelatedSites(site, sites).map(({ key }) => key);
        assert.equal(new Set(keys).size, 8);
        assert.ok(!keys.includes(site.key));
        return keys;
    });
    for (const { key } of sites) {
        assert.ok(links.filter((list) => list.includes(key)).length >= 4, key);
    }
    assert.deepEqual(getRelatedSites(sites[0], [sites[0]]), []);
});

test("each built-in site has a playback example and detection advice", () => {
    for (const { key } of SITES) {
        const check = episodeChecks[key];
        assert.ok(
            check?.question && check.answer && check.example && check.number,
            key,
        );
    }
});

test("localized guides and English guides point to each other on the apex", () => {
    assert.equal(origin, "https://anikehai.app");
    for (const { slug, lang } of translations) {
        assert.ok(SITES.some((site) => site.key === slug));
        const { alternates, path } = translationFor(slug);
        assert.equal(alternates[lang], origin + path);
        assert.equal(alternates.en, `${origin}/sites/${slug}`);
        for (const url of [alternates.en, alternates[lang]]) {
            const meta = pageMetadata(
                new URL(url).pathname,
                slug,
                "",
                alternates,
            );
            assert.equal(meta.alternates.canonical, url);
            assert.equal(meta.openGraph.url, url);
            assert.deepEqual(meta.alternates.languages, alternates);
        }
    }
});

test("host redirects require opt-in and cover only public aliases", async () => {
    const previous = process.env.ANIKEHAI_APEX_PRIMARY;
    try {
        delete process.env.ANIKEHAI_APEX_PRIMARY;
        const paths = await config.redirects();
        assert.ok(paths.every((rule) => rule.permanent && !rule.has));
        for (const { source, destination } of paths) {
            assert.ok(
                !paths.some((rule) => rule.source === destination),
                source,
            );
            assert.ok(source !== "/auth" && destination !== "/");
        }
        process.env.ANIKEHAI_APEX_PRIMARY = "1";
        const [alias] = await config.redirects();
        assert.equal(alias.destination, `${origin}/:path*`);
        const host = new RegExp(`^${alias.has[0].value}$`);
        for (const name of ["www.anikehai.app", "anikehai.vercel.app"]) {
            assert.match(name, host);
        }
        for (const prefix of ["", "preview.", "api.", "tiers."]) {
            assert.doesNotMatch(`${prefix}anikehai.app`, host);
        }
    } finally {
        if (previous === undefined) delete process.env.ANIKEHAI_APEX_PRIMARY;
        else process.env.ANIKEHAI_APEX_PRIMARY = previous;
    }
});
