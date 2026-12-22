import { Bookmark, Check, ChevronLeft, ChevronRight, Code, Copy, ExternalLink, FileText, Link2, PlayCircle, Telescope, TriangleAlert, X } from 'lucide-react'
import type { RefObject } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { bySlug, LICENSE_LABEL, MATURITY_LABEL, reelId, TIER_LABEL, TYPE_LABEL, type Item } from '@/lib/catalog'
import { itemLink } from '@/lib/url'
import { useMedia } from '@/lib/hooks'

type Props = {
  item: Item | null
  list: Item[]
  saved: Set<string>
  onToggle: (id: string) => void
  onMove: (id: string) => void
  onClose: () => void
  onCopy: (text: string, done: string) => void
  returnFocus: RefObject<HTMLElement | null>
}

const round = 'grid size-9 cursor-pointer place-items-center rounded-full glass-chip outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-92 disabled:cursor-default disabled:opacity-40 transition-transform'

export function Detail({ item, list, saved, onToggle, onMove, onClose, onCopy, returnFocus }: Props) {
  const wide = useMedia('(min-width: 640px)')
  const at = item ? list.findIndex((i) => i.id === item.id) : -1
  const go = (step: number) => at >= 0 && list[at + step] && onMove(list[at + step].id)
  const url = item ? item.site_url || item.repo_url! : ''
  const link = 'flex min-h-10 items-center gap-2.5 rounded-lg px-2 -mx-2 text-sm outline-none hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring'

  return (
    <Sheet open={!!item} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side={wide ? 'right' : 'bottom'}
        showCloseButton={false}
        finalFocus={returnFocus}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1)
          if (e.key === 'ArrowRight') go(1)
          if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && item) onToggle(item.id)
        }}
        className="glass-panel gap-0 overflow-hidden border-0 bg-transparent data-[side=bottom]:max-h-[92dvh] data-[side=bottom]:rounded-t-3xl data-[side=right]:top-2 data-[side=right]:right-2 data-[side=right]:bottom-2 data-[side=right]:h-auto data-[side=right]:w-[min(34rem,calc(100%-1rem))] data-[side=right]:rounded-3xl data-[side=right]:sm:max-w-none"
      >
        {item && (
          <>
            <div className="absolute inset-x-3 top-3 z-10 flex justify-between">
              <div className="flex gap-2">
                <button type="button" className={round} disabled={at <= 0} onClick={() => go(-1)} aria-label="Previous item">
                  <ChevronLeft className="size-4" />
                </button>
                <button type="button" className={round} disabled={at < 0 || at >= list.length - 1} onClick={() => go(1)} aria-label="Next item">
                  <ChevronRight className="size-4" />
                </button>
              </div>
              <SheetClose className={round} aria-label="Close">
                <X className="size-4" />
              </SheetClose>
            </div>
            <div key={item.id} className="min-h-0 overflow-y-auto overscroll-contain">
              <img src={`./${item.image}`} alt={`Preview of ${item.name}`} width={640} height={336} className="aspect-[40/21] w-full object-cover" />
              <div className="flex flex-col gap-5 p-5 sm:p-6">
                <div>
                  <SheetTitle className="text-2xl leading-tight font-semibold tracking-tight text-balance">{item.name}</SheetTitle>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {TYPE_LABEL[item.type]}
                    {item.preferred_stack && ' · In your preferred stack'}
                  </p>
                </div>
                <SheetDescription className="text-[15px] leading-relaxed text-foreground">{item.description}</SheetDescription>
                {item.caveats && (
                  <section aria-labelledby="gotchas" className="rounded-2xl border border-caveat-line bg-caveat p-4 text-caveat-foreground">
                    <h3 id="gotchas" className="flex items-center gap-2 text-sm font-semibold">
                      <TriangleAlert className="size-4" /> Gotchas
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{item.caveats}</p>
                  </section>
                )}
                <section aria-label="When to use it" className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-foreground/4 p-4">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold"><Check className="size-4 text-brand" /> Use it when</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.use_when}</p>
                  </div>
                  <div className="rounded-2xl bg-foreground/4 p-4">
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold"><X className="size-4 text-muted-foreground" /> Skip it when</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.avoid_when}</p>
                  </div>
                </section>
                {item.install && (
                  <div>
                    <h3 className="text-sm font-semibold">Install</h3>
                    <div className="mt-1.5 flex items-center gap-1 rounded-xl border border-border bg-card/70 py-1 pr-1 pl-3">
                      <code className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-[13px] whitespace-nowrap [scrollbar-width:none]">{item.install}</code>
                      <button type="button" aria-label="Copy install command" onClick={() => onCopy(item.install!, 'Install command copied')} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
                        <Copy className="size-4" />
                      </button>
                    </div>
                  </div>
                )}
                <dl className="grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-2.5 text-sm [&_dt]:text-muted-foreground">
                  <dt>Pricing</dt>
                  <dd>
                    <span className="font-medium">{TIER_LABEL[item.tier]}</span>
                    <span className="block text-muted-foreground">{item.pricing}</span>
                  </dd>
                  <dt>License</dt>
                  <dd>
                    <span className="font-medium">{item.license && item.license !== 'None' ? item.license : 'Not specified'}</span>
                    <span className="block text-muted-foreground">{LICENSE_LABEL[item.licenseGroup]}</span>
                  </dd>
                  <dt>Framework</dt>
                  <dd>{item.framework}</dd>
                  <dt>Maturity</dt>
                  <dd>{MATURITY_LABEL[item.maturity] ?? item.maturity}</dd>
                  {item.stars != null && (
                    <>
                      <dt>Stars</dt>
                      <dd className="font-mono tabular-nums">{item.stars.toLocaleString('en-US')}</dd>
                    </>
                  )}
                </dl>
                {item.alternatives.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold">Alternatives on the shelf</h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {item.alternatives.map((slug) => {
                        const alt = bySlug.get(slug)
                        return alt ? (
                          <li key={slug}>
                            <button type="button" onClick={() => onMove(slug)} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-foreground/5 pr-3 pl-1 text-[13px] outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring">
                              <img src={`./${alt.image}`} alt="" className="size-6 rounded-full object-cover" />
                              {alt.name.replace(/\s*\(.*\)$/, '')}
                            </button>
                          </li>
                        ) : null
                      })}
                    </ul>
                  </div>
                )}
                <ul className="border-t border-border pt-2">
                  {item.site_url && (
                    <li>
                      <a className={link} href={item.site_url} target="_blank" rel="noreferrer">
                        <ExternalLink className="size-4 shrink-0 text-muted-foreground" />
                        <span className="shrink-0">Website</span>
                        <span className="ml-auto truncate text-xs text-muted-foreground">{item.site_url.replace(/^https?:\/\/(www\.)?/, '')}</span>
                      </a>
                    </li>
                  )}
                  {item.repo_url && (
                    <li>
                      <a className={link} href={item.repo_url} target="_blank" rel="noreferrer">
                        <Code className="size-4 shrink-0 text-muted-foreground" />
                        <span className="shrink-0">Repository</span>
                        <span className="ml-auto truncate text-xs text-muted-foreground">{item.repo_url.replace(/^https?:\/\/(github\.com\/)?/, '')}</span>
                      </a>
                    </li>
                  )}
                  {item.source_reel_urls.map((u) => (
                    <li key={u}>
                      <a className={link} href={u} target="_blank" rel="noreferrer">
                        <PlayCircle className="size-4 shrink-0 text-muted-foreground" />
                        <span className="shrink-0">Source reel</span>
                        <span className="ml-auto truncate font-mono text-xs text-muted-foreground">{reelId(u)}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a className={link} href={`./items/${item.id}.md`} target="_blank" rel="noreferrer">
                      <FileText className="size-4 shrink-0 text-muted-foreground" />
                      <span className="shrink-0">Markdown for agents</span>
                      <span className="ml-auto truncate font-mono text-xs text-muted-foreground">items/{item.id}.md</span>
                    </a>
                  </li>
                  {!item.source_reel_urls.length && (
                    <li className="-mx-2 flex min-h-10 items-center gap-2.5 px-2 text-sm">
                      <Telescope className="size-4 shrink-0 text-muted-foreground" />
                      <span className="shrink-0">Source</span>
                      <span className="ml-auto truncate text-xs text-muted-foreground">Scout research</span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-border p-4">
              <Button variant="outline" size="icon" className="size-10 rounded-full" aria-label="Copy website URL" title="Copy website URL" onClick={() => onCopy(url, 'URL copied')}>
                <Copy />
              </Button>
              <Button variant="outline" className="h-10 flex-1 rounded-full" onClick={() => onCopy(itemLink(item.id), 'Link to this item copied')}>
                <Link2 /> Copy link
              </Button>
              <Button className="h-10 flex-1 rounded-full bg-brand text-brand-foreground hover:bg-brand/90" aria-pressed={saved.has(item.id)} onClick={() => onToggle(item.id)}>
                <Bookmark fill={saved.has(item.id) ? 'currentColor' : 'none'} />
                {saved.has(item.id) ? 'Bookmarked' : 'Bookmark'}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
