import { Metadata } from "next"
// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutStory } from "@/components/about/about-story"
import { AboutValues } from "@/components/about/about-values"
import { AboutTeam } from "@/components/about/about-team"
import { AboutStats } from "@/components/about/about-stats"
// import { CTASection } from "@/components/sections/cta"
import { Digital_world } from "@/components/about/Digital_world"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { PortfolioClients } from "@/components/portfolio/portfolio-clients"

export const metadata: Metadata = {
  title: "About Us | Exista Digital",
  description: "Learn about Exista Digital - your trusted partner in digital marketing. Discover our story, values, and the team behind our success.",
}

export default function AboutPage() {
  return (
    <>
      {/* <Header /> */}
      <main>
        <AboutHero />
        <AboutStory />
        <Digital_world/>
        <AboutValues />
        <AboutStats />
        <TestimonialsSection/>
        <AboutTeam />
        <PortfolioClients/>
        {/* <CTASection /> */}
      </main>
      {/* <Footer /> */}
    </>
  )
}
