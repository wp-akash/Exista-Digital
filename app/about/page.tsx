import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutStory } from "@/components/about/about-story"
import { AboutValues } from "@/components/about/about-values"
import { AboutTeam } from "@/components/about/about-team"
import { AboutStats } from "@/components/about/about-stats"
import { CTASection } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "About Us | Exista Digital",
  description: "Learn about Exista Digital - your trusted partner in digital marketing. Discover our story, values, and the team behind our success.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutStats />
        <AboutTeam />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
