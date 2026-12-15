import { defineTheme } from '@astryxdesign/core/theme'
import { themes } from '../astryx-themes'

/**
 * VTC² theme: Hallmark's "Console" material (graphite, hairline panels,
 * amber for a person, cool blue for an instrument) on top of Astryx neutral.
 * Every colour on the site comes from here.
 */
const paper = 'oklch(17% 0.008 250)'
const paper2 = 'oklch(21% 0.009 250)'
const paper3 = 'oklch(13.5% 0.007 250)'
const ink = 'oklch(95% 0.005 250)'
const ink2 = 'oklch(83% 0.008 250)'
const muted = 'oklch(71% 0.01 250)'
const rule = 'oklch(31% 0.01 250)'
const rule2 = 'oklch(42% 0.012 250)'
const amber = 'oklch(82% 0.15 80)'
const amberHover = 'oklch(86% 0.14 82)'
const amberInk = 'oklch(18% 0.04 75)'
const amberSoft = 'oklch(29% 0.05 80)'
const cool = 'oklch(77% 0.12 245)'
const coolSoft = 'oklch(29% 0.05 245)'
const ok = 'oklch(76% 0.15 150)'
const okSoft = 'oklch(24.5% 0.03 150)'
const bad = 'oklch(70% 0.17 25)'
const badSoft = 'oklch(24.5% 0.035 25)'
const panelHover = 'oklch(25% 0.01 250)'

const both = (v: string): [string, string] => [v, v]

export const colorModes = ['dark']

export const vtcTheme = defineTheme({
  name: 'vtc-console',
  extends: themes.neutral,
  typography: {
    scale: { base: 17, ratio: 1.25 },
    body: { family: 'Host Grotesk', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'Host Grotesk', fallbacks: 'ui-sans-serif, system-ui, sans-serif', weight: '500' },
    code: { family: 'Atkinson Hyperlegible Mono', fallbacks: 'ui-monospace, monospace' },
  },
  tokens: {
    '--color-background-body': both(paper),
    '--color-background-surface': both(paper),
    '--color-background-card': both(paper2),
    '--color-background-muted': both(paper2),
    '--color-text-primary': both(ink),
    '--color-text-secondary': both(muted),
    '--color-text-accent': both(amber),
    '--color-accent': both(amber),
    '--color-on-accent': both(amberInk),
    '--color-border': both(rule),
  },
  localTokens: {
    '--vtc-paper': paper,
    '--vtc-paper-2': paper2,
    '--vtc-paper-3': paper3,
    '--vtc-ink': ink,
    '--vtc-ink-2': ink2,
    '--vtc-muted': muted,
    '--vtc-rule': rule,
    '--vtc-rule-2': rule2,
    '--vtc-amber': amber,
    '--vtc-amber-soft': amberSoft,
    '--vtc-cool': cool,
    '--vtc-cool-soft': coolSoft,
    '--vtc-ok': ok,
    '--vtc-ok-soft': okSoft,
    '--vtc-bad': bad,
    '--vtc-bad-soft': badSoft,
  },
  components: {
    button: {
      base: {
        borderRadius: '6px',
        fontWeight: '500',
        ':focus-visible': { outline: `2px solid ${amber}`, outlineOffset: '3px' },
        ':active': { transform: 'translateY(1px)' },
      },
      'size:md': { height: '44px', paddingInline: '18px' },
      'size:lg': { height: '48px', paddingInline: '22px', fontSize: '1rem' },
      'variant:primary': {
        backgroundColor: amber,
        color: amberInk,
        boxShadow: 'none',
        ':hover': { backgroundColor: amberHover },
      },
      'variant:secondary': {
        backgroundColor: paper2,
        color: ink,
        boxShadow: `inset 0 0 0 1px ${rule2}`,
        ':hover': { backgroundColor: panelHover },
      },
    },
    'segmented-control': {
      base: { backgroundColor: paper3, boxShadow: `inset 0 0 0 1px ${rule}`, borderRadius: '8px', padding: '3px' },
    },
    'segmented-control-item': {
      base: { borderRadius: '6px', fontWeight: '500', color: muted, minHeight: '44px', paddingInline: '16px' },
      selected: { backgroundColor: coolSoft, color: ink, boxShadow: `inset 0 0 0 1px ${cool}` },
    },
  },
})
