import { Check } from 'lucide-react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { allReels, items, SCOUT, scoutCount, USER_LINK, userLinkCount, LICENSE_LABEL, matches, TIER_LABEL, TYPE_LABEL, type Filters, type Item } from '@/lib/catalog'

type Facet = 'type' | 'tier' | 'license' | 'reel'

type Props = {
  filters: Filters
  onChange: (f: Filters) => void
  terms: string[]
  saved: Set<string>
  dark: boolean
}

function count(all: Item[], facet: Facet, value: string) {
  return all.filter((i) =>
    facet === 'type' ? i.type === value : facet === 'tier' ? i.tier === value : facet === 'license' ? i.licenseGroup === value : i.reels.includes(value),
  ).length
}

export function FilterPanel({ filters, onChange, terms, saved, dark }: Props) {
  const group = (title: string, facet: Facet, options: [string, string][], mono = false) => {
    const pool = items.filter((i) => matches(i, filters, terms, saved, facet))
    return (
      <fieldset className="border-t border-border pt-4">
        <legend className="float-left mb-2 w-full text-[13px] font-semibold">{title}</legend>
        <div className="clear-both">
          {options.map(([value, label]) => {
            const on = filters[facet].includes(value)
            const n = count(pool, facet, value)
            return (
              <label key={value} className={`group flex min-h-8 cursor-pointer items-center gap-2.5 text-[13px] ${!n && !on ? 'text-muted-foreground' : ''}`}>
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={on}
                  onChange={() => onChange({ ...filters, [facet]: on ? filters[facet].filter((v) => v !== value) : [...filters[facet], value] })}
                />
                <span className="grid size-4 shrink-0 place-items-center rounded-[5px] border border-input bg-card transition-colors group-hover:border-muted-foreground peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
                  {on && <Check className="size-3 text-brand-foreground" strokeWidth={3} />}
                </span>
                <span className={`min-w-0 flex-1 truncate ${mono && label !== SCOUT && label !== USER_LINK ? 'font-mono text-xs' : ''}`}>{label}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{n}</span>
              </label>
            )
          })}
        </div>
      </fieldset>
    )
  }
  const toggle = (key: 'saved' | 'preferred' | 'repo', label: string) => (
    <div className="flex min-h-9 items-center text-[13px]">
      <Switch size="sm" theme={dark ? 'dark' : 'light'} label={label} checked={filters[key]} onChange={(v) => onChange({ ...filters, [key]: v })} />
    </div>
  )
  const present = <K extends string>(labels: Record<K, string>, has: (k: string) => boolean) =>
    (Object.entries(labels) as [K, string][]).filter(([k]) => has(k))

  return (
    <div className="flex flex-col gap-4">
      <div>
        {toggle('saved', 'Bookmarked')}
        {toggle('preferred', 'Preferred stack')}
        {toggle('repo', 'Has GitHub repo')}
      </div>
      {group('Type', 'type', present(TYPE_LABEL, (k) => items.some((i) => i.type === k)).sort((a, b) => count(items, 'type', b[0]) - count(items, 'type', a[0])))}
      {group('Pricing', 'tier', present(TIER_LABEL, (k) => items.some((i) => i.tier === k)))}
      {group('License', 'license', present(LICENSE_LABEL, (k) => items.some((i) => i.licenseGroup === k)))}
      {group('Source', 'reel', [...allReels.map(([id]) => [id, id] as [string, string]), ...(scoutCount ? [[SCOUT, SCOUT] as [string, string]] : []), ...(userLinkCount ? [[USER_LINK, USER_LINK] as [string, string]] : [])], true)}
    </div>
  )
}
