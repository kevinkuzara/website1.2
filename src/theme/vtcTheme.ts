import { defineTheme } from '@astryxdesign/core/theme'
import { themes } from '../astryx-themes'

/**
 * VTC² theme: Hallmark's "Sticker" palette, toned down (flat, square-edged, a grotesk display face), on Astryx neutral.
 * Every colour on the site comes from here.
 */
const paper = 'oklch(95.7% 0.013 82)'
const paper2 = 'oklch(92.8% 0.021 79)'
const paper3 = 'oklch(99.4% 0.007 89)'
const ink = 'oklch(21% 0.011 81)'
const ink2 = 'oklch(30% 0.013 78)'
const muted = 'oklch(46% 0.017 64)'
const rule = 'oklch(82% 0.02 80)'
const white = 'oklch(99.5% 0.003 82)'
const pink = 'oklch(56% 0.225 2)'
const pinkDeep = 'oklch(49% 0.205 2)'
const lime = 'oklch(87.6% 0.179 119)'

const both = (v: string): [string, string] => [v, v]

export const colorModes = ['light']

export const vtcTheme = defineTheme({
  name: 'vtc-sticker',
  extends: themes.neutral,
  typography: {
    scale: { base: 17, ratio: 1.25 },
    body: { family: 'Sofia Sans', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'Archivo Variable', fallbacks: 'Archivo, "Arial Black", sans-serif', weight: '800' },
  },
  tokens: {
    '--color-background-body': both(paper),
    '--color-background-surface': both(paper),
    '--color-background-card': both(paper3),
    '--color-background-muted': both(paper2),
    '--color-text-primary': both(ink),
    '--color-text-secondary': both(muted),
    '--color-text-accent': both(ink),
    '--color-accent': both(pink),
    '--color-on-accent': both(white),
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
    '--vtc-white': white,
    '--vtc-pink': pink,
    '--vtc-pink-deep': pinkDeep,
    '--vtc-lime': lime,
    '--vtc-shadow-card': `6px 6px 0 ${ink}`,
    '--vtc-shadow-press': `1px 1px 0 ${ink}`,
  },
  components: {
    button: {
      base: {
        borderRadius: '10px',
        fontWeight: '700',
        ':focus-visible': { outline: `3px solid ${ink}`, outlineOffset: '4px' },
        ':active': { transform: 'translate(2px, 2px)' },
      },
      'variant:primary': {
        backgroundColor: pink,
        color: white,
        boxShadow: `inset 0 0 0 2px ${ink}, 4px 4px 0 ${ink}`,
        ':hover': { backgroundColor: pinkDeep },
      },
      'size:md': { height: '44px', paddingInline: '20px' },
      'size:lg': { height: '52px', paddingInline: '26px', fontSize: '1.0625rem' },
      'variant:secondary': {
        backgroundColor: 'transparent',
        color: ink,
        boxShadow: `inset 0 0 0 2px ${ink}`,
        ':hover': { backgroundColor: paper2 },
      },
    },
    'segmented-control': {
      base: { backgroundColor: 'transparent', boxShadow: `inset 0 0 0 2px ${ink}`, borderRadius: '12px', padding: '4px' },
    },
    'segmented-control-item': {
      base: { borderRadius: '8px', fontWeight: '700', color: ink, minHeight: '44px', paddingInline: '18px' },
      selected: { backgroundColor: ink, color: paper },
    },
  },
})
