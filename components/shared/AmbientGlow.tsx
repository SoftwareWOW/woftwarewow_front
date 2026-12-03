type AmbientGlowProps = {
  className?: string
  scale?: boolean
}

/** Soft indigo/mauve ambient glow (CSS only — no image, no hard box edge). */
export default function AmbientGlow({ className = '', scale = false }: AmbientGlowProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 opacity-50 dark:opacity-100 ${
        scale ? 'scale-75' : ''
      } ${className}`}
      aria-hidden
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 60% 55% at 32% 38%, rgba(70, 65, 150, 0.55) 0%, rgba(70, 65, 150, 0.22) 28%, rgba(70, 65, 150, 0.06) 48%, transparent 68%)',
          'radial-gradient(ellipse 55% 52% at 64% 54%, rgba(130, 70, 80, 0.48) 0%, rgba(130, 70, 80, 0.18) 30%, rgba(130, 70, 80, 0.05) 50%, transparent 70%)',
        ].join(', '),
      }}
    />
  )
}
