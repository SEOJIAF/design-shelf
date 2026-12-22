import { Bookmark } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BookmarkButton({ name, on, onToggle, className }: { name: string; on: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`Bookmark ${name}`}
      title={on ? 'Remove bookmark' : 'Bookmark'}
      onClick={onToggle}
      className={cn(
        'grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-92',
        on ? 'bg-brand text-brand-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        className,
      )}
    >
      <Bookmark className="size-4" fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}
