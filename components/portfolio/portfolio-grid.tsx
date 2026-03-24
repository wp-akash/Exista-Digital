"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp } from "lucide-react"

const categories = ["All", "Web Development", "SEO", "Social Media", "E-commerce", "Branding"]

const projects = [
  {
    id: 1,
    title: "TechStart E-commerce",
    category: "E-commerce",
    description: "Complete e-commerce redesign with 250% increase in conversions",
    results: "+250% Conversions",
    tags: ["E-commerce", "UX Design", "SEO"],
  },
  {
    id: 2,
    title: "GlobalRetail SEO",
    category: "SEO",
    description: "SEO campaign that achieved first page rankings for 50+ keywords",
    results: "+180% Organic Traffic",
    tags: ["SEO", "Content Marketing", "Analytics"],
  },
  {
    id: 3,
    title: "Creative Studios Branding",
    category: "Branding",
    description: "Complete brand identity redesign for a creative agency",
    results: "Brand Recognition +120%",
    tags: ["Branding", "Logo Design", "Visual Identity"],
  },
  {
    id: 4,
    title: "HealthTech App",
    category: "Web Development",
    description: "Healthcare platform with appointment booking and patient portal",
    results: "+300% User Engagement",
    tags: ["Web Development", "UX/UI", "Healthcare"],
  },
  {
    id: 5,
    title: "Fashion Brand Social",
    category: "Social Media",
    description: "Social media strategy that grew followers by 500% in 6 months",
    results: "+500% Followers",
    tags: ["Social Media", "Content Creation", "Influencer"],
  },
  {
    id: 6,
    title: "FinTech Landing Page",
    category: "Web Development",
    description: "High-converting landing page for a fintech startup",
    results: "+45% Conversion Rate",
    tags: ["Web Development", "Landing Page", "CRO"],
  },
  {
    id: 7,
    title: "Restaurant Chain SEO",
    category: "SEO",
    description: "Local SEO campaign for 25+ restaurant locations",
    results: "+200% Local Visibility",
    tags: ["Local SEO", "Google My Business", "Reviews"],
  },
  {
    id: 8,
    title: "SaaS Product Launch",
    category: "Social Media",
    description: "Product launch campaign across multiple social platforms",
    results: "10K+ Signups in Week 1",
    tags: ["Social Media", "Product Launch", "PPC"],
  },
  {
    id: 9,
    title: "Luxury Brand Identity",
    category: "Branding",
    description: "Premium brand positioning for a luxury goods company",
    results: "+80% Brand Value",
    tags: ["Branding", "Strategy", "Premium"],
  },
]

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  )

  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "border-border hover:border-primary/30 hover:text-primary"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-300 card-shadow hover:shadow-lg"
              >
                {/* Project image placeholder with gradient */}
                <div className="aspect-video bg-primary p-6 flex items-end relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/70" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="relative flex items-center gap-2 text-primary-foreground">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">{project.results}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs text-primary font-medium uppercase tracking-wider">
                        {project.category}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <button className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-primary/5 text-primary border border-primary/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
