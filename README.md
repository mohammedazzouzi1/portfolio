# Mohammed Azzouzi — Engineering portfolio

A French-first, bilingual portfolio for a computer engineering student seeking a final-year internship from February 2027. Original dark/light visual design, engineering diagrams, and four repository-grounded case studies: Nordvity, WhatsApp Orders, SMSI Platform and ShopMAD.

## Preview

![French homepage, dark theme](docs/preview-desktop.png)

Run locally at http://localhost:3000. English: `/en`. Case studies: `/projects/nordvity`, `/projects/whatsapp-orders`, `/projects/smsi-platform`, `/projects/shopmad`, with equivalent `/en/projects/…` routes.

## Stack and features

- Next.js 16.3.6 App Router, React, strict TypeScript, Tailwind CSS 4 and custom design tokens.
- Server-rendered content; small client components for navigation, persistent theme preferences, the domain map and project pipelines. Restrained CSS motion; no animation library.
- Lucide UI icons and inline brand marks. Geist and Geist Mono are bundled locally by `next/font`; visitors make no Google Fonts requests.
- Semantic landmarks, skip link, keyboard-operable mobile menu, visible focus, reduced-motion support and responsive layouts.
- Per-language/project SEO, canonical and language alternates, Person JSON-LD, generated Open Graph image, sitemap and robots.
- Real PDF download with attachment headers; contact uses email and social links, with no pretend form backend.
- Central typed project, experience and skill data. No CMS, database or API keys required.

## Structure

```text
app/                    French pages, layout, styles, metadata routes
  en/                   English pages and case studies
  projects/[slug]/      Shared data-driven case study route
components/             Editorial sections, distinct project showcases, interactive diagrams
data/                   Typed projects, source-linked decisions, experience and skills
lib/                    Locales, site settings and metadata helpers
public/cv/              Downloadable CV
docs/                   Preview, provenance and validation notes
tests/                  Playwright and axe accessibility checks
proxy.ts                Locale header for correct server-rendered HTML language
```

`app/layout.tsx` reads the locale header. Content remains in Server Components; the layout is dynamically server-rendered so the document language is correct on direct requests. Metadata assets are prerendered. French is served at `/`, with English at `/en`. The language switch keeps the current project. Theme uses a small early script to prevent a wrong-theme flash and persists in localStorage. No third-party tracking.

## Install and run

Use Node.js 22 LTS or newer and npm.

```sh
npm install
npm run dev
```

Production:

```sh
npm run lint
npm run build
npm start
```

Browser checks (run against `npm start` in another terminal):

```sh
npx playwright install chromium
npm test
node scripts/lighthouse.mjs
```

## Deploy to Vercel

1. Push this directory to your Git repository, excluding the ignored research checkouts and build output.
2. Import the repository into Vercel. Use the detected Next.js preset, `npm install` and `npm run build`.
3. Set `NEXT_PUBLIC_SITE_URL` to the actual public HTTPS origin (without a trailing slash), then deploy. If omitted on Vercel, the app uses `VERCEL_PROJECT_PRODUCTION_URL`; local development defaults to `http://localhost:3000`.
4. Once a custom domain is connected, update the variable and redeploy so canonical URLs, sitemap, JSON-LD and Open Graph URLs use that domain.
5. Check both languages, a project page, `/sitemap.xml`, `/opengraph-image` and the CV download on the deployed site.

No deployment was performed as part of the local build. No hosting credentials are required to preview locally.

## Customize

- Projects: `data/projects.ts`; edit both `fr` and `en` strings. Engineering constraints, source-linked decisions and architecture layers: `data/engineering.ts`. Add a live demo only after verifying it belongs to that project.
- Professional history: `data/experience.ts`. Skills: `data/skills.ts`.
- Hero: `components/hero/hero.tsx`; education and achievements: `components/home.tsx`; contact: `components/contact.tsx`.
- Email/social links and origin: `lib/site.ts`. SEO defaults: `lib/metadata.ts`.
- Colors, spacing and responsive rules: `app/globals.css`. Both themes use shared CSS variables.
- Replace `public/cv/Mohammed-Azzouzi-CV.pdf` with the updated PDF, keeping the filename. The supplied French CV is used for both languages.

## Content and remaining inputs

Validation: production build and lint pass; all 39 browser tests pass. See [validation report](docs/validation.md) for final mobile/desktop Lighthouse scores, coverage and limitations.

The **Engineering Systems** redesign gives identity, availability and project evidence a clear hierarchy. A second art-direction pass removes repeated manifesto copy, decorative diagram frames and generic closing language. Read the [before/after design audit](docs/design-audit.md) and [design system](docs/design-system.md). Selected work uses four distinct compositions; case studies have nine chapters and source-linked decisions. The mobile menu traps focus, and interactive diagrams support explicit keyboard selection and reduced motion.

See [repository audit](docs/repository-audit.md) for inspected commits, evidence and omissions. The four featured projects have no invented screenshots, metrics, certifications, clients or deployment claims. The diagrams illustrate architecture rather than live runtime status. Upstream test files were inspected, not executed.

Only a final public domain is needed for production SEO. An English CV, project screenshots, and verified demo URLs are optional future additions. The downloadable CV retains its original contents; the website does not display a phone number.
