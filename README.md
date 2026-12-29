# sqlMate landing page

The sqlMate download website for macOS and Windows, built with Next.js and exported as static files for Hostinger.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use Node.js 22.13+ or 24 with support for TypeScript stripping.

## Installer links

The website requests `/downloads/website-downloads.json` at runtime. Publishing a stable sqlMate release uploads versioned installers to Hostinger and replaces that manifest only after the files have been verified. This means future releases do not require rebuilding the website. See the app repository's `docs/hostinger-downloads.md` for the release workflow and one-time GitHub/Hostinger setup.

Until the manifest arrives, or if it is unavailable or invalid, the page uses build-time fallback links: the GitHub release of the version in `src/app/currentRelease.ts`, with each file's size and SHA-256 and the release date. You may optionally set these values in `.env.local` before building:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_MAC_DOWNLOAD_URL` | Public Mac DMG fallback URL; defaults to the GitHub release in `currentRelease.ts`. Setting it hides that file's size and checksum. |
| `NEXT_PUBLIC_MAC_VERSION` | Version recorded for Mac download telemetry. |
| `NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL` | Public Windows EXE fallback URL; defaults to the GitHub release in `currentRelease.ts`. Setting it hides that file's size and checksum. |
| `NEXT_PUBLIC_WINDOWS_MSI_URL` | Public Windows MSI fallback URL; defaults to the GitHub release in `currentRelease.ts`. Setting it hides that file's size and checksum. |
| `NEXT_PUBLIC_WINDOWS_VERSION` | Version recorded for Windows download telemetry. |

Mac and Windows download buttons use the Hostinger manifest when available. The manifest must contain the current version and the exact versioned `.dmg`, `.exe`, and `.msi` URLs on `sqlmate.io`; malformed or older manifests are ignored. Its optional `publishedAt` and `files.{macos,windows,windowsMsi}.{size,sha256}` are shown only when valid; a manifest for the same version without them keeps the values from `currentRelease.ts`. Downloads never require an email signup; release updates are optional after the installer request.

Hostinger URLs and public GitHub release asset URLs are supported. For a versioned filename, use the specific release asset URL, for example `https://github.com/OWNER/REPOSITORY/releases/download/v0.6.0/SqlMate_0.6.0_x64-setup.exe` (replace the owner, repository, tag, and filename with the actual public release).

A latest-release URL, `https://github.com/OWNER/REPOSITORY/releases/latest/download/sqlmate-setup.exe`, requires the same asset filename in every release. Public website visitors must be able to access the release without signing in. Do not embed a GitHub access token in a download URL.

Fallback variables and `currentRelease.ts` are baked into the static export, but the Hostinger manifest is not.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

The site uses each visitor's system fonts, so the build loads no web fonts and needs no network access.

## After each sqlMate release

1. Wait until the release workflow has published `/downloads/website-downloads.json` for the new version.
2. Run `npm run sync-release`. It rewrites `src/app/currentRelease.ts` from the live manifest and refuses a manifest that is invalid, older than the current file, or without sizes, checksums and publish time. `npm run sync-release -- --from <file>` reads a local copy instead.
3. Run `npm test`. With the sqlMate repository checked out next to this one, `engines.test.ts` compares the engine table in `src/app/engines.ts` with the app's own flags. Then it fails until `checkedAgainst` in that file names the new version: check each row's wording against the release (new engines, changed limits), then update it. The safety table in `src/app/safety.ts` is checked the same way against the app's labels.
4. Commit the change, then build and upload as below.

## Hostinger upload

1. Run `npm run build`.
2. Upload the **contents** of `out/` to the website document root, including `_next/`, `download/`, `release-notes/` (with `feed.xml`), `support/`, `privacy/`, and image assets. Do not delete the existing `downloads/` directory; the release workflow owns its versioned installers and manifest.
3. Confirm that `/downloads/website-downloads.json` points to the latest published release.
4. Check each real installer link, the secondary pages, and download telemetry after upload.

The Next.js `start` script is not used for this static export. Preview the exported site with a static HTTP server when testing the Hostinger build locally.

## Structure

`src/app/page.tsx` assembles the home page from the sections in `src/app/home/`; `home/chapters.ts` holds the chapter text and screenshots. Every page renders inside `site/SiteShell.tsx` (header, footer and theme), and `src/app/globals.css` is the only stylesheet: a short reset, then tokens and components scoped to `.site`.

What the pages say comes from data files with tests: `engines.ts` (compared with the app's engine settings when the sqlMate repo sits next to this one), `safety.ts`, `shortcuts.ts`, `downloads.ts` and `currentRelease.ts` for the installers, `landingContent.ts` for the FAQ and its structured data, and `releaseNotes.ts` for the release notes page and `/release-notes/feed.xml`; add each new release at the top. `copyRules.ts` lists wording the site does not use. Download telemetry uses the existing first-party telemetry service; it never blocks the installer request.

Screenshots are captures of the app, taken from the Larkspur Cycles demo data in the sqlMate repo (`marketing-demo/larkspur/`, with the shot list in `SHOTS.md`). Put the PNGs in `screenshots/`, which is not committed, and run `npm run screenshots`: it writes AVIF and WebP files to `public/screenshots/`, the sharing image `public/og.png`, and their sizes to `src/app/screenshotManifest.ts`. Commit those three. `src/app/screenshots.ts` lists the shots the site shows, and `screenshots/README.md` says how to take them.
