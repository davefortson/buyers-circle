'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function WhatIsAtStake() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const Wrapper = prefersReducedMotion ? 'div' : motion.div

  const motionProps = prefersReducedMotion
    ? {}
    : {
        variants: fadeUp,
        initial: 'hidden' as const,
        animate: isInView ? ('visible' as const) : ('hidden' as const),
      }

  return (
    <section ref={ref} id="what-is-at-stake" className="bg-white py-24 px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-[55%_45%] gap-16 items-center">
        {/* Left column */}
        <Wrapper {...motionProps}>
          <SectionLabel className="mb-4 block">The Stakes</SectionLabel>

          <h2 className="font-heading font-black text-4xl text-forest-deep mb-8">
            30 million hectares. One continuous corridor. A generational commitment.
          </h2>

          <p className="font-body text-stone-mid text-base leading-relaxed mb-4">
            The Amazon Sacred Headwaters Basin holds one of the highest concentrations of biodiversity and intact Indigenous culture on Earth. The Achuar, Shuar, Siekopai, Shiwiar, and Waorani peoples have stewarded this territory for generations — not as passive occupants, but as active ecological managers whose governance systems have kept these forests standing.
          </p>
          <p className="font-body text-stone-mid text-base leading-relaxed mb-4">
            That stewardship is now under sustained pressure. Territory encroachment, extractive industries, and the slow erosion of cultural continuity are converging at a moment when the ecological health of these forests has never mattered more to global climate and biodiversity outcomes.
          </p>
          <p className="font-body text-stone-mid text-base leading-relaxed mb-4">
            The question is not whether this forest deserves to be protected. The question is whether the economic incentives required to sustain that protection can be built — and built in a way that strengthens, rather than undermines, Indigenous sovereignty.
          </p>
          <p className="font-body text-stone-mid text-base leading-relaxed">
            The Buyers Circle exists to answer that question.
          </p>
        </Wrapper>

        {/* Right column -- placeholder image */}
        <Wrapper {...motionProps}>
          <div className="aspect-[3/4] bg-forest-pale rounded-lg flex items-center justify-center">
            <span className="text-forest-mid italic font-body">Community photograph</span>
          </div>
        </Wrapper>
      </div>
    </section>
  )
}
