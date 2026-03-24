"use client"

import { motion } from "framer-motion"

export function ServicesHero() {
  return (
    <section className="relative pt-40 pb-25 overflow-hidden section-muted">
          {/* Background effects */}
          <div className="absolute inset-0 -z-10 hero-pattern">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl" />
          </div>
    
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-2 md:gap-8 gap-4"
            >
              <h1 className="text-4xl sm:text-4xl md:text-4xl font-bold tracking-tight text-foreground">
                Our <span className="gradient-text">Services</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Comprehensive digital marketing solutions tailored to your business needs. 
            From strategy to execution, we&apos;ve got you covered.
              </p>
            </motion.div>
          </div>
        </section>
  )
}
