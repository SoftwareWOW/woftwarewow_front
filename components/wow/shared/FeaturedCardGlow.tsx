/**
 * Figma featured card background.
 * Overlapping purple and pink blurred layers,
 * with smooth transitions into the dark background.
 */
export default function FeaturedCardGlow() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        borderRadius: 'inherit',
      }}
    >
      {/* Primary purple glow */}
      <div
        className="absolute"
        style={{
          width: '95%',
          height: '48%',
          left: '-20%',
          top: '12%',
          backgroundColor: '#615CCE',
          opacity: 0.42,
          filter: 'blur(85px)',
          borderRadius: '50%',
        }}
      />

      {/* Secondary pink glow */}
      <div
        className="absolute"
        style={{
          width: '85%',
          height: '38%',
          right: '-20%',
          top: '24%',
          backgroundColor: '#FF9191',
          opacity: 0.24,
          filter: 'blur(100px)',
          borderRadius: '50%',
        }}
      />
    </div>
  )
}
