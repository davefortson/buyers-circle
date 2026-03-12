'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const INDIVIDUAL_BENEFITS = [
  'Quarterly community briefings \u2014 updates on monitoring, territorial defense, and ecological observations (observer access)',
  'Annual handmade cultural gift from the Sharamentsa community',
  'Priority access to annual territory visits (limited availability, at member\u2019s own expense)',
  'Optional public recognition as a named steward in Regen Network communications',
  'Part of a 30-year generational commitment, contingent on active credit issuance',
] as const

const INSTITUTIONAL_BENEFITS = [
  'Quarterly in-depth briefings with direct participation from Indigenous community members',
  'Reserved allocation for annual territory visit',
  'Annual custom impact report documenting ecological, cultural, and social outcomes',
  'Featured profile and co-branding opportunities across Regen Network and partner channels',
  'Working group seat: contribute to shaping biocultural credit standards and policy positions',
  'Dedicated community liaison for communications and logistics',
  'Pro-rata priority access to future credit issuances, based on prior year purchase volume',
  'Presence and co-presenter opportunities at COP, Climate Week, and aligned global events',
  'Formal nomination role: introduce and endorse values-aligned peers to join the Circle',
] as const

export default function MembershipTiers() {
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
    <section ref={ref} className="bg-white py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <MotionDiv {...containerProps}>
          {/* Header */}
          <MotionDiv {...itemProps} className="text-center mb-16">
            <SectionLabel className="mb-4 block">How to Join</SectionLabel>
            <h2 className="font-heading font-black text-4xl text-forest-deep">
              Two ways to commit. One circle.
            </h2>
          </MotionDiv>

          {/* Tier cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Individual */}
            <MotionDiv {...itemProps} className="bg-forest-pale p-10 rounded flex flex-col">
              <span className="font-body font-bold text-xs uppercase tracking-[2px] text-forest-mid mb-2">
                Individual Member
              </span>
              <p className="font-body text-sm text-stone-mid mb-4">
                For conscious individuals who want a meaningful, direct relationship with Amazon forest guardians and the lands they protect.
              </p>
              <span className="text-2xl font-heading font-black text-forest-deep mb-1">
                From $1,000 / year in Biocultural Jaguar Credits
              </span>
              <span className="font-body text-sm text-stone-mid mb-8">
                (Or equivalent in-kind contribution — subject to agreement with the Working Group)
              </span>

              <ul className="flex flex-col gap-3 mb-10 flex-1">
                {INDIVIDUAL_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-forest-light flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-stone-dark">{item}</span>
                  </li>
                ))}
              </ul>

              <Button href="/join?tier=individual" className="w-full text-center">
                Express Interest as Individual &rarr;
              </Button>
            </MotionDiv>

            {/* Institutional (featured) */}
            <MotionDiv
              {...itemProps}
              className="bg-forest-deep p-10 rounded text-white ring-2 ring-forest-light flex flex-col"
            >
              <span className="font-body font-bold text-xs uppercase tracking-[2px] text-forest-light mb-2">
                Institutional Member
              </span>
              <p className="font-body text-sm text-white/80 mb-4">
                For mission-aligned companies, foundations, and organizations integrating verified biocultural impact into their climate and biodiversity strategies.
              </p>
              <span className="text-2xl font-heading font-black text-white mb-1">
                From $5,000 / year in Biocultural Jaguar Credits
              </span>

              <ul className="flex flex-col gap-3 mb-10 flex-1">
                {INSTITUTIONAL_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-forest-light flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-white/90">{item}</span>
                  </li>
                ))}
              </ul>

              <Button href="/join?tier=institutional" className="w-full text-center">
                Express Interest as Institution &rarr;
              </Button>
            </MotionDiv>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}
