import {PlayIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {slugField} from '../shared/slug-field'

/**
 * A lesson deliberately stores no reference to its parent course — the course is derived
 * with a reverse reference (`*[_type == "course" && references(^._id)]`), which keeps a
 * lesson from having to be kept in sync with the course that lists it.
 */
export const lesson = defineType({
  name: 'lesson',
  title: 'Lesson',
  type: 'document',
  icon: PlayIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'video', title: 'Video'},
    {name: 'meta', title: 'Meta'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().max(120),
    }),
    slugField('lesson'),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      description: 'A YouTube, Vimeo or Bunny URL. Played on the lesson page as an embed.',
      type: 'url',
      group: 'video',
      validation: (rule) =>
        rule
          .required()
          .uri({scheme: ['https']})
          .error('Must be an https URL'),
    }),
    defineField({
      name: 'poster',
      title: 'Poster image',
      type: 'image',
      group: 'video',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'durationSeconds',
      title: 'Duration (seconds)',
      description: 'Stored in seconds; formatted for display. Search needs to do arithmetic on it.',
      type: 'number',
      group: 'video',
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'notes',
      title: 'Notes',
      type: 'richText',
      group: 'content',
    }),
    defineField({
      name: 'keyPoints',
      title: 'Key points',
      description: 'The "In this lesson you will" list.',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'keyPoint'})],
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: 'proTip',
      title: 'Pro tip',
      type: 'text',
      rows: 3,
      group: 'content',
      validation: (rule) => rule.max(400),
    }),
    defineField({
      name: 'resources',
      title: 'Resources',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'resource'})],
    }),
    defineField({
      name: 'isFreePreview',
      title: 'Free preview',
      description: 'Shows a "Free preview" label. This is a label, not access control.',
      type: 'boolean',
      group: 'meta',
      initialValue: false,
    }),
    defineField({
      name: 'studentCount',
      title: 'Student count',
      description: 'Display only.',
      type: 'number',
      group: 'meta',
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  preview: {
    select: {title: 'title', media: 'poster', durationSeconds: 'durationSeconds'},
    prepare({title, media, durationSeconds}) {
      const total = typeof durationSeconds === 'number' ? durationSeconds : 0
      const minutes = Math.floor(total / 60)
      const seconds = String(total % 60).padStart(2, '0')
      return {
        title,
        media,
        subtitle: total ? `${minutes}:${seconds}` : undefined,
      }
    },
  },
})
