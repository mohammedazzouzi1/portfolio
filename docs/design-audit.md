# Design audit — Engineering Systems

## Design lead refinement — 30 September 2026

Second review focused exclusively on editing the existing design. No new features, dependencies or claims were added.

| Remaining weakness | Implemented correction |
| --- | --- |
| Generic three-part slogans and repeated engineering philosophy | Removed the working-principle strip and the entire three-column principles section. Replaced abstract headings and the closing slogan with specific experience and internship language in both locales. |
| Every section trying to be a headline | Shorter, quieter stack and education headings; selected work receives the larger editorial heading. |
| Decorative technical atmosphere | Removed the dot-grid haze, coordinate ornament, extra orbit and tiny central caption. Removed large nonfunctional arrows and repeated accent periods from project titles. |
| Diagrams looking like repeated icon-card templates | Removed nested frames and boxed pipeline icons. Replaced the generic security shield orbit with the actual access, learning and audit responsibilities. |
| Equal visual weight for unequal projects | Kept the filled action on Nordvity; supporting projects use outlined actions. |
| Small type and overly long page rhythm | Increased explanatory copy, simplified metadata and counters, shortened desktop hero and secondary-section spacing, removed redundant content. |
| Vague project storytelling | WhatsApp now states stock reservation, consumption and cancellation behavior explicitly. Security describes the implemented controls instead of relying on a shield symbol. |
| Attention-seeking interaction | Removed pointer drift and hover/focus-triggered domain changes. Selection now requires explicit click or keyboard activation. Focus and reduced-motion behavior remain. |
| Decorative graphics failing at different proportions | SVG connectors now scale with the map's actual bounds and stay attached to nodes. |

The final layout retains the original factual content, four studies, routes, download, themes and navigation. Dead styles from removed sections were deleted. See the updated validation report for tests and performance.

## Baseline inspected before implementation — 29 September 2026

Reviewed all application routes, components, typed content, public CV, global CSS and breakpoints, locale proxy, SEO helpers, generated metadata assets, browser tests and provenance notes. Ran the existing production application and inspected 1440×900 and 375×812 screenshots. `npm run lint`, `npm run build`, and all 16 existing Playwright tests passed before redesign. The server initially was not running; it was started before browser verification. Existing Lighthouse reference: mobile 96/100/100/100.

### Preserve

- Server-rendered content and small interactive islands; ten localized content routes.
- Verified identity, CV, internships, awards and four repository-backed projects.
- Typed shared project data, metadata, hreflang, JSON-LD, sitemap, real 404 and PDF download.
- Theme persistence, skip link, reduced motion, keyboard navigation and automated checks.

### Problems and design response

| Area | Finding | Redesign direction |
| --- | --- | --- |
| Identity | A reusable slogan occupies most of the hero; the name and engineering-student status are 8–9px metadata. | Make Mohammed's name the primary headline, with clear engineering focus and graduation year. |
| Recruiter hierarchy | Internship availability is a small badge; useful facts are scattered. | A dedicated availability panel and factual signal strip: three internships, four selected projects, graduation 2027. |
| Typography | Arial and very small metadata dominate. Headings vary little outside the hero. | Variable Geist and Geist Mono through next/font, readable technical labels and a deliberate editorial scale. |
| Visual identity | Olive accent and floating tilted blocks feel attractive but transferable to another portfolio. | A precise four-domain system map tied to actual projects, cyan traces, aligned technical labels and chapter rails. |
| Repetition | One feature card followed by three identical cards; repeated borders, badges and stack chips. | Full-width Nordvity, split WhatsApp, security-focused SMSI, and a compact ShopMAD row. |
| Storytelling | Experience paragraphs describe activities but do not distinguish context, implementation and focus. | Structured engineering entries with these three lenses, visible without expanding anything. |
| Case studies | Four broad headings and a linear chain obscure constraints and tradeoffs. | Nine chapters with constraints, topology, evidence-linked decisions, features, challenges, stack and repository. |
| Content density | Long technology lists treat core practice and secondary exposure similarly. | Six operational layers: Build, Serve, Data, Secure, Automate, Ship. Secondary exposure is compact optional detail. |
| Spacing | Similar section spacing and symmetrical columns flatten the scroll rhythm. | Alternate editorial splits, indexed rows, showcases, a dark/light technical plate and a large final invitation. |
| Interaction | Static diagrams and no active-section navigation. | Keyboard-selectable system nodes and pipeline stages, concise state explanations, active chapter awareness. |
| Mobile | Hero graphic vanishes, the name is nearly illegible, cards become a long repeated stack. | Simplified four-node map, touch-sized controls, compact signal grid, vertical architecture and modal navigation sheet. |
| Accessibility | Good baseline, but opportunities for improved touch sizes and dialog focus containment. | Native modal dialog, logical focus return, visible focus, no automatic changing copy, motion off on request. |

## Concept

**Engineering Systems**: a personal engineering notebook with the finish of a product site. Identity is prominent; the visual language explains how frontend, data, access control and automation connect. Diagram labels identify abstractions, never fabricated application screenshots or live status.

The reading order is hero → signal strip → about → experience → selected work → engineering stack → engineering principles → education/awards → contact. Chapters 01–06 match the navigation. Projects remain reachable immediately from the hero and navigation.

## Evidence boundaries

Re-inspected the existing source snapshots before adding technical decisions: Nordvity's README architecture, database-backed queue explanation, AI provider docs and startup recovery; WhatsApp provider interface and order transactions; SMSI authentication middleware and audit helper; ShopMAD persisted cart and WhatsApp message generation. Decision copy will distinguish documented rationale from observed implementation. No inferred business impact or hindsight rationale.

SMSI will show authentication → learning → quiz → audit, not an invented asset/risk-management pipeline. Upstream test files establish test presence, not that those upstream tests passed. No newly invented demos, screenshots, customer metrics or certifications.

## Validation plan

Preserve baseline tests; extend coverage for diagram controls, modal focus, current-section awareness, reduced motion and requested viewport sizes. Inspect all localized routes and both themes. Run lint/build, browser checks, mobile/desktop Lighthouse and a separate whole-page design polish pass. Record final results here after implementation.

## Delivered redesign

- New `Hero`, `EngineeringMap`, `ProjectPipeline`, `SelectedWork`, `ExperienceSection`, `EngineeringStack` and `EngineeringPrinciples` compositions. Shared chapter heading and architecture components maintain consistent technical labels.
- Refactored home, header, contact, footer and all four bilingual project detail views. Case studies now contain nine chapters and twelve source references pinned to inspected commits.
- Removed the uniform `ProjectCard`, the old `Reveal` wrapper and unused Framer Motion dependency. Motion now belongs to the specific control or diagram that needs it.
- Preserved ten localized content routes, CV, metadata, theme persistence, awards and factual experience. No invented product images or business outcomes.

## Dedicated final design polish

Reviewed the complete dark/light homepage and case studies after implementation, then inspected hero and flagship screenshots at 320, 375, 390, 768, 1024, 1280, 1440 and 1920px. Reviewed the mobile sheet and 404 view separately. Checked typography, section rhythm, borders, icons, project hierarchy, hover/selected states and mobile spacing.

Changes from this pass: reduced the desktop map height to reveal the factual signal strip earlier; moved availability above the mobile diagram; increased mobile domain labels to 10px and arranged them in a two-column grid; restored meaningful mobile line breaks; fixed the 320px overflow; darkened quiet text in the light theme; replaced a skipped heading level in the pipeline; explicitly wrapped mobile-dialog Tab navigation. Kept native cursor and removed unnecessary animation infrastructure.

Final production build and lint pass. All 39 browser tests pass, including all original 16 checks. Automated responsive checks cover both languages and all project routes; axe checks cover the homepage and every case study in both themes. See [validation](validation.md) for Lighthouse reports and detailed coverage. Final screenshots: [dark homepage](preview-desktop.png), [light homepage](preview-light.png), [mobile](preview-mobile.png), [case study](preview-project.png).

Final Lighthouse: mobile **96/100/100/100**, desktop **100/100/100/100** (performance/accessibility/best practices/SEO). The final audit also prompted 44px footer link targets and removal of an unnecessary logo accessible-name override. Mobile performance matches the baseline; layout shift is zero in both runs.

## Optional follow-up and evidence limits

A verified public domain, English CV, authentic application screenshots and matching demo URLs could be added when available. No stock or invented screenshots were substituted. Upstream tests were inspected, not run; case-study wording preserves that boundary. No certification, measured impact or production availability was invented. Automated LinkedIn access remains blocked; its URL matches the supplied material.
