import { defineTheme } from '@astryxdesign/core/theme'
import { themes } from '../astryx-themes'

/**
 * VTC² theme, custom: "Get less wrong, daily."
 * Cool proof-grey paper, deep blue-black ink, and one vermilion: the editor's red pen,
 * used only where something is being corrected or acted on.
 * Every colour on the site comes from here.
 */
const paper = 'oklch(95.5% 0.006 250)'
const paper2 = 'oklch(91.5% 0.009 250)'
const paper3 = 'oklch(99% 0.003 250)'
const ink = 'oklch(21% 0.03 262)'
const ink2 = 'oklch(34% 0.028 262)'
const muted = 'oklch(47% 0.02 262)'
const rule = 'oklch(84% 0.012 255)'
const red = 'oklch(63% 0.205 33)'
const redDeep = 'oklch(52% 0.2 31)'
const redDeeper = 'oklch(46% 0.18 30)'

const both = (v: string): [string, string] => [v, v]

export const colorModes = ['light']

export const vtcTheme = defineTheme({
  name: 'vtc-red-pen',
  extends: themes.neutral,
  typography: {
    scale: { base: 18, ratio: 1.25 },
    body: { family: 'Hanken Grotesk Variable', fallbacks: '"Hanken Grotesk", ui-sans-serif, sans-serif' },
    heading: { family: 'Gloock', fallbacks: 'ui-serif, Georgia, serif', weight: '400' },
  },
  tokens: {
    '--color-background-body': both(paper),
    '--color-background-surface': both(paper),
    '--color-background-card': both(paper3),
    '--color-background-muted': both(paper2),
    '--color-text-primary': both(ink),
    '--color-text-secondary': both(muted),
    '--color-text-accent': both(redDeep),
    '--color-accent': both(redDeep),
    '--color-on-accent': both(paper3),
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
    '--vtc-red': red,
    '--vtc-red-deep': redDeep,
    // The Hairline figure draws in the page's own ink and pen
    '--hairline-plate': paper,
    '--hairline-edge': ink2,
    '--hairline-hi': redDeep,
    '--hairline-mid': 'oklch(70% 0.015 258)',
    '--hairline-lo': rule,
  },
  components: {
    button: {
      base: {
        borderRadius: '2px',
        fontWeight: '600',
        ':focus-visible': { outline: `2px solid ${ink}`, outlineOffset: '3px' },
        ':active': { transform: 'translateY(1px)' },
      },
      'size:md': { height: '44px', paddingInline: '20px' },
      'size:lg': { height: '52px', paddingInline: '26px', fontSize: '1.0625rem' },
      'variant:primary': {
        backgroundColor: redDeep,
        color: paper3,
        ':hover': { backgroundColor: redDeeper },
      },
      'variant:secondary': {
        backgroundColor: 'transparent',
        color: ink,
        boxShadow: `inset 0 0 0 1.5px ${ink}`,
        ':hover': { backgroundColor: paper2 },
      },
    },
  },
})
