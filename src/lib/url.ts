// The page's state in its address, so a filtered view, a stack, an item or a shortlist can be shared.
// Query: ?q=&type=&pricing=&license=&source=&stack=   Hash: #item=slug | #shortlist=a,b | #compare=a,b
import { NO_FILTERS, SCOUT, USER_LINK, type Filters } from './catalog'

export const SITE = 'https://design.oryks.org'
const SCOUT_PARAM = 'scout'
const USER_PARAM = 'user'
const list = (v: string | null) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : [])

export function readQuery(search = location.search) {
  const p = new URLSearchParams(search)
  const filters: Filters = {
    ...NO_FILTERS,
    type: list(p.get('type')),
    tier: list(p.get('pricing')),
    license: list(p.get('license')),
    reel: list(p.get('source')).map((s) => (s === SCOUT_PARAM ? SCOUT : s === USER_PARAM ? USER_LINK : s)),
  }
  return { q: p.get('q') ?? '', filters, stack: p.get('stack') }
}

export function writeQuery(q: string, f: Filters, stack: string | null) {
  const p = new URLSearchParams()
  if (q.trim()) p.set('q', q.trim())
  if (f.type.length) p.set('type', f.type.join(','))
  if (f.tier.length) p.set('pricing', f.tier.join(','))
  if (f.license.length) p.set('license', f.license.join(','))
  if (f.reel.length) p.set('source', f.reel.map((r) => (r === SCOUT ? SCOUT_PARAM : r === USER_LINK ? USER_PARAM : r)).join(','))
  if (stack) p.set('stack', stack)
  const qs = p.toString().replace(/%2C/g, ',')
  const next = `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`
  if (next !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(history.state, '', next)
}

export type HashState = { item?: string; shortlist?: string[]; compare?: string[] }
export function readHash(hash = location.hash): HashState {
  const m = /^#(item|shortlist|compare)=(.*)$/.exec(hash)
  if (!m) return {}
  const v = decodeURIComponent(m[2])
  return m[1] === 'item' ? { item: v } : { [m[1]]: list(v) }
}
export function writeHash(state: HashState) {
  const h = state.item ? `#item=${state.item}` : state.compare?.length ? `#compare=${state.compare.join(',')}` : state.shortlist?.length ? `#shortlist=${state.shortlist.join(',')}` : ''
  if (h !== location.hash) history.replaceState(history.state, '', `${location.pathname}${location.search}${h}`)
}

/** The shareable address of this page: the live site when opened from disk. */
export const pageUrl = () => (location.protocol.startsWith('http') ? `${location.origin}${location.pathname}` : `${SITE}/`)
export const itemLink = (slug: string) => `${pageUrl()}#item=${slug}`
export const shortlistLink = (slugs: string[]) => `${pageUrl()}#shortlist=${slugs.join(',')}`
