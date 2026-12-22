import { ArrowDown, ArrowUp, Star } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { BookmarkButton } from '@/components/bookmark'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { LICENSE_SHORT, stars, TIER_LABEL, TYPE_LABEL, type Item, type SortKey } from '@/lib/catalog'

type Props = {
  list: Item[]
  saved: Set<string>
  onToggle: (id: string) => void
  onOpen: (id: string, opener: HTMLElement) => void
}

/** Arrow keys walk the results; Tab still reaches every control. */
export function arrowNav(e: KeyboardEvent<HTMLElement>) {
  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return
  const all = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-open]')]
  const at = all.indexOf(e.target as HTMLElement)
  if (at < 0) return
  const top = (el: HTMLElement) => el.getBoundingClientRect().top
  const columns = Math.max(1, all.filter((el) => Math.abs(top(el) - top(all[0])) < 4).length)
  const next = { ArrowLeft: at - 1, ArrowRight: at + 1, ArrowUp: at - columns, ArrowDown: at + columns, Home: 0, End: all.length - 1 }[e.key]!
  e.preventDefault()
  all[next]?.focus()
}

export function Grid({ list, saved, onToggle, onOpen }: Props) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-4" onKeyDown={arrowNav}>
      {list.map((i) => (
        <li
          key={i.id}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-foreground/20 hover:shadow-[0_12px_32px_-12px_rgb(15_20_35/0.22)] has-[[data-open]:focus-visible]:ring-2 has-[[data-open]:focus-visible]:ring-ring motion-safe:hover:-translate-y-0.5"
        >
          <div className="aspect-[40/21] overflow-hidden border-b border-border bg-muted">
            <img src={`./${i.image}`} alt="" width={640} height={336} loading="lazy" className="size-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-4">
            <h3 className="text-[15px] leading-snug font-semibold text-balance">
              <button type="button" data-open onClick={(e) => onOpen(i.id, e.currentTarget)} className="cursor-pointer text-left outline-none after:absolute after:inset-0">
                {i.name}
              </button>
            </h3>
            <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{i.description}</p>
            <div className="mt-auto flex items-center gap-3 pt-1">
              <p className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                <span className="text-foreground">{TYPE_LABEL[i.type]}</span>
                <span>{TIER_LABEL[i.tier]}</span>
                {i.stars != null && (
                  <span className="flex items-center gap-1 font-mono tabular-nums">
                    <Star className="size-3" aria-label="GitHub stars" />
                    {stars(i.stars)}
                  </span>
                )}
              </p>
              <BookmarkButton name={i.name} on={saved.has(i.id)} onToggle={() => onToggle(i.id)} className="relative z-10 -mr-2 -mb-2" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function TableView({ list, saved, onToggle, onOpen, sort, onSort }: Props & { sort: SortKey; onSort: (s: SortKey) => void }) {
  const head = (key: SortKey, label: string, className = '') => (
    <TableHead className={className} aria-sort={sort === key ? (key === 'stars' ? 'descending' : 'ascending') : undefined}>
      <button type="button" onClick={() => onSort(key)} className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-sm font-medium outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring">
        {label}
        {sort === key && (key === 'stars' ? <ArrowDown className="size-3" /> : <ArrowUp className="size-3" />)}
      </button>
    </TableHead>
  )
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card" onKeyDown={arrowNav}>
      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {head('name', 'Name', 'pl-4')}
            {head('type', 'Type', 'hidden w-36 md:table-cell')}
            {head('free', 'Price', 'hidden w-28 sm:table-cell')}
            <TableHead className="hidden w-28 xl:table-cell">License</TableHead>
            {head('stars', 'Stars', 'w-18 sm:w-20')}
            <TableHead className="w-12">
              <span className="sr-only">Bookmark</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {list.map((i) => (
            <TableRow key={i.id} className="relative">
              <TableCell className="py-2 pl-3 sm:pl-4">
                <div className="flex items-center gap-3">
                  <img src={`./${i.image}`} alt="" width={80} height={42} loading="lazy" className="hidden aspect-[40/21] w-20 rounded-md border border-border object-cover min-[420px]:block" />
                  <div className="min-w-0">
                    <button type="button" data-open onClick={(e) => onOpen(i.id, e.currentTarget)} className="block max-w-full cursor-pointer truncate rounded-sm text-left font-semibold outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring">
                      {i.name}
                    </button>
                    <p className="truncate text-xs text-muted-foreground md:hidden">
                      {TYPE_LABEL[i.type]} · {TIER_LABEL[i.tier]}
                    </p>
                    <p className="hidden truncate text-xs text-muted-foreground md:block">{i.description}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden truncate md:table-cell">{TYPE_LABEL[i.type]}</TableCell>
              <TableCell className="hidden truncate sm:table-cell">{TIER_LABEL[i.tier]}</TableCell>
              <TableCell className="hidden truncate xl:table-cell">{LICENSE_SHORT[i.licenseGroup]}</TableCell>
              <TableCell className="font-mono text-xs tabular-nums">{stars(i.stars)}</TableCell>
              <TableCell className="pl-0">
                <BookmarkButton name={i.name} on={saved.has(i.id)} onToggle={() => onToggle(i.id)} className="relative z-10" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
