import {SparklesIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

/**
 * One bullet in a lesson's "In this lesson you will" list. An object rather than a bare
 * string so each item keeps a stable `_key` and the search layer can project it.
 */
export const keyPoint = defineType({
  name: 'keyPoint',
  title: 'Key point',
  type: 'object',
  icon: SparklesIcon,
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
      validation: (rule) => rule.required().max(160),
    }),
  ],
  preview: {
    select: {title: 'text'},
  },
})
