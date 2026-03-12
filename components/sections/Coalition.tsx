'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import SectionLabel from '@/components/ui/SectionLabel'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const PARTNERS = [
  'Fundacion Pachamama',
  'ASHA',
  'Pachamama Alliance',
  'Regen Network',
  'Stoknes Futures AS',
  'Rhea AS',
  'C-minds / IDB-Labs',
] as const

export default function Coalition() {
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

  const MotionDiv = prefersReducedMotion ? 'div' : motion.div

  const containerProps = prefersReducedMotion
    ? {}
    : {
        variants: stagger,
        initial: 'hidden' as const,
        animate: isInView ? ('visible' as const) : ('hidden' as const),
      }

  const itemProps = prefersReducedMotion
    ? {}
    : { variants: fadeUp }

  return (
    <section ref={ref} className="bg-stone-pale py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <MotionDiv {...containerProps}>
          {/* Header */}
          <MotionDiv {...itemProps} className="mb-12 max-w-2xl">
            <SectionLabel className="mb-4 block">The Coalition</SectionLabel>
            <h2 className="font-heading font-black text-4xl text-forest-deep mb-6">
              Backed by the organizations that built the movement.
            </h2>
            <p className="font-body text-stone-mid text-base leading-relaxed mb-4">
              The Buyers Circle is not a product of any single organization. It was built through sustained collaboration between Indigenous communities and a coalition of mission-aligned institutions who have each spent years building trust, legitimacy, and expertise in this landscape.
            </p>
            <p className="font-body text-stone-mid text-base leading-relaxed">
              Together, these organizations bring legal infrastructure, ecological methodology, financial architecture, policy access, and — most importantly — long-standing relationships with the communities at the center of this work.
            </p>
          </MotionDiv>

          {/* Partner logos (placeholder text) */}
          <MotionDiv
            {...itemProps}
            className="grid grid-cols-2 md:flex md:flex-wrap justify-center items-center gap-8 md:gap-12"
          >
            {PARTNERS.map((partner) => (
              <Link
                key={partner}
                href="/partners"
                className="h-10 flex items-center justify-center font-heading font-bold text-sm text-forest-deep opacity-60 hover:opacity-100 transition-opacity"
              >
                {partner}
              </Link>
            ))}
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  )
}
