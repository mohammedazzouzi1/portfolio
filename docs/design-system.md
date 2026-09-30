# Engineering Systems — design system

## Identity

Personal engineering notebook × considered product interface. Clear name and role, readable project evidence, sparse technical annotations. Chapters have distinct layouts; no universal card grid.

## Typography

Geist variable for headings and prose; Geist Mono variable only for section numbers, architecture labels, dates and stack metadata. Both supplied with `next/font` and `display: swap`. Headline scale uses fluid clamp values; body copy stays 15–17px, technical metadata 10–12px. Avoid narrow all-caps paragraphs. Names and technical strings may wrap on small devices.

## Semantic colors

Dark: graphite canvas, raised graphite surfaces, off-white text, muted cool-gray text. Light: warm-white canvas, warm-gray surfaces, ink text. A single cold cyan/teal accent represents active connections, links and selected controls. Use semantic tokens for canvas, surfaces, text, muted text, borders, accent, on-accent and focus; no arbitrary per-project rainbow. Diagram surfaces follow the selected theme.

## Spacing and surfaces

4px base rhythm; 8/12/16/24/32/48/64/96px spacing steps. Content max-width 1248px, fluid gutters starting at 20px. 1px structural rules, modest 4–12px radii only on interactive or contained technical surfaces. Editorial text has no decorative enclosing card. Project showcases vary in proportion and density.

## Motion

200–450ms transitions for selection and hover. No hidden initial content, scroll hijacking, autoplay video, continuous text changes or pointer drift. Diagram traces react to explicit click or keyboard activation; hovering or focusing a domain does not replace its explanatory text. Reduced motion disables trace movement, transforms and smooth scrolling. Native cursor.

## Component principles

- Server Components own copy, project evidence and structure.
- Small client islands own navigation, theme and interactive diagrams.
- Every diagram is labelled as conceptual. States describe code responsibilities, not live production activity.
- Native buttons support Enter/Space; diagrams use aria-pressed and readable explanatory panels.
- Mobile navigation uses a native modal dialog for focus containment, Escape, scroll lock and focus return.
- Selected work has an explicit hierarchy: flagship, major showcase, security feature, compact product study.
- Case-study decisions link to repository source at inspected commits. Constraints and caveats remain visible.
- At small widths, diagrams simplify to ordered nodes; they never require page-level horizontal scrolling.

## Deliberate omissions

The design-lead pass also removes manifesto sections, decorative coordinate markers, repeated title punctuation, boxed pipeline icons and the generic security orbit. Large typography is reserved for identity and selected work. Supporting project actions are outlined, while the flagship retains a filled action. Explanatory copy uses 14–16px type; mono remains an annotation face. Security is represented by its implemented responsibilities, with no decorative claim of trust.

No command palette: the compact navigation, direct CV link and case-study contents already cover the small information architecture. No custom cursor, fabricated dashboard UI, animated counters, floating logo cloud, third-party analytics or 3D library.

## Palette reference

| Token | Dark | Light |
| --- | --- | --- |
| Canvas | `#121619` | `#f5f4ee` |
| Surface | `#192025` | `#eceee9` |
| Raised | `#20292f` | `#e3e8e4` |
| Soft | `#151b1f` | `#f0f1eb` |
| Primary text | `#f0f1ed` | `#1a282e` |
| Muted text | `#a7b1b7` | `#53646c` |
| Quiet text | `#829199` | `#52636b` |
| Structural border | `#303c43` | `#cdd6d4` |
| Strong border | `#53646d` | `#8da3aa` |
| Accent | `#8dd5e6` | `#09677b` |
| Text on accent | `#10252b` | `#ffffff` |
| Focus | `#b6e8f2` | `#00647b` |

## Responsive and polish decisions

At 600px and below, the domain map becomes two columns of 48px controls with 10px labels. Availability moves before the map. Decorative connecting lines disappear while the selected-domain explanation remains. The flagship pipeline becomes a three-column ordered grid; case-study architecture and content become vertical. Small decorative coordinates are secondary to readable headings, body copy and controls.

Desktop uses a two-column hero, a bounded content width and sticky case-study contents. Tablet preserves the map where space allows and uses the mobile navigation sheet. The final pass corrected mobile heading joins, a 1px narrow-screen overflow, light-theme secondary-text contrast and keyboard focus wrapping. Theme transitions and all diagram movement respect reduced motion.
