import { Check } from 'lucide-react'

type FeatureChecklistProps = {
  items: string[]
}

export function FeatureChecklist({ items }: FeatureChecklistProps) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
          <Check
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary opacity-90"
            aria-hidden="true"
          />
          <span className="text-gray-400">{item}</span>
        </li>
      ))}
    </ul>
  )
}