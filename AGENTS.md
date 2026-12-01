<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AniKehai — Engineering & Design Guide (`AGENTS.md`)

You are building the **AniKehai** web application with **Next.js (App Router)**, **TypeScript (strict mode)**, and **Tailwind CSS**, translating the reference designs in `DESIGN.md` and `screens/` into production code.

---

## 1. Tech Stack & Project Conventions

- **Framework:** Next.js App Router (`src/app/`). Default to **React Server Components**; add `"use client"` only on leaf interactive components (`DiscordPreviewCard`, `BrowserInstallTabs`, `SupportedSitesGrid`, `FaqAccordion`).
- **Language:** TypeScript with `"strict": true`. Never use `any`; define explicit interfaces in `src/types/` for supported anime sites, browser install targets, changelog releases, and FAQ items.
- **Styling:** Tailwind CSS using semantic design tokens from `DESIGN.md` (`bg-surface`, `text-on-surface`, `bg-surface-container-low`, `bg-surface-container`, `bg-surface-discord`, `text-on-surface-variant`, `border-outline`, `bg-primary`, `text-on-primary`, `text-accent`, `text-success`). Avoid hardcoded hex values in JSX except inside the Discord Rich Presence card when preserving native Discord contrast.
- **Fonts:** Load `Plus_Jakarta_Sans`, `Geist`, and `Geist_Mono` via `next/font/google` in `src/app/layout.tsx` and attach CSS variables (`--font-display`, `--font-sans`, `--font-mono`). Apply `tabular-nums` to all timers, episode progress counters, and version badges.
- **Images & Icons:** Store static raster assets (mascot logo, anime cover art, avatar) in `public/images/` and render with `next/image`. Use `react-icons` (e.g., `FaIcon`, `SiIcon`, `FiIcon`, `BiIcon`, `MdIcon`, `TbIcon`, `GiIcon`, `IoIcon`) for UI and browser icons. For anime-site icons, leave the icon path as an empty string — icons will be added later. Do **not** fetch icons from Figma designs — always use the equivalent from `react-icons`.
- **Navigation:** Use `Link` from `next/link` for all internal navigation. Do **not** use raw `<a>` anchor tags for routes within the application.

---

## 1.6 Manual Edits & Protected Files

- Do **not** edit lines in any file that the user has modified manually until the user explicitly instructs you to do so.
- If you need to make changes to a file the user has touched manually, ask for permission first.
- This rule takes precedence over all other instructions and conventions in this document.

---

## 2. Recommended Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                 # Root layout, fonts, SiteHeader, SiteFooter
│   ├── globals.css                # Tailwind directives + theme CSS variables
│   ├── page.tsx                   # Landing page (/)
│   ├── install/chrome/page.tsx    # Install — Chrome & Chromium
│   ├── sites/hianime/page.tsx     # Supported Site — HiAnime
│   ├── troubleshooting/page.tsx   # Troubleshooting — Rich Presence
│   ├── changelog/page.tsx         # Changelog — v2.9.1
│   ├── about/page.tsx             # About AniKehai
│   ├── compare/premid/page.tsx    # Compare — PreMiD Alternative
│   └── privacy/page.tsx           # Privacy Policy & Legal Notice
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx         # Sticky frosted-glass navbar
│   │   └── SiteFooter.tsx         # 3-column minimal footer
│   ├── ui/                        # Reusable primitives (Button, Card, Badge, Tabs, Accordion)
│   └── sections/
│       ├── DiscordPreviewCard.tsx # Interactive Rich Presence widget ("use client")
│       ├── BrowserInstallTabs.tsx # Browser switcher + checklist ("use client")
│       ├── SupportedSitesGrid.tsx # Filterable 13-site grid ("use client")
│       └── FaqAccordion.tsx       # Expandable FAQ items ("use client")
├── data/
│   ├── sites.ts                   # Typed list of all 13 supported anime sites
│   ├── browsers.ts                # Firefox, Edge, Chrome, Android install configs
│   ├── releases.ts                # Changelog entries
│   └── faq.ts                     # FAQ items
└── types/
    └── index.ts                   # Shared TypeScript interfaces
```

---

## 3. UI & Behavior Requirements (From Approved Designs)

1. **Global Chrome:**
    - Every route shares `SiteHeader` (logo + `Home`, `Supported Sites (13)`, `Troubleshooting`, `Changelog`, `About`, `FAQ`, plus `Discord`, `GitHub`, `Install`) and `SiteFooter`.
    - Do **not** add breadcrumb bars on sub-pages.
2. **Hero Discord Rich Presence Card (`DiscordPreviewCard.tsx`):**
    - Automatically cycles through sample anime episodes on an interval (respecting `Pause` and `Privacy` toggle states). Do **not** render manual episode-selector chips below the card.
    - Center the `Pause` and `Privacy` action buttons cleanly to match the width of the Discord card above them.
    - Tick elapsed time every `1000ms` using `tabular-nums` when active.
3. **Supported Sites Grid (`SupportedSitesGrid.tsx`):**
    - Each site card displays its **site icon on the left side**, site name, and domain.
    - Do **not** render green/live "active status" dots or badges on site cards.
    - Provide instant client-side filtering by site name or domain.
4. **Install & Site Detail Pages:**
    - `/install/chrome`: Omit any "Before you start" box; include browser-specific SVG logos in the "Other browsers" links.
    - `/sites/hianime`: Include left-aligned site logos on the sibling supported-site cards.
5. **Privacy & Legal (`/privacy`):**
    - Present a structured legal & privacy policy covering zero-tracking browser-local execution, Discord OAuth2 scope, data controller / legal entity details, and user rights.

---

## 4. Implementation Workflow & Quality Checks

- **Before writing Next.js APIs:** Check `node_modules/next/dist/docs/` for current routing, metadata, `next/image`, and `next/font` conventions.
- **Accessibility:** Use semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), `aria-expanded` / `aria-controls` on accordions and tabs, `aria-pressed` on the `Pause` / `Privacy` toggles, and `focus-visible:ring-2 focus-visible:ring-accent`.
- **Verification:** Run `npx tsc --noEmit` and `npm run lint` (and `npm run build` before finishing) to ensure zero type errors, zero broken `next/link` routes, and clean static/SSR compilation.

---

## 5. Figma Design-to-Code Fidelity (MANDATORY)

When a Figma design URL is provided:

1. **Build one-on-one.** Reproduce the Figma design exactly as-is. Not a pixel of difference will be tolerated — spacing, typography, colors, borders, shadows, radii, layout, and all visual details must match the design precisely.
2. **Screenshot and compare.** Use the Playwright CLI (`playwright screenshot`) to capture a screenshot of the built feature at the same viewport as the Figma frame. Compare the screenshot side-by-side with the Figma design.
3. **Iterate until perfect.** Refine the code until the built feature matches the Figma design exactly and perfectly. Zero visual deviations are acceptable.
4. **Strictly abide.** This rule applies to every Figma-sourced task without exception.

---

