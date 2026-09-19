"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, Search, Share2, FileText, ShoppingCart, PenTool, Megaphone, Building } from "lucide-react"

const services = [
  {
    icon: PenTool,
    title: "Branding & Design",
    description: "Create a memorable brand identity that resonates with your audience.",
    features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Print Design"],
  },
  {
    icon: Megaphone,
    title: "Meta Ads Marketing",
    description: "Reach the right audience and turn attention into real results with strategic Meta Ads across Facebook and Instagram.",
    features: ["Facebook Ads Management", "Instagram Ads Management", "Lead Generation Campaigns", "Conversion & Sales Campaigns"],
  },
  {
    icon: Globe,
    title: "Google Ads Marketing",
    description: "Maximize your ROI with targeted Google Ads campaigns that drive traffic and conversions.",
    features: ["Search Ads Management", "Display Ads Management", "Video Ads Management", "Shopping Ads Management", "Keyword & Audience Strategy", "Ad Copy & Creative Development"],
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Build your brand presence and engage with your audience effectively.",
    features: ["Content Strategy", "Community Management", "Paid Ads", "Analytics"],
  },
  {
    icon: Building,
    title: "Real Estate Marketing",
    description: "Turn property projects into qualified leads and sales with a marketing system built specifically for real estate developers.",
    features: ["Lead Generation", "Project Branding", "Social Media", "Landing Pages"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Marketing",
    description: "Drive sales and growth for your online store with proven strategies.",
    features: ["Product SEO", "PPC Campaigns", "Email Marketing", "CRO"],
  },
]

export function ServicesPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <h2 className="text-sm mb-2 font-medium text-black bg-primary/10 px-3 py-2 rounded-full inline-block">Our Services</h2>
            <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
              Explore our core expertise
            </p>
            <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              Comprehensive Digital Marketing Services: Website Development, Social Media Marketing (SMM), SEO, and Content Creation.
            </p>
          </div>
          <Button asChild variant="outline" className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground shrink-0 transition-colors">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:shadow-lg overflow-hidden"
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-3 py-1 rounded-full bg-primary/5 text-primary border border-primary/10"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
