# Implementation prompt: Vertex design system foundation

## Goal

Implement the Vertex design system shown in `design/vertex-designsystem.png` as reusable Tailwind
tokens and primitive UI components, so every later page (catalog, course, lesson, etc.) reuses the
same building blocks instead of reinventing styles. This is foundation work, not a specific product
page — the reference image is a spec sheet (colors, type scale, spacing, radius/shadows, icons,
buttons, inputs, badges, status indicators, progress bar, cards, nav, principles), not a page to
route to.

## Skills / docs read

- `AGENTS.md` (this repo's root agent instructions) — section 3 ("You do not design UI... reproduce
  exactly") and section 5 (project structure) govern this work. No Sanity/Clerk/PostHog skills apply;
  this task is pure Tailwind/Next.js UI foundation.
- `node_modules/next/dist/docs/` not needed for this task (no routing/data-fetching changes).

## Code inspected

- `app/globals.css` — Tailwind v4 CSS-first theme (`@import "tailwindcss"` + `@theme inline`), no
  `tailwind.config.js`. Currently only defines `--background`/`--foreground` and Geist fonts.
- `app/layout.tsx` — loads Geist Sans/Mono via `next/font/google`, sets `--font-geist-sans`/`-mono`.
- `app/page.tsx` — default `create-next-app` starter content, safe to replace.
- `package.json` — Next 16.3.2, React 19.2.8, Tailwind v4, no icon library, no component deps yet.
- No `components/` directory exists yet. No git history beyond the initial scaffold.

## Decisions / assumptions

1. **Tokens via Tailwind v4 `@theme`, not a config file.** Define every color, font, spacing, radius,
   and shadow value from the sheet as CSS variables inside `app/globals.css`'s `@theme` block, so
   Tailwind auto-generates matching utilities (e.g. `bg-primary-500`, `text-neutral-700`,
   `rounded-md`, `shadow-lg`, `font-display`). This is idiomatic Tailwind v4 and keeps one source of
   truth.
2. **Fonts:** replace Geist with **Playfair Display** (display/heading font) and **Inter** (UI/body
   font), loaded via `next/font/google` in `app/layout.tsx`, exposed as `--font-display` /
   `--font-sans`.
3. **Icon library:** the sheet's icon set (bell, search, play, file, bookmark, bar-chart, clock,
   user, chevron — outline 2px stroke + filled variants, 24×24 grid) matches `lucide-react` almost
   exactly (it ships both styles is not quite true — lucide is outline-only, so filled variants will
   use `fill="currentColor"` on the same paths where available, otherwise a small custom filled set
   for the handful shown). **New dependency: `lucide-react`.** Flagging this since it's the one
   dependency addition in this task.
4. **Component scope** — build primitives for every numbered section in the sheet:
   - `Button` (primary / secondary / tertiary / text × default / hover / disabled)
   - `Input` (text/search with icon + shortcut hint, `Select`)
   - `Badge` (video / lesson / popular)
   - `StatusIndicator` (in progress / completed / now playing / locked)
   - `ProgressBar`
   - `Card` family: `CourseCard`, `LessonCard` (video variant + plain variant), `ResourceCard`
   - `Icon` wrapper around lucide icons at the spec'd 24×24 / 2px stroke
   - Nav bits: top `Navbar`, `Breadcrumbs`, `Pagination`
   All live under `components/ui/` (one file per component, no barrel file needed at this size).
5. **Verification page:** since there's no product page to place these in yet, replace
   `app/page.tsx` with a `/` style-guide page that lays out every token and component so the result
   can be visually diffed against the reference image directly (colors swatches, type scale table,
   spacing scale, radius/shadow samples, icon grid, button matrix, inputs, badges, status
   indicators, progress bar, the four card types, nav/breadcrumbs/pagination, and the four
   principles footer). This page is throwaway/reference scaffolding, not a real route from
   `AGENTS.md` §1 — later work will delete or repurpose it once real pages exist.
6. **Responsiveness:** AGENTS.md §3 asks every page to be responsive down to mobile even without a
   mobile reference. The style-guide page will reflow to a single column on small screens; the
   components themselves (buttons, inputs, cards) are inherently responsive (fluid width, no fixed
   desktop-only sizing) so downstream pages can adapt layout around them.
7. **Dark mode:** the reference sheet defines only a light palette. I will keep `prefers-color-scheme`
   dark-mode scaffolding out of scope for this pass (the current starter's dark mode block will be
   removed) — the design system as specified is light-only. If dark mode is wanted later it's a
   separate task.

## Files expected to touch

- `app/globals.css` — full token rewrite (`@theme` block with colors, fonts, spacing, radius,
  shadows).
- `app/layout.tsx` — swap Geist → Playfair Display + Inter, update metadata title.
- `app/page.tsx` — replace with the style-guide/reference page.
- `components/ui/Button.tsx`
- `components/ui/Input.tsx`
- `components/ui/Select.tsx`
- `components/ui/Badge.tsx`
- `components/ui/StatusIndicator.tsx`
- `components/ui/ProgressBar.tsx`
- `components/ui/Icon.tsx`
- `components/ui/CourseCard.tsx`
- `components/ui/LessonCard.tsx`
- `components/ui/ResourceCard.tsx`
- `components/ui/Navbar.tsx`
- `components/ui/Breadcrumbs.tsx`
- `components/ui/Pagination.tsx`
- `package.json` — add `lucide-react`.

## Requirements (pulled straight from the sheet)

- **Colors:** Primary 500/400/300/200/100 (`#F97316 #FB923C #FDBA74 #FED7AA #FFEEE5`), Neutral
  900/700/500/300/200/100/50/White (`#0F172A #33415S→#334155 #64748B #CBD5E1 #E2E8F0 #F1F5F9 #FAFAFC #FFFFFF`)
  — note the sheet's `#33415S` is a scan typo for `#334155`, using the correct hex.
- **Typography:** Playfair Display for Display 1/2 (48/56 bold, 36/44 bold); Inter for everything
  else — Heading 1 28/36 semibold, Heading 2 22/30 semibold, Heading 3 18/26 medium, Body Large
  16/24 regular, Body 14/20 regular, Small 12/16 regular.
- **Spacing:** base unit 4px — scale 4/8/12/16/24/32/40/48/64.
- **Radius:** xs 4px, sm 8px, md 12px, lg 16px, xl 24px, full (circle).
- **Shadows:** sm `0 1px 2px 0 rgba(15,23,42,.05)`, md `0 4px 12px -2px rgba(15,23,42,.08)`,
  lg `0 12px 24px -4px rgba(15,23,42,.10)`, xl `0 20px 40px -8px rgba(15,23,42,.12)`.
- **Buttons:** primary (solid orange), secondary (outlined orange), tertiary (text + external-link
  icon), text (text + play icon); default/hover/disabled states; height 44px, radius 12px, padding
  0 16px(lg)/0 12px(md), font Inter medium 14–16px.
- **Inputs:** search/text with left icon + `⌘K` shortcut hint; select with chevron; height 44px,
  radius 12px, 1px solid `#E2E8F0` border, 0 16px padding, focus border `#FB923C`.
- **Badges:** VIDEO / LESSON / POPULAR pill tags, small caps text on tinted backgrounds.
- **Status indicators:** in progress / completed / now playing / locked, each with its own icon +
  color.
- **Progress bar:** track + filled portion + percentage label (e.g. "35% complete").
- **Cards:** Course card (icon tile, title, blurb, level/duration/module-count meta row), Lesson
  card – video variant (badge, title, description, lesson number + timestamp, "Watch from" CTA),
  Lesson card – plain variant (badge, title, description, "View lesson" link), Resource card (file
  icon, title, description, format/size).
- **Nav:** top nav with logo + primary links; breadcrumbs with chevron separators; pagination with
  numbered pages + prev/next arrows.
- **Principles strip:** four icon + label + one-line description tiles (Clarity First, Consistency,
  Focus & Calm, Accessible) — render as a footer/reference block on the style-guide page since
  they're principles, not a component other pages will import.

## Security considerations

None — static UI/styling work, no data fetching, no secrets, no user input handling beyond
presentational form controls (uncontrolled, no submission logic yet).

## Acceptance criteria

- `app/globals.css` exposes every token above as a Tailwind v4 `@theme` variable, producing working
  utility classes for each (spot-checked, not just declared).
- Playfair Display renders on Display 1/2 text; Inter renders everywhere else.
- Every component in "Files expected to touch" exists, is typed (TypeScript), accepts the variant
  props implied by the sheet (e.g. `Button variant="primary" | "secondary" | "tertiary" | "text"`,
  `state`/`disabled`), and has no unused/placeholder props.
- The `/` style-guide page renders all sections side-by-side comparable to the reference image, with
  no console errors/warnings.
- `npm run lint` and a TypeScript check pass with no errors.
- `npm run build` succeeds (route/config/component changes warrant this per AGENTS.md §13).
- Page is responsive: no horizontal scroll or overlapping content from 375px width up.

## Checks to run

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- `npm run dev` and visually compare `http://localhost:3000` against `design/vertex-designsystem.png`
  at desktop width, then re-check at a mobile viewport for reflow only (no mobile reference exists).

## Manual test steps

1. `npm run dev`, open `http://localhost:3000`.
2. Compare color swatches, section by section, against the reference image (hex values, labels).
3. Confirm Display 1/2 text uses Playfair Display (serif) and all other text uses Inter.
4. Hover and click-disable each button variant; confirm default/hover/disabled visuals match.
5. Click into the search input; confirm the `⌘K` hint, icon, focus border color (`#FB923C`).
6. Resize the browser down to ~375px width; confirm the page reflows without breaking.
7. Confirm badges, status indicators, progress bar, and all four card types render with the correct
   icons, colors, and copy from the reference sheet.
