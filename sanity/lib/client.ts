import 'server-only'

import {createClient} from 'next-sanity'

import {apiVersion, dataset, projectId} from '../env'

/**
 * Server-only. The dataset is private, so every read is authenticated with a Viewer token.
 * Deliberately not prefixed with NEXT_PUBLIC_ — it must never reach the browser, and the
 * `server-only` import above turns any client-side import of this module into a build error.
 */
const token = process.env.SANITY_API_READ_TOKEN

if (!token) {
  throw new Error('Missing environment variable: SANITY_API_READ_TOKEN')
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  // The CDN does not serve authenticated reads of a private dataset, so go to the API.
  // Freshness is controlled by Next's cache in `sanity/lib/fetch.ts` instead.
  useCdn: false,
  perspective: 'published',
})
