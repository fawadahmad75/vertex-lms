import {defineField} from 'sanity'

/**
 * Slugs are the public URL key for a document, so a duplicate silently breaks a route.
 * The async check enforces uniqueness across published and draft copies of the type.
 */
export function slugField(documentType: string, source = 'title') {
  return defineField({
    name: 'slug',
    title: 'Slug',
    type: 'slug',
    options: {source, maxLength: 96},
    validation: (rule) =>
      rule.required().custom(async (slug, context) => {
        const current = slug?.current
        if (!current) return 'Required'
        if (!/^[a-z0-9-]+$/.test(current)) {
          return 'Slug must be lowercase letters, numbers and hyphens only'
        }

        const client = context.getClient({apiVersion: '2026-08-22'})
        const id = context.document?._id?.replace(/^drafts\./, '') ?? ''

        const duplicates = await client.fetch<number>(
          `count(*[_type == $type && slug.current == $slug && !(_id in [$id, "drafts." + $id])])`,
          {type: documentType, slug: current, id},
        )

        return duplicates === 0 || 'Another document already uses this slug'
      }),
  })
}
