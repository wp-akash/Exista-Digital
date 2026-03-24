import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services/services-hero"
import { ServicesList } from "@/components/services/services-list"
import { ServicesPricing } from "@/components/services/services-pricing"
import { ServicesFAQ } from "@/components/services/services-faq"
import { CTASection } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "Services | Exista Digital",
  description: "Explore our comprehensive digital marketing services including SEO, Social Media Marketing, Web Development, and more.",
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServicesList />
        <ServicesPricing />
        <ServicesFAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
