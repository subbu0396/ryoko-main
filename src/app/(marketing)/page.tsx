import { HeroSection } from "@/components/landing/hero-section"
import { BenefitCards } from "@/components/landing/benefit-cards"
import { MarqueeStrip } from "@/components/landing/marquee-strip"
import { BentoFeatureGrid } from "@/components/landing/bento-feature-grid"
import { HowItWorks } from "@/components/landing/how-it-works"
import { CTASection } from "@/components/landing/cta-section"

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <BenefitCards />
      <MarqueeStrip />
      <BentoFeatureGrid />
      <HowItWorks />
      <CTASection />
    </>
  )
}
