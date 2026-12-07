'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ReactLenis, useLenis } from 'lenis/react'
import { usePathname, useSearchParams } from 'next/navigation'
import { ReactNode, Suspense, useEffect, useRef } from 'react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface SmoothScrollingProps {
  children: ReactNode
}

/** Isolated so useSearchParams does not suspend the whole app shell. */
function LenisRouteReset() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  lenisRef.current = lenis

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname, searchParams])

  return null
}

function LenisScrollEffects({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname()
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    const handleClick = (ele: Element) => {
      lenis.scrollTo(ele.getAttribute('href') ?? '', {
        offset: -100,
      })
    }

    const elements = document.querySelectorAll('.lenis-scroll-to')
    const clickHandler = (e: Event) => handleClick(e.target as Element)

    elements.forEach((ele) => {
      ele.addEventListener('click', clickHandler)
    })

    return () => {
      elements.forEach((ele) => {
        ele.removeEventListener('click', clickHandler)
      })
    }
  }, [lenis, pathname])

  useEffect(() => {
    if (!lenis) return

    lenis.on('scroll', ScrollTrigger.update)

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true })
        }
        return lenis.animatedScroll
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        }
      },
    })

    const handleRefresh = () => {
      const active = document.activeElement
      if (
        active instanceof HTMLElement &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable)
      ) {
        return
      }

      const savedScroll = lenis.scroll
      lenis.resize()
      if (savedScroll > 32 && lenis.scroll < 32) {
        lenis.scrollTo(savedScroll, { immediate: true })
      }
    }

    ScrollTrigger.addEventListener('refresh', handleRefresh)
    ScrollTrigger.refresh()

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(tickerCallback)
      ScrollTrigger.removeEventListener('refresh', handleRefresh)
      ScrollTrigger.scrollerProxy(document.documentElement, {})
    }
  }, [lenis])

  return (
    <>
      <Suspense fallback={null}>
        <LenisRouteReset />
      </Suspense>
      {children}
    </>
  )
}

const SmoothScrollProvider = ({ children }: Readonly<SmoothScrollingProps>) => {
  const pathname = usePathname()

  return (
    <ReactLenis
      key={pathname}
      root
      options={{ duration: 1.1, autoRaf: false, syncTouch: true, touchMultiplier: 1 }}
    >
      <LenisScrollEffects>{children}</LenisScrollEffects>
    </ReactLenis>
  )
}

export default SmoothScrollProvider
