import { Metadata } from "next"
import { PortfolioHero } from "@/components/portfolio/portfolio-hero"
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid"
import { PortfolioClients } from "@/components/portfolio/portfolio-clients"
import { CTASection } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "Portfolio | Exista Digital",
  description: "Explore our portfolio of successful digital marketing projects. See how we've helped businesses grow their online presence.",
}

export default function PortfolioPage() {
  return (
    <>
      <main>
        <PortfolioHero />
        <PortfolioGrid />
        <PortfolioClients />
        <CTASection />
      </main>
    </>
  )
}
