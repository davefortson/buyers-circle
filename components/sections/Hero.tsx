'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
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
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video / fallback */}
      <div className="absolute inset-0 bg-forest-deep">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero/hero-fallback.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(203.09deg, rgba(15,61,46,0.85) 45%, rgba(29,158,117,0.4) 92%)',
        }}
      />

      {/* Content */}
      <Wrapper
        {...motionProps}
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <SectionLabel className="text-forest-light mb-6 block">
          Biocultural Jaguar Credits
        </SectionLabel>

        <h1 className="font-heading font-black text-5xl md:text-7xl text-white leading-tight mb-6">
          The Amazon has guardians. This is how you stand with them.
        </h1>

        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          The Biocultural Stewardship Buyers Circle connects forward-thinking
          organizations and individuals with verified, Indigenous-led forest
          stewardship across the Amazon Basin. Starting with a 10,000-hectare
          territory in Ecuador. Built for 30&nbsp;million.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button href="/join">Express Your Interest &rarr;</Button>
          <a
            href="#what-is-at-stake"
            className="inline-block rounded-[2px] font-heading font-extrabold uppercase tracking-wider text-sm bg-transparent border-2 border-white/60 text-white py-3 px-8 transition-all hover:bg-white/10 hover:border-white focus:outline-2 focus:outline-offset-2 focus:outline-forest-light"
          >
            Learn How It Works &darr;
          </a>
        </div>
      </Wrapper>

      {/* Scroll chevron */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ChevronDown className="h-8 w-8 text-white/60 animate-bounce" />
      </div>
    </section>
  )
}
