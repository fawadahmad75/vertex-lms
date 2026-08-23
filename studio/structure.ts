// NOTE: the installed @sanity/icons is v3.8.0, which exposes icons as named exports from the
// package root and ships no per-icon subpaths. Import from the root here, not '@sanity/icons/Book'.
import {BookIcon, PlayIcon, TagIcon, UserIcon} from '@sanity/icons'
import type {StructureResolver} from 'sanity/structure'

/**
 * An explicit list rather than `S.documentTypeListItems()`, so document types added later
 * (video, agent context) have to be placed deliberately instead of appearing unsorted.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('course').title('Courses').icon(BookIcon),
      S.documentTypeListItem('lesson').title('Lessons').icon(PlayIcon),
      S.divider(),
      S.documentTypeListItem('instructor').title('Instructors').icon(UserIcon),
      S.documentTypeListItem('category').title('Categories').icon(TagIcon),
    ])
