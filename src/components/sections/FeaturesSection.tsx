import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { WordsPullUpMultiStyle } from '@/components/animations/WordsPullUpMultiStyle'
import { CinematicOverlay } from '@/components/layout/CinematicOverlay'
import { FeatureChecklist } from '@/components/primitives/FeatureChecklist'
import { LearnMoreLink } from '@/components/primitives/LearnMoreLink'
import { FEATURE_CARDS } from '@/data/features'
import type { FeatureCard } from '@/data/features'
import { CARD_STAGGER, EASE_CARD_ENTRANCE } from '@/lib/motion'

export function FeaturesSection() {
  return (
    <section className="section-fade-top relative min-h-screen bg-black px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.15]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mb-12 space-y-2 text-center md:mb-16">
          <WordsPullUpMultiStyle
            className="text-xl font-normal tracking-tight sm:text-2xl md:text-3xl lg:text-4xl"
            segments={[
              {
                text: 'Studio-grade workflows for visionary creators.',
                className: 'text-primary',
              },
            ]}
          />
          <WordsPullUpMultiStyle
            className="text-xl font-normal tracking-tight sm:text-2xl md:text-3xl lg:text-4xl"
            segments={[
              {
                text: 'Built for pure vision. Powered by art.',
                className: 'text-gray-500',
              },
            ]}
          />
        </header>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-2 md:gap-1 lg:grid-cols-4 lg:h-[480px]">
          {FEATURE_CARDS.map((card, index) => (
            <FeatureCardItem
              key={card.type === 'video' ? 'video-card' : card.title}
              card={card}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

type FeatureCardItemProps = {
  card: FeatureCard
  index: number
}

function FeatureCardItem({ card, index }: FeatureCardItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      className="card-surface relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.12]"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.6,
        delay: index * CARD_STAGGER,
        ease: EASE_CARD_ENTRANCE,
      }}
    >
      {card.type === 'video' ? (
        <VideoCard card={card} />
      ) : (
        <FeatureContentCard card={card} />
      )}
    </motion.div>
  )
}

function VideoCard({ card }: { card: Extract<FeatureCard, { type: 'video' }> }) {
  return (
    <div className="relative h-full min-h-[280px] lg:min-h-0">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={card.videoUrl}
        autoPlay
        loop
        muted
        playsInline
        tabIndex={-1}
        aria-hidden="true"
      />
      <CinematicOverlay variant="light" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <p
        className="absolute bottom-4 left-4 right-4 z-10 text-sm font-medium sm:text-base"
        style={{ color: '#E1E0CC' }}
      >
        {card.label}
      </p>
    </div>
  )
}

function FeatureContentCard({
  card,
}: {
  card: Extract<FeatureCard, { type: 'feature' }>
}) {
  return (
    <div className="flex h-full min-h-[320px] flex-col p-4 sm:min-h-[360px] sm:p-5 lg:min-h-0">
      <img
        src={card.iconUrl}
        alt=""
        className="h-10 w-10 rounded object-cover sm:h-12 sm:w-12"
        onError={(e) => {
          e.currentTarget.src = card.iconFallback
        }}
      />

      <h3 className="mt-4 text-sm font-medium text-primary sm:text-base">
        {card.title}
        <span className="ml-1 text-gray-500">({card.number})</span>
      </h3>

      <FeatureChecklist items={card.items} />
      <LearnMoreLink />
    </div>
  )
}