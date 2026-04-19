"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "110+", label: "Projects Completed", description: "Across various industries" },
  { value: "100+", label: "Happy Clients", description: "And counting" },
  { value: "10+", label: "Team Members", description: "Expert professionals" },
  { value: "98%", label: "Client Retention", description: "Satisfaction guaranteed" },
]

export function AboutStats() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-black bg-primary/10 px-3 py-2 rounded-full mb-1 inline-block">Our Impact</span>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Numbers that speak for themselves
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 bg-card rounded-2xl border border-border text-center card-shadow hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</div>
              <div className="mt-2 text-lg font-semibold text-foreground">{stat.label}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
