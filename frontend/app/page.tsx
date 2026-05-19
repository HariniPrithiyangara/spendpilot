import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import FeatureHighlight from '@/components/FeatureHighlight'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import PricingTransparency from '@/components/PricingTransparency'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <FeatureHighlight />
        <PricingTransparency />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
