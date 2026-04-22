import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import PartnersSection from '@/components/PartnersSection'
import SolutionsSection from '@/components/SolutionsSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import ProgramsSection from '@/components/ProgramsSection'
import StatsSection from '@/components/StatsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import PricingSection from '@/components/PricingSection'
import FAQSection from '@/components/FAQSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <SolutionsSection />
      <HowItWorksSection />
      <ProgramsSection />
      <StatsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
