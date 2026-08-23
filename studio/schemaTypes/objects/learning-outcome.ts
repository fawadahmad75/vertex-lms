import {BulbOutlineIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

/**
 * One entry in a course's "What you'll learn" section. The icon is picked from a curated
 * list of the lucide names the frontend already renders, so authors cannot pick a name
 * the site has no icon for.
 */
export const learningOutcome = defineType({
  name: 'learningOutcome',
  title: 'Learning outcome',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {
        list: [
          {title: 'Lightbulb', value: 'lightbulb'},
          {title: 'Layers', value: 'layers'},
          {title: 'Code', value: 'code'},
          {title: 'Rocket', value: 'rocket'},
          {title: 'Shield', value: 'shield'},
          {title: 'Gauge', value: 'gauge'},
          {title: 'Database', value: 'database'},
          {title: 'Workflow', value: 'workflow'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required().max(200),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'description'},
  },
})
