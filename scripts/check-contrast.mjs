/**
 * Verify the low-glare palette against WCAG 2.2 contrast thresholds.
 * Run with: npm run check
 */
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

function token(name) {
  const match = source.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))
  if (!match) throw new Error(`Missing colour token: --${name}`)
  return match[1].toLowerCase()
}

const surfaces = {
  canvas: token('term-bg'),
  sidebar: token('term-sidebar'),
  panel: token('term-panel'),
  raised: token('term-raised'),
  highLayer: token('dsw-alias-bg-layer-3'),
  // Lightest reading surface used for selected code and hovered controls.
  lightest: '#26332e',
}

const foregrounds = {
  primaryText: token('term-text'),
  secondaryText: token('term-text-dim'),
  mutedText: token('term-text-muted'),
  faintText: token('term-text-faint'),
  sageAccent: token('term-accent'),
  sandAccent: token('term-yellow'),
  aquaAccent: token('term-cyan'),
  mauveAccent: token('term-magenta'),
  coralError: token('term-red'),
}

function luminance(hex) {
  const channels = [1, 3, 5].map(index => Number.parseInt(hex.slice(index, index + 2), 16) / 255)
  const linear = channels.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}

function contrast(left, right) {
  const [lighter, darker] = [luminance(left), luminance(right)].sort((a, b) => b - a)
  return (lighter + 0.05) / (darker + 0.05)
}

const failures = []
const rows = []

for (const [foregroundName, foreground] of Object.entries(foregrounds)) {
  for (const [surfaceName, surface] of Object.entries(surfaces)) {
    const ratio = contrast(foreground, surface)
    rows.push({ foregroundName, surfaceName, ratio })
    if (ratio < 4.5) failures.push(`${foregroundName} ${foreground} on ${surfaceName} ${surface}: ${ratio.toFixed(2)}:1 (< 4.5:1)`)
  }
}

const additionalChecks = [
  ['Accent fill text', token('term-bg'), token('term-accent'), 4.5],
  ['Accent hover text', token('term-bg'), token('term-accent-bright'), 4.5],
  ['Strong border on canvas', token('term-border-strong'), surfaces.canvas, 3],
  ['Strong border on panel', token('term-border-strong'), surfaces.panel, 3],
  ['Strong border on raised surface', token('term-border-strong'), surfaces.raised, 3],
  ['Focus border on input', token('term-accent-dim'), token('dsw-specific-input-major'), 3],
  ['Selection/focus accent on canvas', token('term-accent'), surfaces.canvas, 3],
]

for (const [label, foreground, background, minimum] of additionalChecks) {
  const ratio = contrast(foreground, background)
  if (ratio < minimum) failures.push(`${label}: ${ratio.toFixed(2)}:1 (< ${minimum}:1)`)
}

const summary = Object.entries(foregrounds).map(([name, color]) => {
  const ratios = Object.values(surfaces).map(surface => contrast(color, surface))
  return `${name.padEnd(15)} ${color}  min ${Math.min(...ratios).toFixed(2)}:1`
})

console.log('Palette contrast minima across all reading surfaces:')
console.log(summary.join('\n'))
console.log(`\nAdditional checks: ${additionalChecks.length}`)
console.log(`Surface/foreground pairs checked: ${rows.length}`)

if (failures.length > 0) {
  console.error('\nContrast check failed:')
  console.error(failures.map(failure => `- ${failure}`).join('\n'))
  process.exit(1)
}

console.log('\nPalette contrast checks passed (WCAG AA text >= 4.5:1, UI boundaries >= 3:1).')
