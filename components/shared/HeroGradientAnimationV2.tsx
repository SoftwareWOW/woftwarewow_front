'use client'

import AmbientGlow from '@/components/shared/AmbientGlow'

interface PropsType {
  scale?: boolean
}

/** Same ambient CSS glow as HeroGradientAnimation (replaces old gradient image v2). */
const HeroGradientAnimationV2 = ({ scale = false }: PropsType) => {
  return <AmbientGlow scale={scale} />
}

export default HeroGradientAnimationV2
