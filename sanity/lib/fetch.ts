import 'server-only'

import type {QueryParams} from 'next-sanity'

import {client} from './client'

/**
 * The one way the app reads content.
 *
 * Next 16 does not cache fetches by default, so caching is opted into here: a time-based
 * revalidate plus cache tags, so a later Sanity webhook route can `revalidateTag('course')`
 * and refresh only what changed.
 *
 * There is no Live Content API / `defineLive` setup on purpose: it wants a browser token to
 * do its job, and the browser must never hold a Sanity token.
 */
export const DEFAULT_REVALIDATE = 60

export async function sanityFetch<const QueryString extends string>({
  query,
  params = {},
  revalidate = DEFAULT_REVALIDATE,
  tags = [],
}: {
  query: QueryString
  params?: QueryParams
  /** Seconds. `false` caches indefinitely — pair it with `tags`. */
  revalidate?: number | false
  tags?: string[]
}) {
  return client.fetch(query, params, {
    next: {
      // Tag-based invalidation supersedes the timer when tags are supplied.
      revalidate: tags.length ? false : revalidate,
      tags,
    },
  })
}

/**
 * Uncached, CDN-free read for build-time work such as `generateStaticParams`, where a stale
 * or cached response would bake the wrong set of routes.
 */
export async function sanityFetchStatic<const QueryString extends string>({
  query,
  params = {},
}: {
  query: QueryString
  params?: QueryParams
}) {
  return client.fetch(query, params, {next: {revalidate: 0}})
}
