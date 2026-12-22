import { Bot, Columns3, Copy, Filter, LayoutGrid, Link2, Moon, Rows3, Search, SlidersHorizontal, Sun, X } from 'lucide-react'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { CommandPalette, type PaletteAction } from '@/components/command-palette'
import { Compare, MAX_COMPARE } from '@/components/compare'
import { PinnedPanel, StacksRow, type Pinned } from '@/components/stacks'
import { AgentSkillButton, AgentSkillDialog, AgentSkillPill } from '@/components/agent-skill'
import { Detail } from '@/components/detail'
import { FilterPanel } from '@/components/filters'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Grid, TableView } from '@/components/results'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { allReels, bySlug, checkedOn, SCOUT, scoutCount, USER_LINK, userLinkCount, stacks, compare, items, LICENSE_SHORT, matches, NO_FILTERS, SORTS, TIER_LABEL, toMarkdown, TYPE_LABEL, type Filters, type SortKey } from '@/lib/catalog'
import { copyText, useMedia, useStored } from '@/lib/hooks'
import { pageUrl, readHash, readQuery, shortlistLink, writeHash, writeQuery } from '@/lib/url'

const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')
const isView = (v: unknown): v is 'grid' | 'table' => v === 'grid' || v === 'table'
const isTheme = (v: unknown): v is 'light' | 'dark' | null => v === null || v === 'light' || v === 'dark'

/** Three staggered rows of the real previews: what is on the shelf, and something for the glass to bend. */
function Shelf() {
  return (
    <div aria-hidden className="shelf pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 overflow-hidden sm:h-96">
      <div className="flex -rotate-4 flex-col gap-3 pt-1">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex w-max gap-3" style={{ marginLeft: -40 - row * 90 }}>
            {items.filter((_, n) => n % 3 === row).map((i) => (
              <img key={i.id} src={`./${i.image}`} alt="" width={240} height={126} className="h-20 w-[9.5rem] rounded-xl object-cover sm:h-28 sm:w-[13.3rem]" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

const known = (slugs: string[] | undefined) => (slugs ?? []).filter((s) => bySlug.has(s))
// What the address asked for when the page opened: read once, before the first render.
const start = (() => {
  const q = readQuery()
  const h = readHash()
  const stack = q.stack && stacks.some((s) => s.id === q.stack) ? q.stack : null
  const shared = known(h.shortlist)
  return {
    ...q,
    pin: (stack ? { kind: 'stack', id: stack } : shared.length ? { kind: 'shared', slugs: shared } : null) as Pin,
    item: h.item && bySlug.has(h.item) ? h.item : null,
    compare: known(h.compare).slice(0, MAX_COMPARE),
  }
})()
type Pin = { kind: 'stack'; id: string } | { kind: 'shared'; slugs: string[] } | null

export default function App() {
  const [query, setQuery] = useState(start.q)
  const [sort, setSort] = useState<SortKey>('stars')
  const [filters, setFilters] = useState<Filters>(start.filters)
  const [pin, setPin] = useState<Pin>(start.pin)
  const [compareIds, setCompareIds] = useState<string[]>(start.compare)
  const [palette, setPalette] = useState(false)
  const [view, setView] = useStored('shelf.view', 'grid', isView)
  const [theme, setTheme] = useStored<'light' | 'dark' | null>('shelf.theme', null, isTheme)
  const [bookmarks, setBookmarks] = useStored('shelf.bookmarks', [] as string[], isStrings)
  const [openId, setOpenId] = useState<string | null>(start.item)
  const [drawer, setDrawer] = useState(false)
  const opener = useRef<HTMLElement | null>(null)
  const search = useRef<HTMLInputElement>(null)
  const systemDark = useMedia('(prefers-color-scheme: dark)')
  const desktop = useMedia('(min-width: 1024px)')
  const dark = theme ? theme === 'dark' : systemDark

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((o) => !o)
        return
      }
      if (e.key === '/' && !el.closest('input, textarea, [role="dialog"]')) {
        e.preventDefault()
        search.current?.focus()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const saved = useMemo(() => new Set(bookmarks.filter((id) => items.some((i) => i.id === id))), [bookmarks])
  const deferred = useDeferredValue(query)
  const terms = useMemo(() => deferred.toLowerCase().split(/\s+/).filter(Boolean), [deferred])
  const stack = pin?.kind === 'stack' ? stacks.find((s) => s.id === pin.id) ?? null : null
  const pinIds = useMemo(() => (pin ? new Set(pin.kind === 'stack' ? (stacks.find((s) => s.id === pin.id)?.items ?? []).map((i) => i.id) : pin.slugs) : null), [pin])
  const list = useMemo(() => items.filter((i) => (!pinIds || pinIds.has(i.id)) && matches(i, filters, terms, saved)).sort(compare[sort]), [filters, terms, saved, sort, pinIds])
  const pinned: Pinned | null = stack
    ? { title: stack.title, summary: stack.task, items: stack.items }
    : pin?.kind === 'shared'
      ? { title: 'Shared shortlist', summary: `${pin.slugs.length} ${pin.slugs.length === 1 ? 'item' : 'items'} someone picked from the shelf. Save them to keep them in your own shortlist.`, items: pin.slugs.map((s) => bySlug.get(s)!) }
      : null
  const comparing = compareIds.map((id) => bySlug.get(id)!).filter(Boolean)

  // The address follows the page, so whatever is on screen can be shared as it is.
  useEffect(() => writeQuery(query, filters, stack?.id ?? null), [query, filters, stack])
  useEffect(() => writeHash({ item: openId ?? undefined, compare: compareIds, shortlist: pin?.kind === 'shared' ? pin.slugs : undefined }), [openId, compareIds, pin])
  useEffect(() => {
    const onHash = () => {
      const h = readHash()
      if (h.item && bySlug.has(h.item)) setOpenId(h.item)
      if (h.compare) setCompareIds(known(h.compare).slice(0, MAX_COMPARE))
      if (h.shortlist && known(h.shortlist).length) setPin({ kind: 'shared', slugs: known(h.shortlist) })
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  const shortlist = items.filter((i) => saved.has(i.id)).sort(compare[sort])
  const open = items.find((i) => i.id === openId) ?? null

  const toggle = (id: string) => setBookmarks((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]))
  const copy = async (text: string, done: string) => {
    if (await copyText(text)) toast.success(done)
    else toast.error('Copy failed. Your browser blocked the clipboard')
  }
  const saveAll = (ids: string[]) => {
    const add = ids.filter((id) => !saved.has(id))
    setBookmarks((b) => [...b, ...add.filter((id) => !b.includes(id))])
    toast.success(add.length ? `Added ${add.length} to your shortlist` : 'Already in your shortlist')
  }
  const pickStack = (id: string | null) => {
    setPin(id ? { kind: 'stack', id } : null)
    if (id) document.getElementById('results')?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const stackLink = (id: string) => `${pageUrl()}?stack=${id}`
  const viewLink = () => (location.protocol.startsWith('http') ? location.href : `${pageUrl()}${location.search}${location.hash}`)
  const openCompare = (ids = shortlist.map((i) => i.id)) => {
    if (ids.length < 2) return void toast('Save at least two items to compare them')
    if (ids.length > MAX_COMPARE) toast(`Comparing the first ${MAX_COMPARE} of ${ids.length}`)
    setCompareIds(ids.slice(0, MAX_COMPARE))
  }
  const clearSaved = () => {
    const before = bookmarks
    setBookmarks([])
    setFilters((f) => ({ ...f, saved: false }))
    toast('Shortlist cleared', { action: { label: 'Undo', onAction: () => setBookmarks(before) } })
  }

  const chips = [
    ...filters.type.map((v) => ['type', v, TYPE_LABEL[v]] as const),
    ...filters.tier.map((v) => ['tier', v, TIER_LABEL[v as keyof typeof TIER_LABEL]] as const),
    ...filters.license.map((v) => ['license', v, LICENSE_SHORT[v as keyof typeof LICENSE_SHORT]] as const),
    ...filters.reel.map((v) => ['reel', v, v === SCOUT || v === USER_LINK ? v : `Reel ${v}`] as const),
    ...(filters.saved ? [['saved', '', 'Bookmarked'] as const] : []),
    ...(filters.preferred ? [['preferred', '', 'Preferred stack'] as const] : []),
    ...(filters.repo ? [['repo', '', 'Has GitHub repo'] as const] : []),
  ]
  const remove = (key: keyof Filters, value: string) =>
    setFilters((f) => ({ ...f, [key]: Array.isArray(f[key]) ? (f[key] as string[]).filter((v) => v !== value) : false }))
  const reset = () => {
    setFilters(NO_FILTERS)
    setQuery('')
    setPin(null)
  }
  const panel = <FilterPanel filters={filters} onChange={setFilters} terms={terms} saved={saved} dark={dark} />
  const [agentOpen, setAgentOpen] = useState(false)
  const [agentTip, setAgentTip] = useStored('shelf.agentTip', true, (v): v is boolean => typeof v === 'boolean')
  const themeButton = (
    <GlassButton pull={false} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(dark ? 'light' : 'dark')} className="size-10 !px-0">
      {dark ? <Sun /> : <Moon />}
    </GlassButton>
  )

  const paletteActions: PaletteAction[] = [
    { id: 'agents', label: 'For agents: add the shelf as a skill', icon: <Bot />, run: () => setAgentOpen(true) },
    { id: 'theme', label: dark ? 'Switch to light mode' : 'Switch to dark mode', icon: dark ? <Sun /> : <Moon />, run: () => setTheme(dark ? 'light' : 'dark') },
    { id: 'view', label: view === 'grid' ? 'Show as table' : 'Show as grid', icon: view === 'grid' ? <Rows3 /> : <LayoutGrid />, run: () => setView(view === 'grid' ? 'table' : 'grid') },
    ...(saved.size >= 2 ? [{ id: 'compare', label: 'Compare shortlist', hint: `${Math.min(saved.size, MAX_COMPARE)} items`, icon: <Columns3 />, run: () => openCompare() }] : []),
    { id: 'share', label: saved.size ? 'Copy shortlist share link' : 'Copy link to this view', icon: <Link2 />, run: () => copy(saved.size ? shortlistLink(shortlist.map((i) => i.id)) : viewLink(), 'Link copied') },
    ...(chips.length || query || pin ? [{ id: 'reset', label: 'Clear search and filters', icon: <Filter />, run: reset }] : []),
  ]

  return (
    <div className="relative isolate min-h-dvh overflow-x-clip">
      <a href="#results" className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to results
      </a>
      <Shelf />
      <header className="mx-auto max-w-[96rem] px-4 pt-44 sm:px-6 sm:pt-64">
        <h1 className="text-4xl leading-none font-semibold tracking-[-0.035em] sm:text-6xl">Design Shelf</h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-base">
          {items.length} UI libraries, agent skills, tools and references from {allReels.length} saved reels{scoutCount ? `${userLinkCount ? ',' : ' and'} Scout research` : ''}{userLinkCount ? ` and ${userLinkCount === 1 ? 'a user link' : 'user links'}` : ''}, with the catch for each one. Checked {checkedOn}
        </p>
        {agentTip && <AgentSkillPill onOpen={() => setAgentOpen(true)} onDismiss={() => setAgentTip(false)} />}
        <StacksRow active={stack?.id ?? null} onPick={pickStack} />
      </header>

      <div className="sticky top-0 z-30 mx-auto max-w-[96rem] px-2 pt-2 sm:px-4 sm:pt-3 mt-4">
        <div role="search" className="glass-bar flex flex-wrap items-center gap-2 rounded-[1.75rem] p-2">
          <label className="flex h-10 min-w-0 flex-[1_1_14rem] items-center gap-2.5 rounded-full border border-border bg-card/70 px-4 focus-within:ring-2 focus-within:ring-ring">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              ref={search}
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && (query ? setQuery('') : e.currentTarget.blur())}
              placeholder="Search"
              aria-label="Search the shelf"
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
            />
            {query ? (
              <button type="button" aria-label="Clear search" onClick={() => (setQuery(''), search.current?.focus())} className="-mr-2 grid size-7 cursor-pointer place-items-center rounded-full hover:bg-muted">
                <X className="size-3.5" />
              </button>
            ) : (
              <button type="button" onClick={() => setPalette(true)} aria-label="Open command menu" className="-mr-1.5 hidden h-6 cursor-pointer items-center rounded-md border border-border px-1.5 font-mono text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground sm:flex">
                {/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K'}
              </button>
            )}
          </label>
          {!desktop && (
            <GlassButton pull={false} aria-label={`Filters${chips.length ? `, ${chips.length} active` : ''}`} aria-haspopup="dialog" onClick={() => setDrawer(true)} className="h-10 min-w-10 !px-3">
              <span className="flex items-center gap-1.5">
                <SlidersHorizontal />
                {chips.length > 0 && <span className="font-mono text-xs tabular-nums">{chips.length}</span>}
              </span>
            </GlassButton>
          )}
          <AgentSkillButton onOpen={() => setAgentOpen(true)} className="md:hidden" />
          <GlassSelect
            label={<span className="sr-only">Sort by</span>}
            options={SORTS}
            value={sort}
            onValueChange={(v) => v && setSort(v as SortKey)}
            className="!w-38 !gap-0 [&_button]:!h-10 [&_button]:!text-sm"
          />
          <GlassTabs
            aria-label="View"
            size="md"
            value={view}
            onValueChange={setView}
            options={[
              { value: 'grid', label: <span className="max-md:sr-only">Grid</span>, icon: <LayoutGrid /> },
              { value: 'table', label: <span className="max-md:sr-only">Table</span>, icon: <Rows3 /> },
            ]}
          />
          <div className="ml-auto flex gap-2">
            <AgentSkillButton onOpen={() => setAgentOpen(true)} className="max-md:hidden" />
            {themeButton}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[96rem] gap-6 px-4 pt-4 pb-32 sm:px-6">
        {desktop && (
          <aside aria-label="Filters" className="sticky top-20 max-h-[calc(100dvh-6rem)] w-60 shrink-0 self-start overflow-y-auto pr-3 pb-8 pl-1">
            {panel}
          </aside>
        )}
        <main id="results" tabIndex={-1} className="min-w-0 flex-1 scroll-mt-24 outline-none">
          {pinned && pin && (
            <PinnedPanel
              kind={pin.kind}
              set={pinned}
              saved={saved}
              onOpen={(id, el) => ((opener.current = el), setOpenId(id))}
              onSaveAll={() => saveAll(pinned.items.map((i) => i.id))}
              onShare={() => copy(pin.kind === 'stack' ? stackLink(pin.id) : shortlistLink(pin.slugs), 'Link copied')}
              onClose={() => setPin(null)}
            />
          )}
          <div className="flex min-h-10 flex-wrap items-center gap-2 pb-3">
            <h2 className="mr-1 text-sm font-semibold tabular-nums" role="status">
              {list.length === items.length ? `All ${items.length}` : `${list.length} of ${items.length}`}
            </h2>
            {chips.map(([key, value, label]) => (
              <button key={key + value} type="button" onClick={() => remove(key, value)} aria-label={`Remove filter ${label}`} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card pr-2 pl-3 text-xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                {label}
                <X className="size-3 text-muted-foreground" />
              </button>
            ))}
            {pinned && (
              <button type="button" onClick={() => setPin(null)} aria-label={`Show everything, not just ${pinned.title}`} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card pr-2 pl-3 text-xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                {pinned.title}
                <X className="size-3 text-muted-foreground" />
              </button>
            )}
            {(chips.length > 0 || query || pinned) && (
              <button type="button" onClick={reset} className="h-8 cursor-pointer rounded-full px-2 text-xs font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                Clear all
              </button>
            )}
          </div>
          {list.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-input px-6 py-16 text-center">
              <p className="font-semibold">{filters.saved && !saved.size ? 'Nothing bookmarked yet' : 'Nothing matches'}</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                {filters.saved && !saved.size ? 'Use the bookmark on any card to start a shortlist' : 'Try a shorter search or remove a filter'}
              </p>
              <GlassButton pull={false} onClick={reset}>
                Show everything
              </GlassButton>
            </div>
          ) : view === 'grid' ? (
            <Grid list={list} saved={saved} onToggle={toggle} onOpen={(id, el) => ((opener.current = el), setOpenId(id))} />
          ) : (
            <TableView list={list} saved={saved} onToggle={toggle} onOpen={(id, el) => ((opener.current = el), setOpenId(id))} sort={sort} onSort={setSort} />
          )}
        </main>
      </div>

      {saved.size > 0 && (
        <section aria-label="Shortlist" className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex justify-center px-2">
          <div className="glass-bar flex max-w-full items-center gap-2 rounded-full p-1.5 pl-2">
            <button type="button" aria-pressed={filters.saved} onClick={() => setFilters((f) => ({ ...(f.saved ? f : NO_FILTERS), saved: !f.saved }))} className="flex h-10 cursor-pointer items-center gap-2.5 rounded-full pr-3 pl-1 text-sm font-semibold whitespace-nowrap outline-none hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring">
              <span className="hidden -space-x-3 min-[420px]:flex">
                {shortlist.slice(0, 3).map((i) => (
                  <img key={i.id} src={`./${i.image}`} alt="" className="size-9 rounded-full border-2 border-card object-cover" />
                ))}
              </span>
              <span className="pl-1.5 tabular-nums">{filters.saved ? 'Show all' : `${saved.size} saved`}</span>
            </button>
            {saved.size >= 2 && (
              <GlassButton pull={false} icon={<Columns3 />} iconPosition="start" aria-label="Compare shortlist" className="max-sm:size-10 max-sm:!px-0" onClick={() => openCompare()}>
                <span className="max-sm:sr-only">Compare</span>
              </GlassButton>
            )}
            <GlassButton pull={false} icon={<Link2 />} iconPosition="start" aria-label="Copy share link" className="size-10 !px-0" onClick={() => copy(shortlistLink(shortlist.map((i) => i.id)), 'Share link copied')} />
            <GlassButton material="tinted" pull={false} icon={<Copy />} iconPosition="start" aria-label="Copy as Markdown" className="bg-primary text-primary-foreground max-sm:size-10 max-sm:!px-0" onClick={() => copy(toMarkdown(shortlist), 'Shortlist copied as Markdown')}>
              <span className="max-sm:sr-only">Copy Markdown</span>
            </GlassButton>
            <button type="button" aria-label="Clear shortlist" onClick={clearSaved} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              <X className="size-4" />
            </button>
          </div>
        </section>
      )}

      <Sheet open={drawer && !desktop} onOpenChange={setDrawer}>
        <SheetContent side="left" className="glass-panel gap-0 overflow-hidden bg-transparent data-[side=left]:w-[min(20rem,88vw)]">
          <SheetTitle className="p-4 pr-14 text-lg font-semibold">Filters</SheetTitle>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{panel}</div>
          <div className="flex gap-2 border-t border-border p-3">
            <Button variant="outline" className="h-10 flex-1 rounded-full" onClick={reset}>
              Clear
            </Button>
            <Button className="h-10 flex-1 rounded-full" onClick={() => setDrawer(false)}>
              Show {list.length}
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <Detail
        item={open}
        list={list}
        saved={saved}
        onToggle={toggle}
        onMove={setOpenId}
        onClose={() => setOpenId(null)}
        onCopy={copy}
        returnFocus={opener}
      />
      <Compare
        list={comparing}
        onClose={() => setCompareIds([])}
        onRemove={(id) => setCompareIds((c) => c.filter((x) => x !== id))}
        onOpen={setOpenId}
        onCopy={copy}
        shareLink={`${pageUrl()}#compare=${compareIds.join(',')}`}
      />
      <CommandPalette
        open={palette}
        onOpenChange={setPalette}
        actions={paletteActions}
        onItem={setOpenId}
        onStack={pickStack}
      />
      <AgentSkillDialog open={agentOpen} onOpenChange={setAgentOpen} onCopy={copy} />
      <GlassToaster gather={false} side="top" align="end" />
    </div>
  )
}
