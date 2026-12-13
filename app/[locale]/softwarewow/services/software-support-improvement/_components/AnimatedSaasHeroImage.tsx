'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import NavCmsImage from '@/lib/strapi/division-nav/NavCmsImage'
import { useRef } from 'react'

const SAAS_HERO_SRC = '/images/wow/Hero/devision/Mockup 2 Dark.png'

gsap.registerPlugin(ScrollTrigger)

/** Layout: homepage-06/AnimatedHeroImage — scroll-scale product visual. */
const AnimatedSaasHeroImage = () => {
  const imageRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 0.8,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 70%',
          end: 'top 0%',
          scrub: 1,
        },
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        trigger.kill()
      })
    }
  }, [])

  return (
    <figure className="mx-auto w-[97%] overflow-hidden sm:w-full rounded-radius-sm md:rounded-radius-md" ref={imageRef}>
      <NavCmsImage
        src={SAAS_HERO_SRC}
        alt="SaaS product dashboard interface"
        className="mx-auto w-[97%] sm:w-full"
        priority
      />
    </figure>
  )
}

export default AnimatedSaasHeroImage
