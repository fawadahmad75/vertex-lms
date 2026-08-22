# Implementation prompt: Vertex home page

## Goal

Build the Vertex home page exactly as shown in `design/vertex-home.png`, at route `/`, using the
existing design-system tokens and components. Static presentational page only — no Sanity, Clerk,
PostHog, or search backend in this pass. Course data comes from a small local placeholder module
that a later task swaps for a Sanity query.

## Skills / docs read

- `AGENTS.md` — §3 (reproduce the reference exactly, reuse existing components/Tailwind patterns,
  responsive down to mobile), §5 (pages are read-only, display stored data), §7 (search is a full
  results page, not a chatbox), §13 (checks).
- `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md` and
  `04-linking-and-navigating.md` — App Router page/layout conventions and `next/link` prefetching.
- No Sanity/Clerk/PostHog skill applies: this pass has no data layer.

## Code inspected

- `app/page.tsx` — currently the design-system style-guide page (throwaway scaffolding per
  `prompts/design-system-foundation.md` §5). It occupies `/`, which the home page needs.
- `app/layout.tsx` — Inter + Playfair Display via `next/font/google`; typed `LayoutProps<"/">`, so
  **typed routes are on** (Next 16). Metadata still says "Vertex — Design System".
- `app/globals.css` — Tailwind v4 `@theme inline` tokens: `primary-100..500`, `neutral-50..900`,
  `font-display`/`font-sans`, `radius-xs..full`, `shadow-sm..xl`, type scale.
- `components/ui/*` — `Button`, `Input`, `Select`, `Badge`, `CourseCard`, `LessonCard`,
  `ResourceCard`, `Navbar`, `Breadcrumbs`, `Pagination`, `ProgressBar`, `StatusIndicator`, `Icon`.
- `package.json` — Next 16.3.2, React 19.2.8, Tailwind v4, `lucide-react`. No new dependency needed.
- `design/vertex-designsystem.png` — re-checked to confirm which of the deltas below are genuine
  reference mismatches rather than home-page-specific styling.

## Decisions / assumptions

1. **`/` becomes the home page; the style guide moves to `/design-system`.** The style guide is
   explicitly throwaway scaffolding, but it is useful, so it moves rather than gets deleted.
2. **Placeholder course data** lives in `lib/placeholder-courses.ts`, typed, with a comment marking
   it as the seam for the future Sanity query. The three cards from the reference (Next.js for
   Production, Docker Essentials, TypeScript Deep Dive) with their exact copy, level, duration, and
   module counts.
3. **Course icon tiles**: the reference shows real brand marks (Next.js, Docker, TypeScript). I will
   not ship third-party brand assets. Each card renders a monogram tile in that brand's color
   (black `N`, blue `TS`, blue `D`) — same size/shape/placement as the reference. Flagged for the
   user to replace with real logos (they will come from Sanity `course.coverImage`/icon later).
4. **Avatar**: no auth yet (Clerk is a later task). The header avatar renders as a neutral circle
   with initials, same 44–48px size and position as the reference photo. Swaps for Clerk's
   `<UserButton>` later.
5. **Links to routes that do not exist yet** (`/courses`, `/my-learning`, `/search`) would fail
   Next 16's typed-route type check. Those use plain `<a href>` for now, with a comment; they become
   `<Link>` as each route lands. Existing routes use `next/link`.
6. **Corrections to existing components**, all backed by `design/vertex-designsystem.png` (the
   current implementations drifted from that sheet, and the home page shows the drift):
   - Logo mark: the reference is an orange chevron/`V` glyph, not a rounded orange square with a
     letter `V`. Extract into `components/ui/Logo.tsx` (inline SVG) and use it in `Navbar` and the
     style guide.
   - `CourseCard` title is Playfair (`font-display`) in both reference images, not Inter. Same for
     `LessonCard` and `ResourceCard` titles.
   - `Badge` tints: sheet shows VIDEO = orange tint on light orange, LESSON = indigo tint on light
     indigo, POPULAR = orange tint on light orange — all pill/rounded-xs light chips, not the
     current solid dark/solid orange. Not used on the home page, but it is a one-line fix and the
     sheet is the source of truth.
   - `CourseCard` gains optional `href` (whole card links) and an optional hairline divider above
     the meta row, as the home page reference shows.
   - `Navbar` gains optional right-side slot (bell + avatar) and an optional wide-container mode; no
     change to its current call sites beyond passing the new props.
7. **Decorative bottom bar-chart graphic** is CSS/SVG (a row of gradient bars fading to transparent),
   `aria-hidden`, non-interactive. Same for the diagonal hatch texture in the page gutters
   (repeating-linear-gradient, no image asset).
8. **Search input on the home page is presentational** — it renders with the `⌘K` hint but has no
   handler yet, matching AGENTS.md's staging (search is its own results-page task). It submits
   nothing; no client component is needed, so the page stays a Server Component.
9. **Responsive**: header links collapse to a compact row, hero type scales down, the 3-up course
   grid becomes 2-up at `md` and 1-up on mobile, the section header stacks. Desktop stays pixel-exact.

## Files expected to touch

- `app/page.tsx` — new home page (replaces style guide).
- `app/design-system/page.tsx` — the current style guide, moved verbatim (import paths unchanged).
- `app/layout.tsx` — metadata title/description for the product, not the design system.
- `app/globals.css` — add the gutter hatch + bar-graphic helper classes if they cannot be expressed
  as utilities.
- `components/home/Hero.tsx` — badge pill, headline, subhead, CTA, search field.
- `components/home/CourseGrid.tsx` — "All Courses" header + card grid.
- `components/home/UpdateNote.tsx` — the rule + star + "New courses and lessons added every week."
- `components/home/BarGraphic.tsx` — decorative footer graphic.
- `components/ui/Logo.tsx` — new (extracted mark).
- `components/ui/Navbar.tsx`, `components/ui/CourseCard.tsx`, `components/ui/Badge.tsx`,
  `components/ui/LessonCard.tsx`, `components/ui/ResourceCard.tsx` — corrections in §6 above.
- `lib/placeholder-courses.ts` — placeholder data.

## Requirements (from `design/vertex-home.png`)

- **Page frame**: warm off-white background; a centered content column (~1120px) with 1px hairline
  left/right borders; subtle diagonal hatch texture visible only in the outer gutters.
- **Header**: logo mark + "Vertex" wordmark (left), "Courses" and "My Learning" links, bell icon and
  circular avatar (right), full-width hairline bottom border.
- **Hero (centered)**: pill badge "INTELLIGENT LEARNING" — white fill, hairline border, uppercase
  orange letter-spaced small caps; Playfair headline on two lines "Search your learning" /
  "in plain English."; two-line neutral subhead "Vertex understands what you want to learn and finds
  the exact lessons across all your courses."; primary CTA "Explore Courses" with a right-arrow
  icon; below it a wide search field (search icon, placeholder "Ask anything about your learning…",
  `⌘K` key chip on the right).
- **Section divider** hairline, then **"All Courses"** (Playfair, left) with "View all courses →"
  (orange, right).
- **Course cards ×3**: icon tile, Playfair title, 2–3 line description, hairline divider, meta row of
  level / duration / module count with icons — exact copy per the reference.
- **Update note**: centered rule broken by a star icon plus "New courses and lessons added every week."
- **Decorative bars** at the bottom, orange gradient fading downward, purely presentational.

## Security considerations

None material: static UI, no data fetching, no secrets, no user input processing (the search field
is inert this pass). No token, key, or env var is introduced or read. Nothing crosses the
server/client boundary — the whole page is a Server Component.

## Acceptance criteria

- `/` renders the home page and visually matches `design/vertex-home.png` at desktop width
  (layout, spacing, type, color, iconography).
- `/design-system` renders the previous style guide unchanged apart from the §6 corrections.
- No component is duplicated where an existing `components/ui` primitive fits; the new home
  components compose them.
- Corrections in §6 are applied and the style guide still matches `design/vertex-designsystem.png`.
- Page is a Server Component; no `"use client"` added.
- Responsive from 375px up: no horizontal scroll, no overlap, grid reflows 3→2→1.
- `npx tsc --noEmit`, `npm run lint`, and `npm run build` all pass.

## Checks to run

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`
- `npm run dev`, then compare `http://localhost:3000` against the reference image.

## Manual test steps

1. `npm run dev`; open `http://localhost:3000`.
2. Compare side by side with `design/vertex-home.png`: header, hero, search field, course grid,
   update note, bottom graphic.
3. Hover the CTA, "View all courses", the nav links, and a course card — confirm hover states.
4. Click "Explore Courses" and "View all courses" — both point at `/courses` (404 until that page
   exists; expected this pass).
5. Open `http://localhost:3000/design-system` — style guide renders, with the corrected logo,
   serif card titles, and light badge tints.
6. Resize to ~768px and ~375px — grid reflows to 2-up then 1-up, header stays usable, no horizontal
   scroll.
