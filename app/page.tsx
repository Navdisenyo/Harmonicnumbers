import HeroSlider from "@/components/hero-slider"
import WhatWeDo from "@/components/what-we-do"
import Services from "@/components/services"
import WhoWeAre from "@/components/who-we-are"
import LeadGeneration from "@/components/lead-generation"
import Reviews from "@/components/reviews"
import Pricing from "@/components/pricing"
import Faq from "@/components/faq"

export default function Home() {
  return (
    <>
      <HeroSlider />
      <WhatWeDo />
      <Services />
      <WhoWeAre />
      <LeadGeneration />
      <Reviews />
      <Pricing />
      <Faq />
    </>
  )
}
