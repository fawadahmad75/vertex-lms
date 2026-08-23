import {defineQuery} from 'next-sanity'

import {
  categoryFragment,
  courseCardFragment,
  imageFragment,
  instructorCardFragment,
  lessonCardFragment,
} from './fragments'

/**
 * Every query is a uniquely-named `defineQuery` const so TypeGen emits a matching
 * `*_QUERY_RESULT` type. Never inline a query string at the call site.
 */

/* -------------------------------------------------------------------------- catalog */

/** The full catalog. Popular courses first, then alphabetical. */
export const COURSES_CATALOG_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && defined(slug.current)]
    | order(isPopular desc, title asc) {
      ${courseCardFragment}
    }
`)

/** Catalog filtered to one category slug. */
export const COURSES_BY_CATEGORY_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && defined(slug.current) && category->slug.current == $categorySlug]
    | order(isPopular desc, title asc) {
      ${courseCardFragment}
    }
`)

export const CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "category" && defined(slug.current)] | order(title asc) {
    ${categoryFragment},
    description,
    "courseCount": count(*[_type == "course" && references(^._id)])
  }
`)

/* --------------------------------------------------------------------- course detail */

export const COURSE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && slug.current == $slug][0] {
    ${courseCardFragment},
    learningOutcomes[] {
      _key,
      icon,
      title,
      description
    },
    modules[] {
      _key,
      title,
      summary,
      lessons[]-> {
        ${lessonCardFragment}
      }
    }
  }
`)

/* --------------------------------------------------------------------- lesson detail */

/**
 * A lesson does not store its parent course, so the course (and the lesson's position
 * inside it, for the "Lesson 5.1" label) is derived with a reverse reference.
 */
export const LESSON_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "lesson" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    videoUrl,
    durationSeconds,
    isFreePreview,
    studentCount,
    poster { ${imageFragment} },
    notes,
    proTip,
    keyPoints[] {
      _key,
      text
    },
    resources[] {
      _key,
      type,
      title,
      description,
      url
    },
    "course": *[_type == "course" && references(^._id)][0] {
      _id,
      title,
      "slug": slug.current,
      instructor->{ ${instructorCardFragment} },
      modules[] {
        _key,
        title,
        lessons[]-> {
          ${lessonCardFragment}
        }
      }
    }
  }
`)

/* ----------------------------------------------------------------- instructor detail */

export const INSTRUCTOR_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "instructor" && slug.current == $slug][0] {
    ${instructorCardFragment},
    bio,
    "courses": *[_type == "course" && references(^._id)]
      | order(isPopular desc, title asc) {
        ${courseCardFragment}
      }
  }
`)

/* ------------------------------------------------------------------- static params */

export const COURSE_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && defined(slug.current)].slug.current
`)

export const LESSON_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "lesson" && defined(slug.current)].slug.current
`)

export const INSTRUCTOR_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "instructor" && defined(slug.current)].slug.current
`)
