import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { TrustSection } from '@/components/sections/TrustSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { ProductVisualization } from '@/components/sections/ProductVisualization'
import { HowItWorksSection } from '@/components/sections/HowItWorksSection'
import { UseCasesSection } from '@/components/sections/UseCasesSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTASection } from '@/components/sections/CTASection'
import { CursorGlow } from '@/components/shared/CursorGlow'

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <FeaturesSection />
        <ProductVisualization />
        <HowItWorksSection />
        <UseCasesSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
