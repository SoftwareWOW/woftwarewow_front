'use client'
import { useEffect, useRef, useState } from 'react'

interface NumberTypes {
  number: number
  duration?: number // Animation duration in milliseconds
}

/** The real number is in the HTML; the count-up from 0 starts only when a visitor scrolls to it. */
const CounterAnimation = ({ number, duration = 2000 }: NumberTypes) => {
  const [count, setCount] = useState(number)
  const counterRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = counterRef.current
    if (!element) return
    let frame = 0

    const run = () => {
      const start = performance.now()
      const animate = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / duration, 1)
        // Use easeOutQuad for smoother animation
        const easeOutProgress = 1 - Math.pow(1 - progress, 2)
        setCount(progress < 1 ? Math.round(easeOutProgress * number) : number)
        if (progress < 1) frame = requestAnimationFrame(animate)
      }
      frame = requestAnimationFrame(animate)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        // Reset while only the edge is showing, so the final number never flashes before the count-up.
        setCount(0)
        if (entry.intersectionRatio < 0.5) return
        observer.disconnect()
        run()
      },
      { threshold: [0, 0.5] },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      setCount(number)
    }
  }, [number, duration])

  return (
    <span className="counter font-light" ref={counterRef}>
      {count.toLocaleString()}{' '}
    </span>
  )
}

export default CounterAnimation
