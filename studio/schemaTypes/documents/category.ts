import {TagIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

import {slugField} from '../shared/slug-field'

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().max(60),
    }),
    slugField('category'),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'description'},
  },
})
