<div align="center">
  <img src="./public/icon.svg" width="64" height="auto" alt="AniKehai Logo">
  <h1 align="center">AniKehai Website</h1>
  <p align="center">The official minimalist landing page, installation guide, and feature showcase for the AniKehai browser extension.</p>

  <p align="center">
    <img src="https://img.shields.io/github/stars/AniKehai/extension?style=flat" alt="GitHub Stars">
    <img src="https://img.shields.io/github/v/release/AniKehai/extension?style=flat&labelColor=808080" alt="Version">
    <img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="License">
  </p>
</div>

## About

This repository contains the source code for the official **AniKehai** website. Built to match the sleek, dark, minimalist aesthetic of the extension itself, it acts as a central hub for users to:

- Learn about features (Live Rich Presence, zero overhead, mobile support, cover art).
- Access step-by-step installation guides tailored to their detected browser (Chrome, Firefox, Edge and Android through official stores).
- Explore supported anime streaming platforms with direct links and favicons.
- Inspect a live interactive Discord profile card simulation demonstrating real-time playback and pause states.

## Production URLs

The canonical host for the sitemap, page metadata and Discord callback is
`anikehai.app`. To migrate from the old redirect to `www` without a loop,

1. In Vercel, assign `anikehai.app` to production and remove its redirect to
   `www`. Confirm that `https://anikehai.app/auth` and the homepage return 200
   directly. Keep the Discord callback URI unchanged.
2. Point `www.anikehai.app` and `anikehai.vercel.app` at the project. Remove
   platform redirects to `www`. Set `ANIKEHAI_APEX_PRIMARY=1` for the production
   build and redeploy. This enables 308 redirects for just those two aliases.
   Leave preview, API and tiers hosts independent.
3. Check that `https://www.anikehai.app/auth?code=test&state=example` redirects
   to the same path and query on the apex. Verify extension sign-in and submit
   `https://anikehai.app/sitemap.xml` to Search Console.

## License

Distributed under the [MIT License](https://github.com/AniKehai/extension/blob/main/LICENSE).

<p align="center">Made with ❤️ by Minkxx</p>
