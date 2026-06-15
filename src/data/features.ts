import {
  FEATURE_ICONS,
  FEATURE_ICON_FALLBACKS,
  FEATURE_VIDEO_URL,
} from '@/lib/assets'

export type FeatureCard =
  | {
      type: 'video'
      videoUrl: string
      label: string
    }
  | {
      type: 'feature'
      number: string
      title: string
      iconUrl: string
      iconFallback: string
      items: string[]
    }

export const FEATURE_CARDS: FeatureCard[] = [
  {
    type: 'video',
    videoUrl: FEATURE_VIDEO_URL,
    label: 'Your creative canvas.',
  },
  {
    type: 'feature',
    number: '01',
    title: 'Project Storyboard.',
    iconUrl: FEATURE_ICONS.storyboard,
    iconFallback: FEATURE_ICON_FALLBACKS.storyboard,
    items: [
      'Structure stories with precision using Storyboard',
      'Visual narrative for shoots',
      'Flexible ideation with mood',
      'Start each shoot with purpose',
    ],
  },
  {
    type: 'feature',
    number: '02',
    title: 'Smart Critiques.',
    iconUrl: FEATURE_ICONS.critiques,
    iconFallback: FEATURE_ICON_FALLBACKS.critiques,
    items: [
      'Instant analysis of cuts, notes, and revisions',
      'Surface creative notes and themes automatically',
      'Syncs with Premiere, Final Cut, DaVinci & more',
    ],
  },
  {
    type: 'feature',
    number: '03',
    title: 'Immersion Capsule.',
    iconUrl: FEATURE_ICONS.immersion,
    iconFallback: FEATURE_ICON_FALLBACKS.immersion,
    items: [
      'Silence non-urgent calls and alerts entirely',
      'Ambient soundscapes, film scores, field recordings',
      'Syncs with schedules & edit timelines',
    ],
  },
]