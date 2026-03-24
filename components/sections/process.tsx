"use client"

import { motion } from "framer-motion"
import { Compass, Palette, Rocket, BarChart } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Discovery & Strategy",
    description: "We analyze your business, competitors, and target audience to create a winning strategy.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design & Development",
    description: "Our creative team brings your vision to life with stunning designs and robust development.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch & Execute",
    description: "We launch your campaigns and continuously optimize for maximum performance.",
  },
  {
    number: "04",
    icon: BarChart,
    title: "Analyze & Grow",
    description: "Data-driven insights help us scale what works and improve what doesn't.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 section-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Our Process</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            How we deliver results
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            A proven methodology that transforms your digital presence and drives measurable growth.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px bg-primary/20" />
              )}
              
              <div className="relative z-10 text-center p-6 bg-card rounded-2xl border border-border card-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4 shadow-lg shadow-primary/25">
                  <span className="text-2xl font-bold">{step.number}</span>
                </div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-4">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
