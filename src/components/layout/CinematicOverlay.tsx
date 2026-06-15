type CinematicOverlayProps = {
  variant?: 'default' | 'light'
}

export function CinematicOverlay({ variant = 'default' }: CinematicOverlayProps) {
  const bottomFadeClass =
    variant === 'light'
      ? 'cinematic-bottom-fade--light'
      : 'cinematic-bottom-fade'

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]">
      <div className="cinematic-vignette absolute inset-0" />
      <div className="cinematic-readability absolute inset-0" />
      <div className={`${bottomFadeClass} absolute inset-0`} />
    </div>
  )
}