'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Users, FileCheck } from 'lucide-react'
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

const CARDS = [
  {
    icon: Shield,
    title: 'Jaguar-Verified Habitat',
    body: 'Credit issuance is anchored to a composite ecological index that includes jaguar presence and movement, habitat quality, and species health across the Sharamentsa territory. Where the jaguar thrives, the ecosystem functions.',
  },
  {
    icon: Users,
    title: 'Community-Defined Indicators',
    body: 'The Achuar community of Sharamentsa co-designed the monitoring indicators used to issue credits. Stewardship plans, territorial defense activities, and cultural health markers are all community-authored — not imposed by outside verification bodies.',
  },
  {
    icon: FileCheck,
    title: 'Transparent, Traceable Issuance',
    body: 'Credits are issued through Regen Network\u2019s public ledger, with methodology documentation, monitoring data, and community evidence publicly available. Buyers receive retirement certificates and full provenance documentation.',
  },
] as const

const STATS = [
  { value: '6,238', label: 'credits issued in the first issuance from the Sharamentsa project.' },
  { value: '$24.34', label: 'per credit \u2014 representing verified annual stewardship activity across 10,000 hectares.' },
  { value: 'Phase 1', label: 'of a four-phase expansion toward 30 million hectares of protected, connected Amazonian territory.' },
] as const

export default function BioculturalCredits() {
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
          <MotionDiv {...itemProps} className="mb-12">
            <SectionLabel className="mb-4 block">The Instrument</SectionLabel>
            <h2 className="font-heading font-black text-4xl text-forest-deep mb-4">
              A new category of verified impact — beyond carbon, beyond biodiversity.
            </h2>
            <p className="font-body text-stone-mid text-base leading-relaxed max-w-2xl">
              Biocultural Jaguar Credits are verified units of Indigenous-led forest stewardship. They are not carbon offsets. They are not conventional biodiversity credits. They measure something harder to fake and more durable than either: the ongoing, active health of a living territory — ecological, cultural, and social — as defined and monitored by the community that calls it home.
            </p>
          </MotionDiv>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {CARDS.map((card) => {
              const Icon = card.icon
              return (
                <MotionDiv
                  key={card.title}
                  {...itemProps}
                  className="bg-forest-pale p-8 rounded border-l-4 border-forest-light"
                >
                  <Icon className="h-8 w-8 text-forest-light mb-4" />
                  <h3 className="font-heading font-bold text-lg text-forest-deep mb-2">
                    {card.title}
                  </h3>
                  <p className="font-body text-stone-mid text-sm leading-relaxed">
                    {card.body}
                  </p>
                </MotionDiv>
              )
            })}
          </div>

          {/* Callout stats block */}
          <MotionDiv
            {...itemProps}
            className="bg-earth-amber-bg border-l-4 border-earth-amber p-8 rounded mb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <span className="block text-3xl font-heading font-black text-forest-deep">
                    {stat.value}
                  </span>
                  <span className="font-body text-sm text-stone-mid">{stat.label}</span>
                </div>
              ))}
            </div>
          </MotionDiv>

          {/* Methodology link */}
          <MotionDiv {...itemProps}>
            <Link
              href="/credits"
              className="inline-block font-body text-forest-light hover:underline text-sm"
            >
              Go deeper on the methodology &rarr;
            </Link>
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  )
}
