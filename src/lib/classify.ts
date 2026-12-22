// Pure helpers shared by the app and the build (vite.config.ts generates the agent files with them).
export type Tier = 'free' | 'freemium' | 'paid' | 'unlisted'
export type LicenseGroup = 'permissive' | 'open-core' | 'conditions' | 'proprietary' | 'unclear'

export const TYPE_LABEL: Record<string, string> = {
  'ui-library': 'UI library',
  reference: 'Reference',
  skill: 'Agent skill',
  'motion-library': 'Motion library',
  tool: 'Tool',
  'creative-coding': 'Creative coding',
  'mcp-server': 'MCP server',
  'shader-library': 'Shader library',
  'webgl-library': 'WebGL library',
  'vfx-library': 'VFX library',
  'color-library': 'Color library',
  'asset-library': 'Asset library',
  'icon-library': 'Icon library',
  utility: 'Utility',
  'dataviz-library': 'Data viz library',
}
export function tierOf(pricing: string): Tier {
  if (/^freemium/i.test(pricing)) return 'freemium'
  if (/^paid course/i.test(pricing) || /^paid/i.test(pricing)) return 'paid'
  if (/^free/i.test(pricing)) return 'free'
  return 'unlisted'
}

export function licenseOf(license: string | null): LicenseGroup {
  const l = license ?? ''
  if (!l || /^none|noassertion$|claimed/i.test(l)) return 'unclear'
  if (/^proprietary|^apple|^personal|^reference/i.test(l)) return 'proprietary'
  if (/commons clause|^mpl|^cc-by|^a?gpl|^lgpl/i.test(l)) return 'conditions'
  if (/commercial|non-redistribution/i.test(l)) return 'open-core'
  if (/^(mit|apache|isc|bsd)/i.test(l)) return 'permissive'
  return 'unclear'
}

