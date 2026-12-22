import { Copy, Link2, X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { LICENSE_LABEL, MATURITY_LABEL, TIER_LABEL, TYPE_LABEL, type Item } from '@/lib/catalog'

export const MAX_COMPARE = 4

/** Two to four items side by side, one column each, with the facts that decide between them in the same rows. */
export function Compare({ list, onClose, onRemove, onOpen, onCopy, shareLink }: {
  list: Item[]
  onClose: () => void
  onRemove: (id: string) => void
  onOpen: (id: string) => void
  onCopy: (text: string, done: string) => void
  shareLink: string
}) {
  const open = list.length > 0
  // While the sheet slides away, it keeps showing what it showed.
  const last = useRef(list)
  if (open) last.current = list
  else list = last.current
  const rows: [string, (i: Item) => ReactNode][] = [
    ['Type', (i) => TYPE_LABEL[i.type]],
    ['Pricing', (i) => (<><span className="font-medium">{TIER_LABEL[i.tier]}</span><span className="block text-muted-foreground">{i.pricing}</span></>)],
    ['License', (i) => (<><span className="font-medium">{i.license && i.license !== 'None' ? i.license : 'Not specified'}</span><span className="block text-muted-foreground">{LICENSE_LABEL[i.licenseGroup]}</span></>)],
    ['Stars', (i) => <span className="font-mono tabular-nums">{i.stars != null ? i.stars.toLocaleString('en-US') : '–'}</span>],
    ['Framework', (i) => i.framework],
    ['Maturity', (i) => MATURITY_LABEL[i.maturity] ?? i.maturity],
    ['Use it when', (i) => i.use_when],
    ['Skip it when', (i) => i.avoid_when],
    ['Install', (i) => i.install ? (
      <div className="flex items-start gap-1">
        <code className="min-w-0 flex-1 font-mono text-[12px] break-all">{i.install}</code>
        <button type="button" aria-label={`Copy install command for ${i.name}`} onClick={() => onCopy(i.install!, 'Install command copied')} className="-mt-1 grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
          <Copy className="size-3.5" />
        </button>
      </div>
    ) : <span className="text-muted-foreground">No package, use the site</span>],
    ['Gotchas', (i) => i.caveats || <span className="text-muted-foreground">None noted</span>],
  ]
  const cols = `7rem repeat(${list.length}, minmax(12.5rem, 1fr))`

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="bottom" showCloseButton={false} className="glass-panel gap-0 overflow-hidden border-0 bg-transparent data-[side=bottom]:inset-x-2 data-[side=bottom]:bottom-2 data-[side=bottom]:mx-auto data-[side=bottom]:h-[min(46rem,calc(100dvh-1rem))] data-[side=bottom]:max-w-[80rem] data-[side=bottom]:rounded-3xl">
        <div className="flex items-center gap-3 border-b border-border p-4 sm:px-5">
          <div className="min-w-0 flex-1">
            <SheetTitle className="text-lg font-semibold tracking-tight">Compare</SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              {list.length < 2 ? 'Add one more item from your shortlist to compare' : `${list.length} items side by side`}
            </SheetDescription>
          </div>
          <Button variant="outline" className="h-10 rounded-full" onClick={() => onCopy(shareLink, 'Link to this comparison copied')}>
            <Link2 /> <span className="max-sm:sr-only">Copy link</span>
          </Button>
          <SheetClose className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full glass-chip outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Close compare">
            <X className="size-4" />
          </SheetClose>
        </div>
        <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
          <div role="table" aria-label="Comparison" className="grid w-full text-sm" style={{ gridTemplateColumns: cols }}>
            <div role="row" className="contents">
              <div role="columnheader" className="sticky top-0 left-0 z-20 border-b border-border bg-card/95 p-3 backdrop-blur" />
              {list.map((i) => (
                <div key={i.id} role="columnheader" className="sticky top-0 z-10 border-b border-l border-border bg-card/95 p-3 backdrop-blur">
                  <div className="flex items-start gap-2">
                    <button type="button" onClick={() => onOpen(i.id)} className="flex min-w-0 flex-1 cursor-pointer flex-col gap-2 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <img src={`./${i.image}`} alt="" width={320} height={168} className="aspect-[40/21] w-full rounded-xl object-cover" />
                      <span className="font-semibold leading-snug hover:underline">{i.name}</span>
                    </button>
                    <button type="button" aria-label={`Remove ${i.name} from compare`} onClick={() => onRemove(i.id)} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
                      <X className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {rows.map(([label, cell]) => (
              <div key={label} role="row" className="contents">
                <div role="rowheader" className="sticky left-0 z-10 border-b border-border bg-card/95 p-3 font-medium text-muted-foreground backdrop-blur">{label}</div>
                {list.map((i) => (
                  <div key={i.id} role="cell" className="border-b border-l border-border p-3 leading-relaxed">{cell(i)}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
