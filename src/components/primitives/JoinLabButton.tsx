import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { EASE_FADE_UP } from '@/lib/motion'

type JoinLabButtonProps = {
  delay?: number
}

export function JoinLabButton({ delay = 0.7 }: JoinLabButtonProps) {
  return (
    <motion.button
      type="button"
      className="group mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 font-medium text-sm text-black shadow-[0_4px_20px_rgba(222,219,200,0.15)] transition-[gap,box-shadow,transform] hover:scale-[1.02] hover:gap-3 hover:shadow-[0_6px_28px_rgba(222,219,200,0.25)] sm:text-base"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: EASE_FADE_UP }}
    >
      Join the lab
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
        <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
      </span>
    </motion.button>
  )
}