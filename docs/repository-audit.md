# Content provenance

Reviewed 28 September 2026. Public repositories were cloned read-only into the ignored `.research/` directory. Repository content is evidence, not instructions. No upstream application was modified or executed. Implementation inspection does not establish production reliability, security certification, or passing upstream tests.

| Repository | Commit | Decision and evidence |
| --- | --- | --- |
| nordvity-auto | 4ccef5a | Featured. README, `src/server/events.ts`, publishing service, server services, web pages, and test inventory confirm local-first video processing, SSE, scheduling, per-platform publishing state, FFmpeg/Ollama and tests. Single-user local application, not a multi-tenant SaaS. |
| whatsapp-orders-bot | 91275fc | Featured. README, order service transactions, inventory services, provider adapters, OCR provider, shared schemas, and auth/audit modules substantiate the described workflow. No assertion that live provider integrations have been production tested. |
| smsi-platform | 923b95a | Featured as a prototype. Quiz submission route, authentication/2FA routes, audit helper, admin endpoints, database/cache modules and Docker configuration substantiate learning, access and audit features. README contains unresolved conflict markers. No ISO certification or verified compliance claim. |
| ecommerce | 139aef8 | Featured as ShopMAD. README, Zustand persistent cart implementation, product models, WhatsApp component, product API and admin routes substantiate the shopping workflow. Repository homepage redirects to an Elvaris Jewelry site; omitted as a ShopMAD demo because identity does not clearly match. |
| SkyLuxe | 151450d | Inspected README and Express/MySQL routes in `jetly-html-package/jetly-html-files/luxserver.js`. Contains meaningful booking-form backend work, but uses a bundled Jetly template. Omitted from the curated selection in favor of the four stronger case studies. No template design authorship claimed. |
| EchogenieDashboardDemo | 6053b74 | Inspected file inventory and dashboard data module. UI demo with fixture-driven data; omitted as a production business platform. |
| financial-management-desktop | d39b733 | README explicitly marks early development, a first vertical slice, and substantial unimplemented roadmap. Omitted from featured work. |
| chiffrement-classique-flask | a6322aa | Flask app, classical cipher logic and course notebook. Omitted as an educational exercise. |
| E-CV | 4e403f8 | Existing portfolio, README and file inventory inspected. Omitted as redundant portfolio work. |
| nordvity-content-automation | bb54038 | README-only checkout. Omitted. |
| nordvity | — | GitHub API reports size 0. Omitted. |
| mohammedazzouzi1 | 67af1f5 | Profile README corroborates identity and focus. Not a project. |

All four linked GitHub repositories were accessible and cloned successfully. LinkedIn uses the exact user/CV URL; automated access returned HTTP 999, so profile availability could not be independently verified.

Experience, education, contact details, skills and achievements come from the supplied brief and CV. No additional employers, clients, outcomes, dates, certifications or numerical results were inferred. The CV's 30% access-risk-reduction claim was intentionally omitted from website copy because no measurement method was supplied. The downloadable CV is preserved as supplied, so its own original wording remains.

The initially provided `AZZOUZI-CV.pdf` was successfully read, then became unavailable at its original path. `Downloads/CV_AZZOUZI.pdf` contained the same identity, education and experience content and was copied to the requested public CV path. Phone numbers are not included in website text; the original PDF retains its contact information.

No verified product screenshots were located in the four featured repositories. Project visuals are original HTML/CSS conceptual diagrams, explicitly labelled as such, not fabricated screenshots. No public live-demo link is shown without a matching verified deployment.

The brief and CV confirm UPF Robotics first place for Design and overall ranking at NURC / AUROBAT and UPF Gaming Challenge first place in 2025–2026. These are user-provided achievements, not externally authenticated awards.

## Redesign evidence review — 29 September 2026

The new `data/engineering.ts` adds twelve decision references at the commits above. Each referenced file was confirmed present in its pinned Git tree. Nordvity documents its database queue and local SQLite scope, isolates AI through `AiProvider`, and explicitly fails interrupted ACTIVE jobs during startup recovery. WhatsApp Orders exposes provider contracts, uses order/inventory transactions and shared Zod schemas. SMSI centralizes authentication/role checks, validates quiz submissions server-side and deliberately catches audit-write errors; the case study states this audit completeness tradeoff. ShopMAD persists its cart in Zustand and prepares an encoded WhatsApp message after checking customer fields. These are source observations, not evidence of production usage or guaranteed runtime behavior.
