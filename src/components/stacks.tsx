import { BookmarkPlus, Layers, Link2, X } from 'lucide-react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { stacks, type Item } from '@/lib/catalog'

/** The six recipes as a quiet row of chips under the intro; one at a time narrows the shelf to it. */
export function StacksRow({ active, onPick }: { active: string | null; onPick: (id: string | null) => void }) {
  return (
    <nav aria-label="Curated stacks" className="mt-6 flex items-center gap-2">
      <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
        <Layers className="size-4" />
        <span className="max-sm:sr-only">Stacks</span>
      </span>
      <div className="-my-1 flex min-w-0 gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {stacks.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={active === s.id}
            onClick={() => onPick(active === s.id ? null : s.id)}
            className="h-8 shrink-0 cursor-pointer rounded-full border border-border bg-card/70 px-3 text-[13px] whitespace-nowrap outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {s.title}
          </button>
        ))}
      </div>
    </nav>
  )
}

export type Pinned = { title: string; summary: string; items: (Item & { role?: string })[] }

/** What the shelf is narrowed to (a stack or a shared shortlist): each pick with its role, and what to do with them. */
export function PinnedPanel({ set, saved, onOpen, onSaveAll, onShare, onClose, kind }: {
  set: Pinned
  saved: Set<string>
  onOpen: (id: string, el: HTMLElement) => void
  onSaveAll: () => void
  onShare?: () => void
  onClose: () => void
  kind: 'stack' | 'shared'
}) {
  const all = set.items.every((i) => saved.has(i.id))
  return (
    <section aria-label={set.title} className="mb-4 rounded-3xl border border-border bg-card/70 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold tracking-tight">{set.title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground text-pretty">{set.summary}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={kind === 'stack' ? 'Close stack' : 'Close shared shortlist'} className="-mt-1 -mr-1 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
          <X className="size-4" />
        </button>
      </div>
      <ol className="mt-3 flex flex-wrap gap-1.5">
        {set.items.map((i) => (
          <li key={i.id}>
            <button type="button" onClick={(e) => onOpen(i.id, e.currentTarget)} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-foreground/5 pr-3 pl-1 text-[13px] outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring">
              <img src={`./${i.image}`} alt="" className="size-6 rounded-full object-cover" />
              {i.role && <span className="text-muted-foreground">{i.role}</span>}
              <span className="font-medium">{i.name.replace(/\s*\(.*\)$/, '')}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        <GlassButton material="tinted" pull={false} icon={<BookmarkPlus />} iconPosition="start" className="bg-primary text-primary-foreground" onClick={onSaveAll} disabled={all}>
          {all ? 'All in your shortlist' : kind === 'stack' ? 'Add stack to shortlist' : 'Save to my shortlist'}
        </GlassButton>
        {onShare && (
          <GlassButton pull={false} icon={<Link2 />} iconPosition="start" onClick={onShare}>
            Copy link
          </GlassButton>
        )}
      </div>
    </section>
  )
}
