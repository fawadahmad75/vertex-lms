# Implementation prompt: Sanity content model, standalone Studio, and the server-side read layer

## Goal

Two deliverables in one pass:

1. **The content model + Studio.** A standalone `studio/` workspace holding the Vertex schema:
   `course`, `lesson`, `instructor`, `category` documents plus the embedded objects a course and
   lesson need (`module`, `learningOutcome`, `keyPoint`, `resource`, `lessonNotes` Portable Text).
2. **The web read layer.** A server-only Sanity client, a fetch helper, GROQ queries for the
   catalog / course detail / lesson / instructor surfaces, TypeGen types, and image URL helpers.

No pages are built or rewritten in this pass. The home page keeps using
`lib/placeholder-courses.ts`; swapping it for a real query is the next task's job. `video`,
`agentContext`, and `progress` are out of scope (§8) — they land with the ingestion pipeline, the
search config, and the progress write route respectively.

## Skills / docs read

- `AGENTS.md` — §5 (two standalone workspaces; server-only Sanity client + fetch helper reading a
  private dataset with a token; pages read-only; the browser holds no token), §8 (the exact shape of
  every document and the fixed relationships), §12 (private dataset, token stays server-side, env
  discipline, `.env.example` is canonical), §13 (checks).
- `sanity-best-practices` skill (`.claude/skills/sanity-best-practices/SKILL.md`) and its
  references:
  - `references/project-structure.md` — standalone Studio layout, `schemaTypes/{documents,objects}`,
    kebab-case filenames, CORS setup.
  - `references/schema.md` — `defineType`/`defineField`/`defineArrayMember` everywhere, icons
    imported from their own subpath (`@sanity/icons/Tag`, **not** the root — root named exports were
    removed in v5), references vs nested objects, let Sanity generate `_id`, validation patterns.
  - `references/groq.md` — `defineQuery`, query fragments, reverse references, `order` before slice,
    `coalesce`, `count`, unique query variable names.
  - `references/typegen.md` — `typegen` config in `sanity.cli.ts`, monorepo paths, `defineQuery`
    requirement, `sanity.types.ts` must be in tsconfig `include`.
  - `references/nextjs.md` — standalone Studio rationale, CDN vs API, manual `sanityFetch` wrapper.
- `node_modules/next/dist/docs/01-app/01-getting-started/06-fetching-data.md` — Next 16: fetches are
  **not** cached by default and block rendering; caching is opt-in. This drives decision 5 below.

## Code inspected

- `sanity.config.ts`, `sanity.cli.ts`, `app/studio/[[...tool]]/page.tsx` — an **embedded** Studio
  scaffolded by `next-sanity`, currently uncommitted. Contradicts AGENTS.md §5.
- `sanity/schemaTypes/index.ts` — `schema.types` is an empty array. Nothing to migrate.
- `sanity/lib/client.ts` — `createClient` with `useCdn: true`, **no token, no `server-only`**.
- `sanity/lib/live.ts` — `defineLive({ client })` scaffold, not imported anywhere; no `<SanityLive/>`
  in `app/layout.tsx`.
- `sanity/lib/image.ts` — `createImageUrlBuilder` from `@sanity/image-url`. Fine as-is.
- `sanity/env.ts` — asserts `NEXT_PUBLIC_SANITY_DATASET` / `NEXT_PUBLIC_SANITY_PROJECT_ID`,
  `apiVersion` default `2026-08-22`.
- `.env.local` — has the Clerk keys and `NEXT_PUBLIC_SANITY_PROJECT_ID=1twyci42`,
  `NEXT_PUBLIC_SANITY_DATASET=production`. **No `SANITY_API_READ_TOKEN`.**
- `.env.example` — Clerk keys only; missing every Sanity var.
- `tsconfig.json` — `include: ["**/*.ts", ...]`, `exclude: ["node_modules", "agent", ".agents"]`,
  path alias `@/* -> ./*`.
- `package.json` — Next 16.3.2, React 19.2.8, `sanity` ^5.31.2, `next-sanity` ^13.3.3,
  `@sanity/vision`, `@sanity/image-url`, `styled-components`. `groq`, `server-only`, and
  `@portabletext/*` are present transitively in `node_modules` but are **not** direct dependencies.
- `components/ui/CourseCard.tsx` / `LessonCard.tsx` — the props the catalog/search surfaces already
  expect (`title, description, level, duration, moduleCount`; `lessonLabel`, `timestamp`,
  `moduleLabel`). The query projections are shaped to feed these without reshaping in the page.
- `lib/placeholder-courses.ts` — documents itself as the seam for the future Sanity query. Left
  untouched this pass.
- `proxy.ts` — `clerkMiddleware()` with a broad matcher. Relevant only in that removing `/studio`
  from the Next app removes it from that matcher's reach.

## Decisions / assumptions

1. **Move to a standalone `studio/` workspace** (user-confirmed). Delete `app/studio/`, the root
   `sanity.config.ts`, and the root `sanity.cli.ts`; recreate config + CLI inside `studio/` with its
   own `package.json` (`sanity` + `@sanity/vision` + `@sanity/icons`, scripts `dev`, `build`,
   `deploy`, `typegen`). This is what §5 mandates and what §12 needs anyway — the Context MCP only
   serves a dataset with a **deployed Studio application**, which `sanity deploy` from a standalone
   workspace provides. Studio dev runs on `:3333`, Next on `:3000`.
2. **Web keeps `sanity/`** as the read layer only (`env.ts`, `lib/client.ts`, `lib/fetch.ts`,
   `lib/image.ts`, `lib/queries.ts`, `lib/fragments.ts`). No schema in the web workspace.
3. **Studio env.** `studio/` reads `SANITY_STUDIO_PROJECT_ID` / `SANITY_STUDIO_DATASET` from its own
   `studio/.env.local` (that prefix is what the Sanity CLI exposes to the Studio bundle), with a
   committed `studio/.env.example`. The web workspace keeps its `NEXT_PUBLIC_SANITY_*` vars.
   `.gitignore` already ignores `.env*` except `/.env.example`, so add a `!studio/.env.example`
   negation.
4. **Server-only client with the read token.** `sanity/lib/client.ts` imports `server-only` as its
   first line and reads `SANITY_API_READ_TOKEN` (server-only, no `NEXT_PUBLIC_`). The dataset is
   private (§12), so the token is required for every read. `useCdn: false` when a token is set —
   the CDN does not serve authenticated private-dataset reads reliably, and correctness beats the
   few ms here.
5. **Delete `sanity/lib/live.ts`; use an explicit cached fetch helper instead.** `defineLive` wants
   a `browserToken` to do its job and ships a client-side subscription — that is exactly the
   "browser holds no token" line §5 and §12 draw. There is no Visual Editing or Presentation tool in
   scope. `sanity/lib/fetch.ts` exports one `sanityFetch({ query, params, revalidate, tags })`
   wrapper over `client.fetch` with `next: { revalidate, tags }`, defaulting to `revalidate: 60`
   and tagging by document type, so a later webhook route can `revalidateTag`. Next 16 does not
   cache fetches by default (see docs read above), so this opt-in is deliberate, not incidental.
6. **TypeGen from the Studio, output into the web root.** `studio/sanity.cli.ts` gets
   `typegen: { enabled: true, path: "../{app,components,lib,sanity}/**/*.{ts,tsx}", schema:
   "schema.json", generates: "../sanity.types.ts" }`. `sanity.types.ts` is **committed** (skill
   Option A — small team, no CI typegen step). `tsconfig.json`'s `**/*.ts` include already picks it
   up; add `studio` to `exclude` so the web type check does not compile the Studio.
7. **Schema shape** — straight from §8, with the field-level choices §8 leaves to me:
   - `course`: `title`, `slug` (source: title), `summary` (text), `coverImage` (image, hotspot,
     required `alt`), `level` (string, `options.list` radio: Beginner / Intermediate / Advanced —
     a list, not a boolean or free string, per schema.md §4C), `price` (number, min 0),
     `isPopular` (boolean — genuinely binary, a display flag), `studentCount` (number),
     `learningOutcomes` (array of `learningOutcome`, max ~6), `instructor` (reference),
     `category` (reference), `modules` (array of `module`).
   - `module` — **object, not a document** (§8 is explicit). `title`, `summary`, `lessons` (array of
     `defineArrayMember({type:'reference', to:[{type:'lesson'}]})`). No `order`/`number` field:
     "Module 5" and "Lesson 5.1" are derived from array position at render time (§8).
   - `lesson`: `title`, `slug`, `videoUrl` (url, validated to http/https), `poster` (image),
     `durationSeconds` (number — store seconds, format for display; a `"12:04"` string would be
     presentation, and the search layer needs arithmetic on it), `isFreePreview` (boolean — a label
     only, per §7), `studentCount`, `notes` (Portable Text), `keyPoints` (array of `keyPoint`),
     `proTip` (text, optional), `resources` (array of `resource`).
     **No parent-course field** — §8 forbids it; the course is derived with a reverse reference.
   - `instructor`: `name`, `slug`, `photo`, `expertise` (array of strings), `bio` (Portable Text).
   - `category`: `title`, `slug`, `description`.
   - `learningOutcome` object: `icon` (string from a curated `options.list` of lucide names the
     design already uses), `title`, `description`.
   - `keyPoint` object: `text`. (§8 calls it "a short list of key points" — a plain string array
     would do, but an object keeps `_key` stable and leaves room for the search layer to project it.)
   - `resource` object: `type` (list: PDF / Code / Link / Download), `title`, `description`, `url`.
   - `lessonNotes`: a named Portable Text array (`block` + `image` + `code`-free for now) so
     TypeGen produces one reusable type. Content stays structured — never markdown (§7).
8. **Icons** on every document/object type, each imported from its own `@sanity/icons/*` subpath.
   Add `@sanity/icons` as an explicit `studio/` dependency rather than relying on the transitive
   copy under `sanity`.
9. **Slug uniqueness** is enforced with the async `custom` validator from schema.md §8 on `course`,
   `lesson`, `instructor`, and `category` — slugs are the public URL keys, and a duplicate silently
   breaks a route.
10. **Studio structure** (`studio/structure.ts`): explicit list — Courses, Lessons, Instructors,
    Categories — instead of the default `documentTypeListItems()`, so the video/agentContext
    documents added later do not appear unsorted. Lessons additionally grouped by category via a
    child list is *not* built now; keep it flat and small.
11. **Queries** live in `sanity/lib/queries.ts`, each a uniquely-named `defineQuery` const with a
    `/* groq */` prefix. Shared projections (image, instructor card, lesson card) go in
    `sanity/lib/fragments.ts` and are interpolated. The set:
    - `COURSES_CATALOG_QUERY` — all courses, `order(isPopular desc, title asc)`, projecting the
      fields `CourseCard` needs plus `"moduleCount": count(modules)` and a summed duration
      `"durationSeconds": math::sum(modules[].lessons[]->durationSeconds)`.
    - `COURSE_BY_SLUG_QUERY` — one course with `instructor->`, `category->`, and
      `modules[]{ _key, title, summary, lessons[]->{ ... } }`.
    - `LESSON_BY_SLUG_QUERY` — one lesson with notes, key points, pro tip, resources, plus the
      derived parent course via a reverse reference:
      `"course": *[_type == "course" && references(^._id)][0]{ title, slug, modules }`.
    - `INSTRUCTOR_BY_SLUG_QUERY` — instructor plus `"courses": *[_type=="course" &&
      references(^._id)]{...}`.
    - `COURSE_SLUGS_QUERY` / `LESSON_SLUGS_QUERY` — for `generateStaticParams`, fetched with
      `useCdn: false` per nextjs.md.
    - `CATEGORIES_QUERY` — for the catalog filter.
    Every array projection includes `_key` (schema.md §4A).
12. **Portable Text is queried, not rendered, this pass.** `@portabletext/react` and the notes
    renderer belong to the lesson-page task. Notes come back as raw PT blocks.
13. **No content is seeded.** Authoring real courses is a separate step; §8 only asks for the model.
    I will not invent course content in a migration script.

## Files expected to change

**Deleted**
- `app/studio/[[...tool]]/page.tsx` (and the now-empty `app/studio/`)
- `sanity.config.ts`, `sanity.cli.ts` (root — recreated under `studio/`)
- `sanity/lib/live.ts` (decision 5)

**New — `studio/`**
- `studio/package.json`, `studio/tsconfig.json`, `studio/.gitignore`, `studio/.env.example`
- `studio/sanity.config.ts`, `studio/sanity.cli.ts`, `studio/structure.ts`, `studio/env.ts`
- `studio/schemaTypes/index.ts`
- `studio/schemaTypes/documents/{course,lesson,instructor,category}.ts`
- `studio/schemaTypes/objects/{module,learning-outcome,key-point,resource,lesson-notes}.ts`

**New / changed — web**
- `sanity/lib/client.ts` (rewritten: `server-only`, read token, `useCdn: false`)
- `sanity/env.ts` (add `readToken`)
- `sanity/lib/fetch.ts` (new), `sanity/lib/queries.ts` (new), `sanity/lib/fragments.ts` (new)
- `sanity/lib/image.ts` (unchanged unless the builder import needs adjusting)
- `sanity.types.ts` (generated, committed)
- `package.json` (drop `sanity`, `@sanity/vision`, `styled-components` from the **web** deps — they
  belong to the Studio now; add `server-only` and `groq` as explicit deps; add a `typegen` script
  that delegates into `studio/`)
- `.env.example` (add every Sanity var: project id, dataset, api version, `SANITY_API_READ_TOKEN`)
- `.gitignore` (`!studio/.env.example`)
- `tsconfig.json` (`exclude` gains `studio`)
- `README.md` (how to run both workspaces, and the CORS + token setup step)

## Requirements

- Every type uses `defineType`; every field `defineField`; every array member `defineArrayMember`.
- Every `@sanity/icons` import uses the per-icon subpath.
- `module` is an embedded object inside `course`, never a document.
- `lesson` stores no reference to its course.
- No hardcoded project id, dataset, or token anywhere — all from env, via `env.ts`.
- `sanity/lib/client.ts` starts with `import 'server-only'`.
- No `NEXT_PUBLIC_` prefix on the read token, and it never appears in a client component.
- Every query is a uniquely-named `defineQuery` const; no inline query strings at call sites.
- `_key` is projected in every array.
- Nothing in `app/` or `components/` changes behaviour this pass.

## Security considerations

- The dataset is private. `SANITY_API_READ_TOKEN` is a **Viewer** token, server-only, absent from
  `.env.example`'s values (name only), and never read from a `"use client"` module. `server-only`
  makes a client import a build error rather than a silent leak.
- Dropping `defineLive` removes the only path that would have shipped a Sanity token to the browser.
- Removing `/studio` from the Next app removes an authenticated surface from the Clerk middleware
  matcher; the Studio authenticates against Sanity itself. Worth stating plainly: the Studio is now
  a separately deployed app with its own login.
- No write token is introduced. Nothing in this pass writes to Sanity.
- CORS: `http://localhost:3000` must be added with credentials for the Studio/web pair to work.

## Acceptance criteria

1. `studio/` runs standalone: `cd studio && npm run dev` serves the Studio at `:3333` with Courses,
   Lessons, Instructors, and Categories in the sidebar.
2. A course can be authored end to end: title/slug, cover image, level, price, outcomes, an
   instructor reference, a category reference, and modules each holding ordered lesson references.
3. A lesson can be authored with notes (Portable Text), key points, a pro tip, and resources.
4. Duplicate slugs are rejected by validation on all four document types.
5. `npm run typegen` regenerates `sanity.types.ts`, and every query in `sanity/lib/queries.ts` has a
   corresponding `*_QUERY_RESULT` type.
6. Web type check and lint pass; the production build succeeds with no `/studio` route.
7. `grep -r "SANITY_API_READ_TOKEN" app components` returns nothing.
8. The home page still renders unchanged from placeholder data.

## Checks to run

- `npx tsc --noEmit` (web)
- `npm run lint` (web)
- `npm run build` (web — server modules and routes changed)
- `cd studio && npx tsc --noEmit`
- `cd studio && npx sanity schemas extract --force && npx sanity typegen generate`
- `npm run dev` (web) and `cd studio && npm run dev` side by side

Studio **deploy** (`sanity deploy`) and schema deploy are deferred to the search task that actually
needs the Context MCP (§13/§12) — flagged, not silently skipped.

## Manual test steps

1. `npx sanity cors add http://localhost:3000 --credentials` (once, from `studio/`).
2. Create a Sanity **Viewer** token in sanity.io/manage, put it in `.env.local` as
   `SANITY_API_READ_TOKEN=…`, and copy `studio/.env.example` to `studio/.env.local`.
3. `cd studio && npm install && npm run dev` → open `http://localhost:3333`.
4. Create one category, one instructor, two lessons, and one course wiring them together with two
   modules. Publish all of them.
5. In the Studio's Vision tab run `*[_type == "course"][0]{title, modules[]{title, lessons[]->{title}}}`
   and confirm the module → lesson references resolve in order.
6. `npm run dev` in the repo root → confirm `http://localhost:3000` renders the home page unchanged
   and `http://localhost:3000/studio` now 404s.
7. Temporarily import `client` from `sanity/lib/client` into a `"use client"` component and confirm
   the build fails with the `server-only` error, then revert. This proves the boundary.

---

## Deviations found during implementation

Three things the prompt got wrong, corrected against the actually-installed packages:

1. **`@sanity/icons` imports are from the package root, not per-icon subpaths.** The skill's
   `references/schema.md` says v5 removed root named exports and mandates
   `@sanity/icons/Book`. The version `sanity@5.31.2` actually resolves is **`@sanity/icons@3.8.0`**,
   whose `exports` map contains only `"."` and `"./package.json"` — subpath imports would fail at
   bundle time. All icons import from `@sanity/icons`, with a note in `studio/structure.ts`
   recording why. Revisit if the icons package ever majors to v5.
2. **`sanity schemas extract --force` no longer exists** in this CLI; the flag was removed. The
   `typegen` script is `sanity schemas extract && sanity typegen generate`.
3. **The shared Portable Text type is `richText`, not `lessonNotes`.** It backs both `lesson.notes`
   and `instructor.bio`, and naming a shared type after one of its two call sites is the
   presentation-over-data mistake `references/schema.md` §1 warns about.

Also adjusted: `readToken` is read inside `sanity/lib/client.ts` rather than exported from
`sanity/env.ts`. `env.ts` is browser-reachable through `sanity/lib/image.ts`, so a module-level
token assertion there would have thrown in the browser the first time a client component built an
image URL.

## Verified

- `npx tsc --noEmit` (web and `studio/`) — clean.
- `npm run lint` — 0 errors (2 pre-existing warnings in vendored skill fixtures under `agent/`).
- `npm run build` — succeeds, no `/studio` route.
- `sanity schemas extract && sanity typegen generate` — 9 queries, 24 schema types.
- `sanity dev` on `:3333` — HTTP 200, schema loads with no errors, TypeGen watch mode active.
- The `server-only` boundary was proved, not assumed: a temporary `"use client"` component
  importing `sanity/lib/client` failed the build with
  `'server-only' cannot be imported from a Client Component module`. Test files removed after.

## Not done in this pass

- **No live query run against the dataset.** `SANITY_API_READ_TOKEN` does not exist yet, and the
  dataset is private, so no query has been executed end to end. The queries are validated by TypeGen
  against the extracted schema, which catches shape errors but not runtime ones.
- **No content authored**, and **no `sanity deploy`** — deferred to the search task that needs the
  Context MCP.
