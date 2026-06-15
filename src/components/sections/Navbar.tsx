import { NAV_LINKS } from '@/data/nav'

export function Navbar() {
  return (
    <nav className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
      <ul className="nav-surface flex items-center gap-3 rounded-b-2xl px-4 py-2.5 sm:gap-6 sm:px-6 md:gap-12 md:rounded-b-3xl md:px-8 md:py-3 lg:gap-14">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[10px] text-cream/80 transition-colors hover:text-cream sm:text-xs md:text-sm"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}