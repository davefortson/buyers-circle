import Hero from '@/components/sections/Hero'
import WhatIsAtStake from '@/components/sections/WhatIsAtStake'
import BioculturalCredits from '@/components/sections/BioculturalCredits'
import TheBuyersCircle from '@/components/sections/TheBuyersCircle'
import MembershipTiers from '@/components/sections/MembershipTiers'
import Coalition from '@/components/sections/Coalition'

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIsAtStake />
      <BioculturalCredits />
      <TheBuyersCircle />
      <MembershipTiers />
      <Coalition />
    </>
  )
}
