/**
 * Shared GROQ projections. Interpolated into the queries in `queries.ts` so a field added to
 * a card is added in exactly one place.
 */

export const imageFragment = /* groq */ `
  "alt": alt,
  asset->{
    _id,
    url,
    metadata { lqip, dimensions }
  }
`

/** Enough of an instructor to render a byline or an avatar. */
export const instructorCardFragment = /* groq */ `
  _id,
  name,
  "slug": slug.current,
  photo { ${imageFragment} },
  expertise
`

export const categoryFragment = /* groq */ `
  _id,
  title,
  "slug": slug.current
`

/** Enough of a lesson to render it inside a course's module list. */
export const lessonCardFragment = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  durationSeconds,
  isFreePreview,
  poster { ${imageFragment} }
`

/** Course fields the catalog card needs, including the two derived totals. */
export const courseCardFragment = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  summary,
  level,
  price,
  isPopular,
  studentCount,
  coverImage { ${imageFragment} },
  category->{ ${categoryFragment} },
  instructor->{ ${instructorCardFragment} },
  "moduleCount": count(modules),
  "lessonCount": count(modules[].lessons[]),
  "durationSeconds": math::sum(modules[].lessons[]->durationSeconds)
`
