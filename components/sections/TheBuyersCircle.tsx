'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function TheBuyersCircle() {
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
    <section ref={ref} className="bg-forest-deep py-24 px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left column -- text */}
        <Wrapper {...motionProps}>
          <SectionLabel className="text-forest-light mb-4 block">
            The Circle
          </SectionLabel>

          <h2 className="font-heading font-black text-4xl text-white mb-8">
            Not a transaction. A relationship with a 30-year horizon.
          </h2>

          <p className="font-body text-white/80 text-base leading-relaxed mb-4">
            The Buyers Circle is a structured commitment by a select group of organizations and individuals to provide sustained, long-term financial demand for Biocultural Jaguar Credits — beginning with the Sharamentsa community and expanding as new communities enter the program.
          </p>
          <p className="font-body text-white/80 text-base leading-relaxed mb-4">
            Members are not passive purchasers. They participate in quarterly briefings with community representatives, receive direct reporting on territorial and cultural outcomes, and — at the institutional level — contribute to shaping how biocultural credits are understood and valued globally.
          </p>
          <p className="font-body text-white/80 text-base leading-relaxed mb-4">
            The Circle is stewarded by the communities themselves, supported by a working group of aligned organizations: Fundaci&oacute;n Pachamama, Amazon Sacred Headwaters Alliance, Pachamama Alliance, Regen Network, Stoknes Futures, Rhea, and C-minds/IDB-Labs.
          </p>
          <p className="font-body text-white/80 text-base leading-relaxed">
            Membership is not open to all. It opens a conversation — a brief values alignment process — to ensure every member brings genuine commitment to Indigenous self-determination and long-term stewardship.
          </p>
        </Wrapper>

        {/* Right column -- placeholder illustration */}
        <Wrapper {...motionProps}>
          <div className="aspect-square border-2 border-forest-light/30 rounded-lg flex items-center justify-center">
            <span className="text-forest-light/50 italic font-body">
              Circle illustration
            </span>
          </div>
        </Wrapper>
      </div>
    </section>
  )
}
