import { ArrowRight } from 'lucide-react'

export function LearnMoreLink() {
  return (
    <button
      type="button"
      className="group mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-primary underline-offset-4 transition-colors hover:underline sm:text-sm"
    >
      Learn more
      <ArrowRight
        className="h-3.5 w-3.5 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  )
}