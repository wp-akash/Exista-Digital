"use client"

import { motion } from "framer-motion"
import { Sparkles, Target, TrendingUp, Zap } from "lucide-react"
import { Service } from "@/lib/services-data"

interface ServiceDetailBenefitsProps {
  service: Service
}

const benefitIcons = [Sparkles, Target, TrendingUp, Zap]

export function ServiceDetailBenefits({ service }: ServiceDetailBenefitsProps) {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Benefits of Our {service.shortTitle} Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Partner with us and experience the difference that expertise and dedication can make.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {service.benefits.map((benefit, index) => {
            const Icon = benefitIcons[index % benefitIcons.length]
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 bg-card rounded-3xl border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:shadow-lg overflow-hidden"
              >
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl transform translate-x-16 -translate-y-16 group-hover:bg-primary/10 transition-colors" />
                
                <div className="relative">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
