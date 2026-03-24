"use client"

import { motion } from "framer-motion"

const clients = [
  { name: "TechCorp", initials: "TC" },
  { name: "GlobalRetail", initials: "GR" },
  { name: "HealthFirst", initials: "HF" },
  { name: "FinanceHub", initials: "FH" },
  { name: "EcoSmart", initials: "ES" },
  { name: "MediaPro", initials: "MP" },
  { name: "FoodWorks", initials: "FW" },
  { name: "TravelMax", initials: "TM" },
]

export function PortfolioClients() {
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
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Trusted By</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Brands that trust us
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            We&apos;ve had the privilege of working with amazing brands across various industries.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:shadow-lg"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">
                {client.initials}
              </div>
              <span className="mt-4 text-sm font-medium text-muted-foreground">{client.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
