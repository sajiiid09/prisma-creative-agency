import { motion } from 'motion/react'
import { HERO_POSTER_URL, HERO_VIDEO_URL } from '@/lib/assets'
import { EASE_FADE_UP } from '@/lib/motion'
import { WordsPullUp } from '@/components/animations/WordsPullUp'
import { CinematicOverlay } from '@/components/layout/CinematicOverlay'
import { JoinLabButton } from '@/components/primitives/JoinLabButton'
import { Navbar } from '@/components/sections/Navbar'

const HERO_DESCRIPTION =
  'Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.'

export function HeroSection() {
  return (
    <section className="h-screen p-4 md:p-6">
      <div className="relative h-full overflow-hidden rounded-2xl md:rounded-[2rem]">
        <video
          className="absolute inset-0 h-full w-full scale-105 object-cover object-[center_35%] brightness-[0.88]"
          src={HERO_VIDEO_URL}
          poster={HERO_POSTER_URL}
          autoPlay
          loop
          muted
          playsInline
          tabIndex={-1}
          aria-hidden="true"
        />

        <CinematicOverlay />
        <div className="noise-overlay pointer-events-none absolute inset-0 z-[2] opacity-[0.65] mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        <Navbar />

        <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/50 via-black/20 to-transparent px-4 pb-6 pt-16 sm:px-6 sm:pb-8 md:px-8 md:pb-10 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-4">
            <div className="lg:col-span-8">
              <WordsPullUp
                text="Prisma"
                showAsterisk
                className="block text-[26vw] font-medium leading-[0.85] tracking-[-0.07em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw]"
                style={{ color: '#E1E0CC' }}
              />
            </div>

            <div className="lg:col-span-4">
              <motion.p
                className="max-w-sm text-xs leading-[1.2] text-primary/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-sm md:text-base"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE_FADE_UP }}
              >
                {HERO_DESCRIPTION}
              </motion.p>
              <JoinLabButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}