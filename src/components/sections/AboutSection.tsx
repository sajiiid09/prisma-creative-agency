import { WordsPullUpMultiStyle } from '@/components/animations/WordsPullUpMultiStyle'
import { AnimatedLetter } from '@/components/animations/AnimatedLetter'

const ABOUT_BODY =
  'Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.'

export function AboutSection() {
  return (
    <section className="section-fade-top bg-black px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="about-surface relative z-10 mx-auto max-w-6xl rounded-2xl px-6 py-12 text-center sm:px-10 sm:py-16 md:px-16 md:py-20">
        <p className="mb-6 text-[10px] text-primary sm:mb-8 sm:text-xs">
          Visual arts
        </p>

        <WordsPullUpMultiStyle
          className="mx-auto max-w-3xl text-3xl leading-[0.95] sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl"
          segments={[
            { text: 'I am Marcus Chen,', className: 'font-normal' },
            {
              text: 'a self-taught director.',
              className: 'font-serif italic',
            },
            {
              text: 'I have skills in color grading, visual effects, and narrative design.',
              className: 'font-normal',
            },
          ]}
        />

        <AnimatedLetter
          text={ABOUT_BODY}
          className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-[#DEDBC8] sm:mt-10 sm:text-sm md:text-left md:text-base"
        />
      </div>
    </section>
  )
}