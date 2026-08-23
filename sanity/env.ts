/**
 * Browser-safe Sanity project identifiers. These are not secrets and may be imported from
 * client components (e.g. via `sanity/lib/image.ts`).
 *
 * The read token deliberately does NOT live here — it is read inside `sanity/lib/client.ts`,
 * which is guarded by `server-only`, so it can never be pulled into a client bundle.
 */
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-08-22'

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET',
)

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID',
)

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }

  return v
}
