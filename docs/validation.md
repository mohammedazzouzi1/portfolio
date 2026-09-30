# Validation — 30 September 2026

Validated the Engineering Systems redesign against `npm run build` followed by `npm start` on Windows with Chromium. These are local production-build measurements, not deployed-site guarantees.

The design-lead refinement was revalidated on 30 September: all 39 browser tests passed; lint and production build passed. After removing obsolete CSS and correcting SVG scaling, the final build, responsive screenshots and both Lighthouse audits completed successfully. No dependencies or features were added.

## Build and browser results

- Dependency installation completed; npm reported zero vulnerabilities. Removed unused Framer Motion.
- `npm run lint`: passed. Tests, scripts and configuration were also linted separately without errors.
- `npm run build`: passed, including strict TypeScript validation.
- `npm test`: all **39 Playwright tests passed**, preserving the original 16 and adding 23. After the final logo accessible-name and footer touch-target refinements, the five affected menu/accessibility tests passed again, as did the rebuilt production app and both Lighthouse audits.
- All ten localized content routes passed checks for successful response, one H1, correct document language, no horizontal overflow and no browser errors. Coverage includes 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixel widths across the two suites.
- Both language switches preserve the current case study. Theme persists through reload. The real CV downloads as a PDF with the expected filename and response headers.
- Domain map and both pipelines respond to keyboard controls. Active navigation follows sections. Reduced motion disables traces and smooth scrolling.
- Mobile sheet contains Tab focus, closes with Escape, restores focus and locks page scrolling while open.
- Axe WCAG A/AA checks passed for the French homepage and every English case study in dark and light themes. Lighthouse additionally checked touch targets and visible-label matching. Automated checks plus visual/keyboard review are not a formal accessibility certification.
- Canonical metadata, Person JSON-LD, sitemap, robots and genuine HTTP 404 behavior passed.

## Lighthouse

Run using `node scripts/lighthouse.mjs` with Playwright-managed Chromium against the production server. Mobile uses Lighthouse mobile emulation; desktop uses the official desktop configuration.

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | **94** | **100** |
| Accessibility | **100** | **100** |
| Best practices | **100** | **100** |
| SEO | **100** | **100** |
| First contentful paint | 0.9s | 0.2s |
| Largest contentful paint | 2.4s | 0.6s |
| Total blocking time | 220ms | 0ms |
| Cumulative layout shift | 0 | 0 |

Mobile performance remains above the 90-point target, measuring 94 compared with the prior 96-point run. LCP improved from 2.7s to 2.4s; measured blocking time increased from 100ms to 220ms. These single local runs do not establish causality. Desktop remains 100, with no layout shift in either profile. No visitor-time external font requests; fonts are bundled by Next.js. No heavy animation runtime or third-party analytics. Timing results vary with the test host and network.

Reports: [mobile HTML](lighthouse-mobile.report.html), [mobile JSON](lighthouse-mobile.report.json), [desktop HTML](lighthouse-desktop.report.html), [desktop JSON](lighthouse-desktop.report.json).

The first redesign Lighthouse run flagged footer target size and the logo's overridden accessible name. Footer links now have 44px minimum targets and the logo uses its natural text name. The final reports above confirm both findings resolved.

## Visual review and source evidence

Reviewed hero and selected work at 320, 375, 390, 768, 1024, 1280, 1440 and 1920px, full-page dark/light layouts, all case studies, mobile navigation and the 404 page. The dedicated polish pass improved hierarchy, narrow-screen label readability, line breaks, contrast and spacing. See [design audit](design-audit.md) for changes and [design system](design-system.md) for tokens.

All four linked repositories were cloned and inspected; twelve added source references exist at their pinned commits. LinkedIn blocks automated access with HTTP 999; the URL matches the supplied material. ShopMAD's advertised deployment redirects to another brand and is not presented as a verified demo. Upstream tests were inspected, not executed. See [content provenance](repository-audit.md).

## Public deployment

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin (or use Vercel's production-domain fallback), deploy and repeat metadata, download and performance checks over the actual network. No public deployment was performed during this local redesign. Authentic screenshots, an English CV and verified demos remain optional inputs.
