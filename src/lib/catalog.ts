import raw from '@/data.json'
import stackData from '@/stacks.json'
import { licenseOf, tierOf, TYPE_LABEL, type LicenseGroup, type Tier } from './classify'

export { TYPE_LABEL }

export type { LicenseGroup, Tier }

export type Item = (typeof raw.items)[number] & {
  id: string
  tier: Tier
  licenseGroup: LicenseGroup
  hasRepo: boolean
  reels: string[]
  haystack: string
}

export const TIER_LABEL: Record<Tier, string> = { free: 'Free', freemium: 'Freemium', paid: 'Paid', unlisted: 'Price not listed' }
export const LICENSE_LABEL: Record<LicenseGroup, string> = {
  permissive: 'Permissive (MIT, Apache)',
  'open-core': 'Open core or restricted parts',
  conditions: 'Open with conditions',
  proprietary: 'Proprietary',
  unclear: 'Unclear or unspecified',
}
export const LICENSE_SHORT: Record<LicenseGroup, string> = {
  permissive: 'Permissive',
  'open-core': 'Open core',
  conditions: 'Conditions',
  proprietary: 'Proprietary',
  unclear: 'Unclear',
}

export const SCOUT = 'Scout research'
export const USER_LINK = 'User link'
export const reelId = (url: string) => url.replace(/\/+$/, '').split('/').pop()!

export const items: Item[] = raw.items.map((it) => {
  const reels = it.source_reel_urls.length ? it.source_reel_urls.map(reelId) : [it.source === USER_LINK ? USER_LINK : SCOUT]
  return {
    ...it,
    id: it.image.replace(/^assets\/|\.webp$/g, ''),
    tier: tierOf(it.pricing),
    licenseGroup: licenseOf(it.license),
    hasRepo: !!it.repo_url?.includes('github.com'),
    reels,
    haystack: [it.name, TYPE_LABEL[it.type], it.description, it.pricing, it.license, it.caveats, it.framework, it.use_when, it.slug].join(' ').toLowerCase(),
  }
})

export const bySlug = new Map(items.map((i) => [i.id, i]))
export type Stack = Omit<(typeof stackData)[number], 'items'> & { items: (Item & { role: string; why: string })[] }
export const stacks: Stack[] = stackData.map((s) => ({ ...s, items: s.items.map((x) => ({ ...bySlug.get(x.slug)!, role: x.role, why: x.why })) }))
export const MATURITY_LABEL: Record<string, string> = { established: 'Established', growing: 'Growing', early: 'Early', experimental: 'Experimental' }
export const scoutCount = items.filter((i) => i.reels.includes(SCOUT)).length
export const userLinkCount = items.filter((i) => i.reels.includes(USER_LINK)).length
export const allReels = [...new Map(items.flatMap((i) => i.source_reel_urls.map((u) => [reelId(u), u] as const))).entries()]
export const checkedOn = new Date(raw.generated_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export const stars = (n: number | null) =>
  n == null ? '–' : n >= 1000 ? `${(n / 1000).toFixed(n >= 100_000 ? 0 : 1)}k` : String(n)

export type SortKey = 'stars' | 'name' | 'type' | 'free'
export const SORTS: { value: SortKey; label: string }[] = [
  { value: 'stars', label: 'Most stars' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'type', label: 'Type' },
  { value: 'free', label: 'Free first' },
]
const tierRank: Record<Tier, number> = { free: 0, freemium: 1, paid: 2, unlisted: 3 }
const byName = (a: Item, b: Item) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })
const byStars = (a: Item, b: Item) => (b.stars ?? -1) - (a.stars ?? -1) || byName(a, b)
export const compare: Record<SortKey, (a: Item, b: Item) => number> = {
  stars: byStars,
  name: byName,
  type: (a, b) => TYPE_LABEL[a.type].localeCompare(TYPE_LABEL[b.type]) || byStars(a, b),
  free: (a, b) => tierRank[a.tier] - tierRank[b.tier] || byStars(a, b),
}

export type Filters = {
  type: string[]
  tier: string[]
  license: string[]
  reel: string[]
  preferred: boolean
  repo: boolean
  saved: boolean
}
export const NO_FILTERS: Filters = { type: [], tier: [], license: [], reel: [], preferred: false, repo: false, saved: false }

export function matches(i: Item, f: Filters, terms: string[], saved: Set<string>, skip?: keyof Filters) {
  return (
    terms.every((t) => i.haystack.includes(t)) &&
    (skip === 'type' || !f.type.length || f.type.includes(i.type)) &&
    (skip === 'tier' || !f.tier.length || f.tier.includes(i.tier)) &&
    (skip === 'license' || !f.license.length || f.license.includes(i.licenseGroup)) &&
    (skip === 'reel' || !f.reel.length || i.reels.some((r) => f.reel.includes(r))) &&
    (!f.preferred || i.preferred_stack) &&
    (!f.repo || i.hasRepo) &&
    (!f.saved || saved.has(i.id))
  )
}

export const toMarkdown = (list: Item[]) =>
  `# Design shortlist\n\n${list
    .map((i) => {
      const raw = i.site_url || i.repo_url || ''
      const url = /^\.?\//.test(raw) && typeof location !== 'undefined' ? new URL(raw, location.href).href : raw
      return `- [${i.name.replace(/[[\]]/g, '')}](${url}) · ${TYPE_LABEL[i.type]} · ${TIER_LABEL[i.tier]} · ${i.license ?? 'license unspecified'}${i.stars ? ` · ★ ${stars(i.stars)}` : ''}\n  ${i.description}${i.caveats ? `\n  - Gotcha: ${i.caveats}` : ''}`
    })
    .join('\n')}\n`
