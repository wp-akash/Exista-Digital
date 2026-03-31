import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero"
import { FeaturesSection } from "@/components/sections/features"
import { ServicesPreview } from "@/components/sections/services-preview"
import { ProcessSection } from "@/components/sections/process"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { CTASection } from "@/components/sections/cta"
import { ServicesFAQ } from "@/components/services/services-faq"
import PromoVideo from "@/components/sections/PromoVideo"
import { PortfolioClients } from "@/components/portfolio/portfolio-clients"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PromoVideo/>
        <FeaturesSection />
        <ServicesPreview />
        <ProcessSection />
        <TestimonialsSection />
        <ServicesFAQ/>
        <PortfolioClients/>
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
