export const dynamic = 'force-static'

import type { MetadataRoute } from 'next'
import { loadEntities } from '../lib/data/load-entities'
import { incidentPageCount, incidentPageHref } from '../lib/incidents/incident-pagination'
import { SITE_URL } from '../lib/site-constants'

function latestReviewedDate(entities: ReturnType<typeof loadEntities>) {
  const dates = entities
    .map((entity) => entity.last_verified_at)
    .filter((value): value is string => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value))
    .sort()
  return new Date(`${dates.at(-1) ?? '2026-04-26'}T00:00:00.000Z`)
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entities = loadEntities()
  const registryLastModified = latestReviewedDate(entities)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/dead/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/active/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/explore/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/compare/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/stats/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/stats/annual/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/stats/origins/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/quality/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/updates/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/incidents/`, lastModified: registryLastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/incidents/binance-2026-security-breach/`, lastModified: new Date('2026-10-30T00:00:00.000Z'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/monthly/`, lastModified: registryLastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/methodology/`, lastModified: registryLastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/about/`, lastModified: registryLastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/donate/`, lastModified: registryLastModified, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/data-use/`, lastModified: registryLastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/data-use/sample/`, lastModified: registryLastModified, changeFrequency: 'monthly', priority: 0.5 },
  ]

  const incidentPaginationRoutes: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(incidentPageCount() - 1, 0) },
    (_, index) => ({
      url: `${SITE_URL}${incidentPageHref(index + 2)}`,
      lastModified: registryLastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.65,
    }),
  )

  const entityRoutes: MetadataRoute.Sitemap = entities.map((entity) => ({
    url: `${SITE_URL}/exchange/${entity.slug}/`,
    lastModified: entity.last_verified_at ? new Date(`${entity.last_verified_at}T00:00:00.000Z`) : registryLastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const japaneseStaticPaths = [
    '/ja/',
    '/ja/dead/',
    '/ja/active/',
    '/ja/explore/',
    '/ja/stats/',
    '/ja/quality/',
    '/ja/updates/',
    '/ja/incidents/',
    '/ja/monthly/',
    '/ja/methodology/',
    '/ja/about/',
    '/ja/donate/',
  ] as const

  const japaneseStaticRoutes: MetadataRoute.Sitemap = japaneseStaticPaths.map((pathname) => ({
    url: `${SITE_URL}${pathname}`,
    lastModified: registryLastModified,
    changeFrequency: pathname === '/ja/monthly/' ? 'monthly' : 'weekly',
    priority: pathname === '/ja/' ? 0.9 : pathname === '/ja/donate/' ? 0.4 : 0.7,
  }))

  return [
    ...staticRoutes,
    ...incidentPaginationRoutes,
    ...entityRoutes,
    ...japaneseStaticRoutes,
  ]
}
