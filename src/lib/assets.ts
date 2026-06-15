const CF_BASE =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P'

export const HERO_VIDEO_URL = `${CF_BASE}/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4`

export const FEATURE_VIDEO_URL = `${CF_BASE}/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4`

export const HERO_POSTER_URL = '/og-poster.png'

const icon = (filename: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(`${CF_BASE}/${filename}`)}&w=1280&q=85`

export const FEATURE_ICONS = {
  storyboard: icon(
    'hf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png',
  ),
  critiques: icon(
    'hf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png',
  ),
  immersion: icon(
    'hf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png',
  ),
} as const

export const FEATURE_ICON_FALLBACKS = {
  storyboard: `${CF_BASE}/hf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png`,
  critiques: `${CF_BASE}/hf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png`,
  immersion: `${CF_BASE}/hf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png`,
} as const