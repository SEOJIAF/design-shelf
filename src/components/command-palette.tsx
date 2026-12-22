import { Layers, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { items, stacks, TYPE_LABEL } from '@/lib/catalog'

export type PaletteAction = { id: string; label: string; icon: ReactNode; run: () => void; hint?: string }
type Row = { key: string; group: string; label: string; sub?: string; icon: ReactNode; run: () => void }

const score = (hay: string, terms: string[]) => terms.every((t) => hay.includes(t))

/** Cmd/Ctrl+K: one field that reaches every item, every stack and the page's own actions. */
export function CommandPalette({ open, onOpenChange, actions, onItem, onStack }: {
  open: boolean
  onOpenChange: (open: boolean) => void
  actions: PaletteAction[]
  onItem: (id: string) => void
  onStack: (id: string) => void
}) {
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) (setQ(''), setAt(0))
  }, [open])

  const rows = useMemo<Row[]>(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
    const acts = actions.filter((a) => score(a.label.toLowerCase(), terms)).map((a) => ({ key: `a:${a.id}`, group: 'Actions', label: a.label, sub: a.hint, icon: a.icon, run: a.run }))
    const st = stacks
      .filter((s) => score(`${s.title} ${s.task} ${s.id}`.toLowerCase(), terms))
      .map((s) => ({ key: `s:${s.id}`, group: 'Stacks', label: s.title, sub: `${s.items.length} picks`, icon: <Layers />, run: () => onStack(s.id) }))
    const its = (terms.length ? items.filter((i) => score(`${i.name} ${i.id} ${TYPE_LABEL[i.type]} ${i.framework} ${i.description}`.toLowerCase(), terms)) : [])
      .slice(0, 30)
      .map((i) => ({ key: `i:${i.id}`, group: 'Items', label: i.name, sub: TYPE_LABEL[i.type], icon: <img src={`./${i.image}`} alt="" className="size-6 rounded-md object-cover" />, run: () => onItem(i.id) }))
    return [...acts, ...st, ...its]
  }, [q, actions, onItem, onStack])

  useEffect(() => setAt(0), [q])
  useEffect(() => {
    listRef.current?.querySelector(`[data-at="${at}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [at])

  const choose = (r: Row | undefined) => {
    if (!r) return
    onOpenChange(false)
    // After the palette's own close, so focus and the next dialog do not fight it.
    setTimeout(r.run, 0)
  }

  let lastGroup = ''
  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent className="w-[min(36rem,calc(100%-1.5rem))]! mt-[9dvh]! mb-auto! max-h-[min(34rem,80dvh)]! gap-0! px-2! pt-2! pb-2!">
        <GlassDialogTitle className="sr-only">Command menu</GlassDialogTitle>
        <label className="flex h-12 shrink-0 items-center gap-2.5 rounded-[30px] bg-current/5 px-4">
          <Search className="size-4 shrink-0 opacity-60" />
          <input
            autoFocus
            role="combobox"
            aria-expanded
            aria-controls="palette-list"
            aria-activedescendant={rows[at] ? `palette-${at}` : undefined}
            aria-label="Search items, stacks and actions"
            placeholder="Search items, stacks and actions"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') (e.preventDefault(), setAt((n) => Math.min(rows.length - 1, n + 1)))
              else if (e.key === 'ArrowUp') (e.preventDefault(), setAt((n) => Math.max(0, n - 1)))
              else if (e.key === 'Home' && !q) (e.preventDefault(), setAt(0))
              else if (e.key === 'Enter') (e.preventDefault(), choose(rows[at]))
            }}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:opacity-60 sm:text-[15px]"
          />
          <kbd className="hidden rounded-md border border-current/15 px-1.5 font-mono text-[11px] opacity-60 sm:block">esc</kbd>
        </label>
        <div ref={listRef} id="palette-list" role="listbox" aria-label="Results" className="mt-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-1">
          {rows.length === 0 && <p className="px-3 py-8 text-center text-sm opacity-60">Nothing matches “{q}”</p>}
          {rows.map((r, n) => {
            const head = r.group !== lastGroup ? ((lastGroup = r.group), r.group) : null
            return (
              <div key={r.key}>
                {head && <div aria-hidden className="px-3 pt-3 pb-1 text-xs font-medium opacity-55">{head}</div>}
                <div
                  id={`palette-${n}`}
                  data-at={n}
                  role="option"
                  aria-selected={n === at}
                  onPointerMove={() => n !== at && setAt(n)}
                  onClick={() => choose(r)}
                  className="flex h-11 cursor-pointer items-center gap-3 rounded-2xl px-3 text-[15px] aria-selected:bg-current/8 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:opacity-70"
                >
                  <span className="grid size-6 shrink-0 place-items-center">{r.icon}</span>
                  <span className="min-w-0 truncate">{r.label}</span>
                  {r.sub && <span className="ml-auto shrink-0 pl-3 text-xs opacity-55">{r.sub}</span>}
                </div>
              </div>
            )
          })}
        </div>
      </GlassDialogContent>
    </GlassDialog>
  )
}


