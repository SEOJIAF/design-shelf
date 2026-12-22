import { ArrowUpRight, Bookmark, Download, Check, ChevronLeft, ChevronRight, Code, Copy, FileText, Link2, PlayCircle, Telescope, TriangleAlert, X } from 'lucide-react'
import { useRef, type ReactNode, type RefObject } from 'react'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { bySlug, LICENSE_SHORT, MATURITY_LABEL, reelId, stars, TIER_LABEL, TYPE_LABEL, type Item } from '@/lib/catalog'
import { useMedia } from '@/lib/hooks'
import { itemLink } from '@/lib/url'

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
const quiet = 'grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-border bg-card/70 text-foreground/75 outline-none transition-[background-color,scale] hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-94 motion-reduce:active:scale-100 [&_svg]:size-[18px]'
const host = (u: string) => {
  if (/^\.?\//.test(u)) return u.replace(/^\.\//, '')
  try {
    const h = new URL(u)
    return h.hostname.replace(/^www\./, '') + (h.hostname === 'github.com' ? h.pathname.replace(/\/$/, '') : '')
  } catch {
    return u
  }
}

/** One cell of the strip under the title: a big value over its small label, as an App Store page lists rating, age and size. */
function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-4 text-center">
      <span className="max-w-[9rem] truncate text-[15px] font-semibold tracking-tight">{value}</span>
      <span className="text-[11px] text-muted-foreground">{label}</span>
    </div>
  )
}

export function Detail({ item, list, saved, onToggle, onMove, onClose, onCopy, returnFocus }: Props) {
  const wide = useMedia('(min-width: 640px)')
  const at = item ? list.findIndex((i) => i.id === item.id) : -1
  const go = (step: number) => at >= 0 && list[at + step] && onMove(list[at + step].id)
  const url = item ? item.site_url || item.repo_url! : ''
  const toRepo = item ? !item.site_url : false
  // A local download (a user-uploaded skill ZIP) is saved, not visited.
  const isFile = !!item?.site_url && /\.zip$/i.test(item.site_url) && !/^https?:/i.test(item.site_url)
  const fileName = isFile ? url.split('/').pop()! : ''
  const absUrl = (u: string) => (typeof location !== 'undefined' ? new URL(u, location.href).href : u)
  const fileProps = isFile ? { download: fileName } : { target: '_blank', rel: 'noreferrer' }
  const link = 'flex min-h-11 items-center gap-3 rounded-xl px-3 -mx-3 text-sm outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring'
  const isSaved = item ? saved.has(item.id) : false
  const body = useRef<HTMLDivElement>(null)

  return (
    <Sheet open={!!item} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side={wide ? 'right' : 'bottom'}
        showCloseButton={false}
        finalFocus={returnFocus}
        initialFocus={body}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1)
          if (e.key === 'ArrowRight') go(1)
          if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && item) onToggle(item.id)
        }}
        className="glass-panel gap-0 overflow-hidden border-0 bg-transparent data-[side=bottom]:max-h-[92dvh] data-[side=bottom]:rounded-t-[2rem] data-[side=right]:top-2 data-[side=right]:right-2 data-[side=right]:bottom-2 data-[side=right]:h-auto data-[side=right]:w-[min(36rem,calc(100%-1rem))] data-[side=right]:rounded-[2rem] data-[side=right]:sm:max-w-none"
      >
        {item && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-2 px-4 pt-4 pb-1">
              <div className="flex gap-2">
                <button type="button" className={round} disabled={at <= 0} onClick={() => go(-1)} aria-label="Previous item">
                  <ChevronLeft className="size-4" />
                </button>
                <button type="button" className={round} disabled={at < 0 || at >= list.length - 1} onClick={() => go(1)} aria-label="Next item">
                  <ChevronRight className="size-4" />
                </button>
              </div>
              {at >= 0 && <span className="font-mono text-xs text-muted-foreground tabular-nums">{at + 1} / {list.length}</span>}
              <SheetClose className={round} aria-label="Close">
                <X className="size-4" />
              </SheetClose>
            </div>

            <div key={item.id} ref={body} tabIndex={-1} className="min-h-0 flex-1 outline-none overflow-y-auto overscroll-contain motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
              {/* The preview is a window onto their site, and opens it. */}
              <div className="px-4 pt-2">
                <a
                  href={url}
                  {...fileProps}
                  aria-label={isFile ? `Download ${fileName}` : `Open ${host(url)} in a new tab`}
                  className="group/site block overflow-hidden rounded-[1.4rem] border border-border bg-card shadow-[0_18px_40px_-18px_rgb(0_0_0/0.35)] outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex h-9 items-center gap-2 border-b border-border bg-muted/60 px-3">
                    <span aria-hidden className="flex gap-1.5">
                      <i className="size-2.5 rounded-full bg-[#ff5f57]" />
                      <i className="size-2.5 rounded-full bg-[#febc2e]" />
                      <i className="size-2.5 rounded-full bg-[#28c840]" />
                    </span>
                    <span className="mx-auto flex h-6 max-w-[70%] min-w-0 items-center rounded-md bg-background/80 px-2.5 font-mono text-[11px] text-muted-foreground">
                      <span className="truncate">{host(url)}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 text-muted-foreground transition-transform group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5 motion-reduce:transition-none" />
                  </div>
                  <div className="relative overflow-hidden">
                    <img src={`./${item.image}`} alt={`Preview of ${item.name}`} width={640} height={336} className="aspect-[40/21] w-full object-cover transition-transform duration-500 ease-out group-hover/site:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/site:scale-100" />
                    <span aria-hidden className="glass-chip absolute right-3 bottom-3 flex h-8 items-center gap-1 rounded-full pr-2.5 pl-3 text-[13px] font-medium shadow-sm transition-[opacity,translate] duration-300 motion-reduce:transition-none sm:translate-y-1 sm:opacity-0 sm:group-hover/site:translate-y-0 sm:group-hover/site:opacity-100 sm:group-focus-visible/site:translate-y-0 sm:group-focus-visible/site:opacity-100">
                      {isFile ? 'Download ZIP' : toRepo ? 'Open repo' : 'Open site'} {isFile ? <Download className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
                    </span>
                  </div>
                </a>
              </div>

              <div className="flex flex-col gap-6 px-5 pt-5 pb-6 sm:px-6">
                <div>
                  <p className="text-[13px] font-medium text-brand">
                    {TYPE_LABEL[item.type]}
                    {item.preferred_stack && <span className="text-muted-foreground"> · In your preferred stack</span>}
                  </p>
                  <SheetTitle className="mt-1 text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.025em] text-balance">{item.name}</SheetTitle>
                  <SheetDescription className="mt-2.5 text-[15px] leading-relaxed text-foreground/85 text-pretty">{item.description}</SheetDescription>
                </div>

                <div role="group" aria-label="At a glance" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-6 sm:px-6">
                  <div className="flex w-max min-w-full divide-x divide-border border-y border-border py-3">
                    <Stat value={TIER_LABEL[item.tier]} label="Pricing" />
                    <Stat value={LICENSE_SHORT[item.licenseGroup]} label="License" />
                    {item.stars != null && <Stat value={<span className="font-mono tabular-nums">{stars(item.stars)}</span>} label="Stars" />}
                    <Stat value={MATURITY_LABEL[item.maturity] ?? item.maturity} label="Maturity" />
                    <Stat value={item.framework.split(/[,(/]/)[0].trim()} label="Framework" />
                  </div>
                </div>

                <section aria-label="When to use it" className="overflow-hidden rounded-2xl border border-border">
                  <div className="flex gap-3 p-4">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand/12 text-brand"><Check className="size-3.5" strokeWidth={3} /></span>
                    <div>
                      <h3 className="text-sm font-semibold">Use it when</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.use_when}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 border-t border-border p-4">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground/8 text-muted-foreground"><X className="size-3.5" strokeWidth={3} /></span>
                    <div>
                      <h3 className="text-sm font-semibold">Skip it when</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.avoid_when}</p>
                    </div>
                  </div>
                  {item.caveats && (
                    <div className="flex gap-3 border-t border-caveat-line bg-caveat p-4 text-caveat-foreground">
                      <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                      <div>
                        <h3 className="text-sm font-semibold">Gotchas</h3>
                        <p className="mt-0.5 text-sm leading-relaxed">{item.caveats}</p>
                      </div>
                    </div>
                  )}
                </section>

                {item.install && (
                  <div>
                    <h3 className="text-sm font-semibold">Install</h3>
                    <div className="mt-2 flex items-center gap-2 rounded-xl bg-foreground/[0.06] py-1 pr-1 pl-3 dark:bg-foreground/[0.09]">
                      <span aria-hidden className="font-mono text-[13px] text-muted-foreground select-none">$</span>
                      <code className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-[13px] whitespace-nowrap [scrollbar-width:none]">{item.install}</code>
                      <button type="button" aria-label="Copy install command" onClick={() => onCopy(item.install!, 'Install command copied')} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground outline-none hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
                        <Copy className="size-4" />
                      </button>
                    </div>
                  </div>
                )}

                {item.alternatives.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold">Alternatives on the shelf</h3>
                    <ul className="-mx-5 mt-2 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6">
                      {item.alternatives.map((slug) => {
                        const alt = bySlug.get(slug)
                        return alt ? (
                          <li key={slug} className="shrink-0">
                            <button type="button" onClick={() => onMove(slug)} className="group/alt flex w-36 cursor-pointer flex-col gap-1.5 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                              <span className="block overflow-hidden rounded-xl border border-border">
                                <img src={`./${alt.image}`} alt="" width={144} height={76} className="aspect-[40/21] w-full object-cover transition-transform duration-300 group-hover/alt:scale-[1.05] motion-reduce:transition-none" />
                              </span>
                              <span className="truncate px-0.5 text-[13px] font-medium">{alt.name.replace(/\s*\(.*\)$/, '')}</span>
                            </button>
                          </li>
                        ) : null
                      })}
                    </ul>
                  </div>
                )}

                <dl className="grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-2 text-sm [&_dt]:text-muted-foreground">
                  <dt>Pricing</dt>
                  <dd>{item.pricing}</dd>
                  <dt>License</dt>
                  <dd>{item.license && item.license !== 'None' ? item.license : 'Not specified'}</dd>
                  <dt>Framework</dt>
                  <dd>{item.framework}</dd>
                  {item.stars != null && (
                    <>
                      <dt>Stars</dt>
                      <dd className="font-mono tabular-nums">{item.stars.toLocaleString('en-US')}</dd>
                    </>
                  )}
                </dl>

                <ul className="-my-1">
                  {item.site_url && item.repo_url && (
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
                  {!item.source_reel_urls.length && (
                    <li className="-mx-3 flex min-h-11 items-center gap-3 px-3 text-sm">
                      <Telescope className="size-4 shrink-0 text-muted-foreground" />
                      <span className="shrink-0">Source</span>
                      <span className="ml-auto truncate text-xs text-muted-foreground">{isFile ? 'User-uploaded ZIP' : item.source === 'User link' ? 'User link · verified by Scout' : 'Scout research'}</span>
                    </li>
                  )}
                  <li>
                    <a className={link} href={`./items/${item.id}.md`} target="_blank" rel="noreferrer">
                      <FileText className="size-4 shrink-0 text-muted-foreground" />
                      <span className="shrink-0">Markdown for agents</span>
                      <span className="ml-auto truncate font-mono text-xs text-muted-foreground">items/{item.id}.md</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* One thing to do here, and it is to go and see it. The rest stays quiet beside it. */}
            <div className="flex shrink-0 items-center gap-2 border-t border-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4">
              <a
                href={url}
                {...fileProps}
                className="group/cta flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[15px] font-semibold text-brand-foreground shadow-[0_8px_24px_-10px_var(--brand)] outline-none transition-[filter,scale] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:active:scale-100"
              >
                <span className="truncate">{isFile ? 'Download skill ZIP' : toRepo ? 'Open on GitHub' : <>Visit<span className="max-sm:hidden"> {host(url)}</span><span className="sm:hidden"> site</span></>}</span>
                {isFile ? (
                  <Download className="size-[18px] shrink-0 transition-transform group-hover/cta:translate-y-0.5 motion-reduce:transition-none" />
                ) : (
                  <ArrowUpRight className="size-[18px] shrink-0 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transition-none" />
                )}
              </a>
              <button type="button" className={`${quiet} ${isSaved ? 'border-transparent !bg-brand/12 !text-brand' : ''}`} aria-pressed={isSaved} aria-label={isSaved ? 'Bookmarked' : 'Bookmark'} title={isSaved ? 'Remove from shortlist (B)' : 'Add to shortlist (B)'} onClick={() => onToggle(item.id)}>
                <Bookmark fill={isSaved ? 'currentColor' : 'none'} />
              </button>
              <button type="button" className={quiet} aria-label="Copy link" title="Copy a link to this item on Design Shelf" onClick={() => onCopy(itemLink(item.id), 'Link to this item copied')}>
                <Link2 />
              </button>
              <button type="button" className={`${quiet} max-[360px]:hidden`} aria-label={isFile ? 'Copy download URL' : 'Copy website URL'} title={isFile ? 'Copy download URL' : 'Copy website URL'} onClick={() => onCopy(isFile ? absUrl(url) : url, 'URL copied')}>
                <Copy />
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
