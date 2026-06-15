import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'

type AnimatedLetterProps = {
  text: string
  className?: string
}

export function AnimatedLetter({ text, className = '' }: AnimatedLetterProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = text.split('')

  return (
    <p ref={ref} className={className}>
      {chars.map((char, index) => (
        <AnimatedChar
          key={`${char}-${index}`}
          char={char}
          index={index}
          totalChars={chars.length}
          scrollYProgress={scrollYProgress}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </p>
  )
}

type AnimatedCharProps = {
  char: string
  index: number
  totalChars: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
  prefersReducedMotion: boolean | null
}

function AnimatedChar({
  char,
  index,
  totalChars,
  scrollYProgress,
  prefersReducedMotion,
}: AnimatedCharProps) {
  const charProgress = index / totalChars
  const opacity = useTransform(
    scrollYProgress,
    [charProgress - 0.1, charProgress + 0.05],
    prefersReducedMotion ? [1, 1] : [0.2, 1],
  )

  return (
    <motion.span style={{ opacity }} className="inline">
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
}