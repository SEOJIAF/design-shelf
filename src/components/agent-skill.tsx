import { Bot, Copy, ExternalLink, X } from 'lucide-react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { items } from '@/lib/catalog'

export const SITE = 'https://design.oryks.org'
const SKILL_URL = `${SITE}/SKILL.md`
const INSTALL = `mkdir -p ~/.claude/skills/design-shelf && curl -fsSL ${SKILL_URL} -o ~/.claude/skills/design-shelf/SKILL.md`
const PROMPT = `Use ${SITE}/catalog.json (how-to: ${SITE}/llms.txt) to pick the best library, component or skill for this job. Respect each entry's pricing, license and caveats, and give one pick and a runner-up with links.`
const LINKS = [
  ['llms.txt', `${SITE}/llms.txt`, 'How to choose, plus every entry in prose'],
  ['catalog.json', `${SITE}/catalog.json`, `All ${items.length} entries as structured data`],
  ['recommend.json', `${SITE}/recommend.json`, 'Six ready stacks, one per common task'],
  ['SKILL.md', SKILL_URL, 'The skill file itself'],
  ['agent.json', `${SITE}/.well-known/agent.json`, 'Every endpoint, in .well-known'],
] as const

type Copier = (text: string, done: string) => void

function Snippet({ label, hint, text, done, onCopy }: { label: string; hint: string; text: string; done: string; onCopy: Copier }) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[13px] font-semibold">{label}</h3>
        <span className="truncate text-xs opacity-60">{hint}</span>
      </div>
      <div className="flex items-stretch gap-1 rounded-2xl bg-current/[0.06] p-1 pl-3">
        <code className="min-w-0 flex-1 py-2 font-mono text-[12px] leading-[18px] break-all whitespace-pre-wrap select-all">{text}</code>
        <button
          type="button"
          onClick={() => onCopy(text, done)}
          aria-label={`Copy ${label.toLowerCase()}`}
          className="flex size-9 shrink-0 items-center justify-center self-start rounded-xl outline-none hover:bg-current/8 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4"
        >
          <Copy />
        </button>
      </div>
    </section>
  )
}

export function AgentSkillDialog({ open, onOpenChange, onCopy }: { open: boolean; onOpenChange: (open: boolean) => void; onCopy: Copier }) {
  return (
    <GlassDialog open={open} onOpenChange={(o) => onOpenChange(o)}>
      <GlassDialogContent className="w-[min(34rem,calc(100%-1.5rem))]!">
        <div className="flex items-start gap-3">
          <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-current/8 [&_svg]:size-5">
            <Bot />
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <GlassDialogTitle>Add the shelf to your agent</GlassDialogTitle>
            <GlassDialogDescription className="mt-0!">
              Your coding agent can read all {items.length} entries and pick the right library, component or skill for a job, with pricing, license and caveats taken into account.
            </GlassDialogDescription>
          </div>
        </div>

        <div className="-mx-1 flex min-h-0 flex-col gap-4 overflow-y-auto px-1 pb-1">
          <Snippet label="Install as a skill" hint="Claude Code, ~/.claude/skills" text={INSTALL} done="Install command copied" onCopy={onCopy} />
          <Snippet label="Or paste into any agent" hint="One-line prompt" text={PROMPT} done="Prompt copied" onCopy={onCopy} />

          <section className="flex flex-col gap-2">
            <h3 className="text-[13px] font-semibold">Direct links</h3>
            <ul className="flex flex-col">
              {LINKS.map(([name, url, hint]) => (
                <li key={name} className="flex items-center gap-1 border-t border-current/8 first:border-t-0">
                  <a href={url} target="_blank" rel="noreferrer" className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-1 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="font-mono text-[13px]">{name}</span>
                    <span className="truncate text-xs opacity-60">{hint}</span>
                    <ExternalLink aria-hidden className="ml-auto size-3.5 shrink-0 opacity-50" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(url, `${name} link copied`)}
                    aria-label={`Copy ${name} link`}
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl outline-none hover:bg-current/8 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4"
                  >
                    <Copy />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <GlassDialogFooter>
          <GlassDialogClose variant="solid">Done</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  )
}

/** The toolbar button: words on wide screens, the robot alone on a phone. */
export function AgentSkillButton({ onOpen, className = '' }: { onOpen: () => void; className?: string }) {
  return (
    <GlassButton pull={false} onClick={onOpen} aria-label="Add as agent skill" className={`h-10 gap-2 max-md:size-10 max-md:!px-0 ${className}`}>
      <Bot />
      <span className="max-md:hidden">For agents</span>
    </GlassButton>
  )
}

/** A quiet, dismissible pill under the intro. Never a popup on load. */
export function AgentSkillPill({ onOpen, onDismiss }: { onOpen: () => void; onDismiss: () => void }) {
  return (
    <div className="mt-4 inline-flex max-w-full items-center gap-1 rounded-full border border-border bg-card/60 py-1 pr-1 pl-3 text-[13px] backdrop-blur-sm">
      <Bot aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <button type="button" onClick={onOpen} className="min-w-0 truncate rounded-full px-1.5 py-1 text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
        <span className="max-sm:hidden">Use the shelf from Claude Code or any agent · </span><span className="font-medium">Add as skill</span><span className="sm:hidden"> for your agent</span>
      </button>
      <button type="button" onClick={onDismiss} aria-label="Hide this tip" className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring">
        <X className="size-3.5" />
      </button>
    </div>
  )
}
