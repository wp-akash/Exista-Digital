import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceDetailHero } from "@/components/services/service-detail-hero"
import { ServiceDetailFeatures } from "@/components/services/service-detail-features"
import { ServiceDetailProcess } from "@/components/services/service-detail-process"
import { ServiceDetailBenefits } from "@/components/services/service-detail-benefits"
import { ServiceDetailFAQ } from "@/components/services/service-detail-faq"
import { ServiceDetailCTA } from "@/components/services/service-detail-cta"
import { getServiceById, getAllServiceIds } from "@/lib/services-data"

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const ids = getAllServiceIds()
  return ids.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceById(slug)
  
  if (!service) {
    return {
      title: "Service Not Found | Exista Digital",
    }
  }

  return {
    title: `${service.title} | Exista Digital`,
    description: service.description,
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = getServiceById(slug)

  if (!service) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <ServiceDetailHero service={service} />
        <ServiceDetailFeatures service={service} />
        <ServiceDetailProcess service={service} />
        <ServiceDetailBenefits service={service} />
        <ServiceDetailFAQ service={service} />
        <ServiceDetailCTA service={service} />
      </main>
      <Footer />
    </>
  )
}
