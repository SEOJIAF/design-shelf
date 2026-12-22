// Builds every agent-facing file from src/data.json and src/stacks.json:
// catalog.json, recommend.json, llms.txt, SKILL.md, items/<slug>.md, .well-known/agent.json and .nojekyll.
// vite.config.ts emits them into dist/ on every build (and serves them in dev), so they never drift from the page.
import { readFileSync } from 'node:fs'
import { licenseOf, tierOf, TYPE_LABEL } from '../src/lib/classify.ts'

export const SITE = 'https://design.oryks.org'

type Raw = {
  slug: string
  name: string
  type: string
  repo_url: string | null
  site_url: string | null
  license: string | null
  pricing: string
  stars: number | null
  description: string
  caveats: string | null
  source_reel_urls: string[]
  preferred_stack: boolean
  image: string
  source?: string
  use_when: string
  avoid_when: string
  alternatives: string[]
  install: string | null
  framework: string
  maturity: string
  added: string
}
type Stack = { id: string; title: string; task: string; items: { slug: string; role: string; why: string }[] }

const reelId = (url: string) => url.replace(/\/+$/, '').split('/').pop()!

const LICENSE_NOTE: Record<string, string> = {
  permissive: 'MIT, Apache, ISC or BSD: fine for commercial use with the notice kept',
  'open-core': 'open core or partly restricted: check which parts are commercial',
  conditions: 'open with conditions (MPL, GPL/AGPL, CC BY, Commons Clause): read the terms first',
  proprietary: 'proprietary or reference only: do not copy code or assets',
  unclear: 'no clear license: ask before shipping anything from it',
}
const MATURITY: Record<string, string> = {
  established: 'widely used and stable; safe default',
  growing: 'actively developed with real adoption; check the changelog',
  early: 'new or small; pin versions and expect change',
  experimental: 'days old, no releases or license yet; study it, do not depend on it',
}

export function agentFiles(dataPath: string, stacksPath: string) {
  const raw = JSON.parse(readFileSync(dataPath, 'utf8')) as { generated_at: string; items: Raw[] }
  const stackData = JSON.parse(readFileSync(stacksPath, 'utf8')) as Stack[]
  const updated = raw.generated_at.slice(0, 10)
  const itemUrl = (slug: string) => `${SITE}/items/${slug}.md`

  const entries = raw.items.map((it) => {
    const tier = tierOf(it.pricing)
    const licenseGroup = licenseOf(it.license)
    const reels = it.source_reel_urls.map(reelId)
    const source = it.source ?? (reels.length ? 'Instagram reel' : 'Scout research')
    const tags = [it.type, tier, licenseGroup, it.maturity, ...(it.repo_url?.includes('github.com') ? ['github'] : []), ...(it.preferred_stack ? ['preferred-stack'] : []), source === 'Scout research' ? 'scout-research' : source === 'User link' ? 'user-link' : 'reel']
    return {
      slug: it.slug,
      name: it.name,
      url: (it.site_url ?? it.repo_url)?.replace(/^\.\//, `${SITE}/`) ?? null,
      repo: it.repo_url,
      type: it.type,
      typeLabel: TYPE_LABEL[it.type] ?? it.type,
      framework: it.framework,
      maturity: it.maturity,
      pricing: it.pricing,
      tier,
      license: it.license,
      licenseGroup,
      stars: it.stars,
      install: it.install,
      use_when: it.use_when,
      avoid_when: it.avoid_when,
      alternatives: it.alternatives,
      tags,
      description: it.description,
      caveats: it.caveats,
      preferredStack: it.preferred_stack,
      source,
      reels,
      reelUrls: it.source_reel_urls,
      added: it.added,
      image: `${SITE}/${it.image}`,
      page: `${SITE}/#item=${it.slug}`,
      markdown: itemUrl(it.slug),
    }
  })
  type Entry = (typeof entries)[number]
  const bySlug = new Map(entries.map((e) => [e.slug, e]))
  const slugs = new Set(bySlug.keys())
  if (slugs.size !== entries.length) throw new Error('design-shelf: duplicate slugs in data.json')
  for (const e of entries) for (const a of e.alternatives) if (!slugs.has(a)) throw new Error(`design-shelf: ${e.slug} lists unknown alternative ${a}`)
  for (const s of stackData) for (const i of s.items) if (!slugs.has(i.slug)) throw new Error(`design-shelf: stack ${s.id} lists unknown slug ${i.slug}`)

  const count = entries.length
  const types = [...new Set(entries.map((e) => e.type))].sort((a, b) => entries.filter((e) => e.type === b).length - entries.filter((e) => e.type === a).length)
  const files = {
    catalog: `${SITE}/catalog.json`,
    recommend: `${SITE}/recommend.json`,
    llms: `${SITE}/llms.txt`,
    skill: `${SITE}/SKILL.md`,
    item: `${SITE}/items/{slug}.md`,
    agent: `${SITE}/.well-known/agent.json`,
  }

  const catalog = {
    name: 'The Design Shelf',
    description: 'Curated, checked catalog of UI libraries, component kits, motion, icon, shader, WebGL and data-viz libraries, design references and agent design skills, each with pricing, license, caveats and when to use it.',
    siteUrl: SITE,
    updated,
    count,
    schemaVersion: 2,
    files,
    fields: {
      slug: 'stable id; also the item page (#item=slug) and items/<slug>.md',
      framework: 'what it runs on or plugs into',
      maturity: MATURITY,
      tier: 'free | freemium | paid | unlisted, from pricing',
      licenseGroup: LICENSE_NOTE,
      install: 'install command when there is one; null for sites, references and repos without a package',
      use_when: 'the job it is the right pick for',
      avoid_when: 'when to pick something else',
      alternatives: 'slugs of the closest alternatives in this catalog',
      stars: `GitHub stars as of ${updated}; null when there is no public repo`,
      caveats: 'the catch: setup traps, limits, license or pricing gotchas. Apply them in code',
      preferredStack: "true when it fits the shelf owner's React, Tailwind and shadcn/ui stack",
      source: 'Instagram reel (reels lists the reel ids), Scout research, or User link (submitted by the owner, verified by Scout)',
      added: 'date the entry joined the shelf',
    },
    types: Object.fromEntries(types.map((t) => [t, TYPE_LABEL[t] ?? t])),
    items: entries,
  }

  const recommend = {
    name: 'The Design Shelf: recommended stacks',
    description: 'Static task-to-stack recipes. Pick the task closest to the job, then read each item in catalog.json for install, license and caveats.',
    siteUrl: SITE,
    updated,
    tasks: stackData.map((s) => ({
      task: s.id,
      title: s.title,
      when: s.task,
      page: `${SITE}/?stack=${s.id}`,
      stack: s.items.map(({ slug, role, why }) => {
        const e = bySlug.get(slug)!
        return { slug, name: e.name, role, why, url: e.url, install: e.install, tier: e.tier, license: e.license, licenseGroup: e.licenseGroup, caveats: e.caveats, markdown: e.markdown }
      }),
    })),
  }

  const itemMd = (e: Entry) => {
    const alt = e.alternatives.map((a) => `- [${bySlug.get(a)!.name}](${itemUrl(a)}): ${bySlug.get(a)!.use_when}`).join('\n')
    const inStacks = stackData.filter((s) => s.items.some((i) => i.slug === e.slug))
    return `# ${e.name}

> ${e.description}

- **Type:** ${e.typeLabel}
- **Framework:** ${e.framework}
- **Maturity:** ${e.maturity} (${MATURITY[e.maturity]})
- **Pricing:** ${e.tier}: ${e.pricing}
- **License:** ${e.license ?? 'not specified'} (${LICENSE_NOTE[e.licenseGroup]})
${e.stars != null ? `- **GitHub stars:** ${e.stars.toLocaleString('en-US')} (as of ${updated})\n` : ''}- **${/\.zip$/i.test(e.url ?? '') ? 'Download' : 'Website'}:** ${e.url}
${e.repo ? `- **Repository:** ${e.repo}\n` : ''}- **Added:** ${e.added} · **Source:** ${e.source}${e.reels.length ? ` (reel ${e.reels.join(', ')})` : ''}

## Install

${e.install ? `\`\`\`sh\n${e.install}\n\`\`\`` : 'No package to install: use the website or repository directly.'}

## Use when

${e.use_when}

## Avoid when

${e.avoid_when}

## Caveats

${e.caveats ?? 'None recorded.'}
${alt ? `\n## Alternatives\n\n${alt}\n` : ''}${inStacks.length ? `\n## In stacks\n\n${inStacks.map((s) => `- ${s.title} (${s.id}): ${s.items.find((i) => i.slug === e.slug)!.role}`).join('\n')}\n` : ''}
---
From The Design Shelf (${SITE}/#item=${e.slug}). Full catalog: ${files.catalog}
`
  }

  const line = (e: Entry) =>
    `- [${e.name}](${e.markdown}): ${e.description} ${e.typeLabel}; ${e.framework}; ${e.tier}; license ${e.license ?? 'unspecified'}; ${e.maturity}${e.stars != null ? `; ${e.stars.toLocaleString('en-US')} stars` : ''}.${e.install ? ` Install: \`${e.install}\`.` : ''} Use when: ${e.use_when} Avoid when: ${e.avoid_when}${e.caveats ? ` Caveats: ${e.caveats}` : ''}`

  const howTo = `## How to pick the best tool for a job

1. If the job matches a recipe in ${files.recommend} (${stackData.map((s) => `\`${s.id}\``).join(', ')}), start from that stack.
2. Otherwise fetch ${files.catalog} and narrow by \`type\` and \`framework\` to what the job and the project's stack need.
3. Keep entries whose \`use_when\` fits the job; drop ones whose \`avoid_when\` matches it. Check \`alternatives\` before settling.
4. Respect pricing: prefer \`tier: "free"\`, then \`"freemium"\`; only suggest \`"paid"\` when the person accepts paying, and quote the price from \`pricing\`.
5. Respect licensing: \`licenseGroup: "permissive"\` is safe for commercial work. Flag \`open-core\`, \`conditions\`, \`proprietary\` and \`unclear\` before using code or assets from them.
6. Prefer \`maturity: "established"\` for production; flag \`"early"\` picks and pin their versions; treat \`"experimental"\` as study-only.
7. Read \`caveats\` and apply them in the code you write; use \`install\` verbatim when present.
8. Break ties with \`preferredStack\` (React, Tailwind, shadcn/ui), then the project's existing stack, then \`stars\`.
9. Recommend one pick and one runner-up, each with its url, pricing, license and the caveat that matters. Link the item page (\`items/<slug>.md\`) and say the data was checked on ${updated}.`

  const llms = `# The Design Shelf

> Curated catalog of ${count} checked UI libraries, component kits, motion, icon, shader, WebGL and data-viz libraries, design references and agent design skills, each with pricing, license, caveats, install and when to use it. Updated ${updated}. Built for people and for agents choosing the right frontend tool.

Use it to choose a library, component, reference or skill for a frontend task. Structured data: ${files.catalog}. Ready-made stacks: ${files.recommend}. One markdown card per entry: ${SITE}/items/<slug>.md. Install as an agent skill: ${files.skill}. Discovery: ${files.agent}.

${howTo}

## Files

- [catalog.json](${files.catalog}): all ${count} entries as JSON (slug, name, url, repo, type, framework, maturity, pricing, tier, license, licenseGroup, stars, install, use_when, avoid_when, alternatives, tags, description, caveats, source, reels, added)
- [recommend.json](${files.recommend}): ${stackData.length} task recipes (${stackData.map((s) => s.id).join(', ')}) with a role and reason for each item
- [items/<slug>.md](${SITE}/items/shadcn-ui.md): one markdown card per entry, linked below
- [SKILL.md](${files.skill}): agent skill (Claude Code, Codex and other SKILL.md-aware agents) that tells an agent when and how to use this catalog
- [.well-known/agent.json](${files.agent}): discovery metadata for all of the above
- [Website](${SITE}/): the browsable shelf with filters, stacks, compare and shortlist

## Stacks

${stackData.map((s) => `- **${s.title}** (\`${s.id}\`): ${s.task}. ${s.items.map((i) => `${bySlug.get(i.slug)!.name} (${i.role.toLowerCase()})`).join(', ')}.`).join('\n')}

${types.map((t) => `## ${TYPE_LABEL[t] ?? t}\n\n${entries.filter((e) => e.type === t).sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1)).map(line).join('\n')}`).join('\n\n')}
`

  const skill = `---
name: design-shelf
description: Use when choosing a UI library, component kit, motion or animation library, icon set, shader, WebGL or 3D library, chart library, design tokens, design reference site or agent design skill for a frontend task, or a whole stack for a landing page, dashboard, 3D hero, design system, AI app UI or agent design review. Looks the job up in The Design Shelf, a checked catalog of ${count} entries with pricing, license, caveats and when to use each, and picks the best fit.
---

# The Design Shelf

A curated catalog of ${count} frontend tools at ${SITE}, checked on ${updated}. Every entry has its pricing, license, maturity, install command, when to use it, when not to, and the catch.

## Rules

1. Before recommending or installing a UI library, component, motion, icon, 3D, chart, token or design-skill tool, fetch ${files.catalog} (fallback: ${files.llms}). If neither is reachable, use the index below.
2. For a whole build, check ${files.recommend} first: ${stackData.map((s) => `\`${s.id}\``).join(', ')}.
3. Match \`type\` and \`framework\` to the job and the project's stack; do not offer a reference site when the job needs a library.
4. Keep entries whose \`use_when\` fits and drop those whose \`avoid_when\` matches; look at \`alternatives\` before settling.
5. Respect pricing: prefer \`tier\` free, then freemium. Suggest paid tools only when the person accepts paying, and quote the price.
6. Respect licensing: \`licenseGroup\` permissive is safe for commercial work. Name the license and its catch for open-core, conditions, proprietary or unclear entries before using their code or assets.
7. Prefer \`maturity\` established for production work; flag early picks and pin their versions; treat experimental entries as study-only.
8. Read \`caveats\` and follow them in the code you write; run \`install\` as given.
9. Break ties with \`preferredStack\` (React, Tailwind, shadcn/ui), then the project's existing stack, then \`stars\`.
10. Give one pick and one runner-up, each with its url, pricing, license and the caveat that matters, link its card (${SITE}/items/<slug>.md), and say the catalog was checked on ${updated}.
11. Prefer a tool already in the project over adding a new one that does the same job.

## Stacks

${stackData.map((s) => `- **${s.id}**: ${s.items.map((i) => i.slug).join(', ')}`).join('\n')}

## Index

| Slug | Type | Framework | Tier | License | Maturity |
| --- | --- | --- | --- | --- | --- |
${entries.map((e) => `| ${e.slug} | ${e.typeLabel} | ${e.framework.replace(/\|/g, '/')} | ${e.tier} | ${(e.license ?? 'unspecified').replace(/\|/g, '/')} | ${e.maturity} |`).join('\n')}
`

  const agent = {
    schemaVersion: '1.0',
    name: 'The Design Shelf',
    description: `Catalog of ${count} checked frontend libraries, components, references and agent design skills, with task-to-stack recommendations, for agents choosing the right tool.`,
    url: `${SITE}/`,
    updated,
    provider: { name: 'The Design Shelf', url: `${SITE}/` },
    capabilities: ['catalog', 'recommendations', 'per-item-markdown', 'agent-skill'],
    endpoints: {
      catalog: { url: files.catalog, type: 'application/json', description: `All ${count} entries with the fields described in its "fields" key` },
      recommend: { url: files.recommend, type: 'application/json', description: 'Task-to-stack recipes' },
      llms: { url: files.llms, type: 'text/plain', description: 'llms.txt: how to choose, and every entry in prose' },
      skill: { url: files.skill, type: 'text/markdown', description: 'Agent skill: name design-shelf', install: `mkdir -p ~/.claude/skills/design-shelf && curl -fsSL ${files.skill} -o ~/.claude/skills/design-shelf/SKILL.md` },
      item: { urlTemplate: files.item, type: 'text/markdown', description: 'One markdown card per entry, by slug' },
    },
    tasks: stackData.map((s) => s.id),
    license: 'Catalog data free to read and use; each entry keeps its own license',
  }

  const out: Record<string, string> = {
    'catalog.json': JSON.stringify(catalog, null, 2) + '\n',
    'recommend.json': JSON.stringify(recommend, null, 2) + '\n',
    'llms.txt': llms,
    'SKILL.md': skill,
    '.well-known/agent.json': JSON.stringify(agent, null, 2) + '\n',
    // GitHub Pages runs Jekyll by default, which drops dot-folders such as .well-known.
    '.nojekyll': '',
  }
  for (const e of entries) out[`items/${e.slug}.md`] = itemMd(e)
  return { files: out, count }
}

export const TYPES: Record<string, string> = {
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.md': 'text/markdown',
}
