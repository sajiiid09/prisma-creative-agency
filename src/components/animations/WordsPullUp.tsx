import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { WORD_STAGGER } from '@/lib/motion'

type WordsPullUpProps = {
  text: string
  className?: string
  showAsterisk?: boolean
  style?: React.CSSProperties
}

export function WordsPullUp({
  text,
  className = '',
  showAsterisk = false,
  style,
}: WordsPullUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const words = text.split(' ')
  const lastWord = words[words.length - 1] ?? ''

  return (
    <span ref={ref} className={className} style={style}>
      {words.map((word, index) => {
        const isLast = index === words.length - 1
        const shouldShowAsterisk = showAsterisk && isLast && lastWord.endsWith('a')

        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: index * WORD_STAGGER,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {shouldShowAsterisk ? (
                <span className="relative inline-block">
                  {word}
                  <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">
                    *
                  </span>
                </span>
              ) : (
                word
              )}
              {index < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}