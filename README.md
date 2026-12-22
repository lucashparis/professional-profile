# Lucas Paris · Professional profile

Source code of my portfolio and CV site, in Portuguese and English.

**Live:** https://professional-profile-nine.vercel.app ([English version](https://professional-profile-nine.vercel.app/en))

## Stack

- Next.js 16 (App Router, Turbopack) and React 19
- TypeScript
- Tailwind CSS 4 and shadcn/ui on Radix
- next-themes for the light and dark themes
- Playwright and Lighthouse CI for the quality checks
- Hosted on Vercel

## How it works

- **One route per language.** `/` is Portuguese and `/en` is English. Each is a route group with its own root layout, so `<html lang>`, metadata and the JSON-LD match the language.
- **Server-rendered by default.** Pages are prerendered at build time. Only the interactive parts are client components: menu, theme and language selectors, timeline, testimonials carousel and portfolio gallery.
- **Translations without a library.** Texts live in `locales/pt.json` and `locales/en.json` and are loaded on the server. Type-checking fails if the two files don't have the same keys.
- **Generated icons.** The app icon and the Apple touch icon are drawn with `ImageResponse` instead of being image files.

## Project structure

```
locales/            texts in Portuguese and English
public/             images and the downloadable CV
src/app/(pt)/       Portuguese route (/)
src/app/en/         English route (/en)
src/app/sections/   page sections (home, services, timeline...)
src/app/components/ client and shared components
src/components/ui/  shadcn/ui components
src/i18n/           dictionaries, metadata and language helpers
tests/              Playwright smoke test
```

## Running locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # production build
npm run test:e2e    # Playwright smoke test (run npm run build first)
```

The smoke test opens both languages at 360, 768 and 1366 px and fails on horizontal overflow, console errors or broken images.

GitHub Actions ([`ci.yml`](.github/workflows/ci.yml)) runs all of these on every push and pull request, then Lighthouse CI ([`lighthouserc.json`](lighthouserc.json)), which fails when the median of three runs misses these limits:

| Metric | Limit |
|---|---|
| Performance score | 95 |
| Largest Contentful Paint | 3 s |
| Cumulative Layout Shift | 0.05 |
| JavaScript size | 200 KB |

Accessibility, best practices and SEO are expected at 100.

## License

The **source code** is under the [MIT License](LICENSE).

The **content is not**: texts in `locales/`, photos, the CV, testimonials and portfolio screenshots in `public/` belong to me or to the people they show, and are not licensed for reuse.

The WhatsApp icon comes from [Font Awesome](https://fontawesome.com), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
