"use client"

import { motion } from "framer-motion"

export function AboutStory() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Our Story</h2>
            <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Building digital success since 2021
            </p>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Exista Digital was founded with a simple mission: to help businesses of all sizes 
                succeed in the ever-evolving digital landscape. What started as a small team of 
                passionate marketers has grown into a full-service digital agency with a global reach.
              </p>
              <p>
                Over the years, we&apos;ve had the privilege of working with hundreds of businesses across 
                various industries, from startups to Fortune 500 companies. Our journey has been marked 
                by continuous learning, adaptation, and a relentless focus on delivering results.
              </p>
              <p>
                Today, we stand as a testament to the power of digital marketing done right. Our team 
                combines creativity, data-driven strategies, and cutting-edge technology to help our 
                clients achieve their goals and exceed their expectations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-card border border-border p-8 flex items-center justify-center card-shadow">
              <div className="text-center">
                <div className="text-8xl font-bold gradient-text">5+</div>
                <div className="mt-4 text-xl text-muted-foreground">Years of Excellence</div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
