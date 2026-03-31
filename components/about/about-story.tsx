"use client"

import { motion } from "framer-motion"
import Link from "next/link"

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
            {/* <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Our Story</h2> */}
            <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
               Smart, Result Driven Marketing Solutions By Exista Digital.
            </p>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
               <b>Diverse & Skilled Team:</b> Our team brings together varied expertise and perspectives to address all your marketing needs effectively.
              </p>
              <p>
                <b>Creative & Personalized Solutions:</b> Every strategy is tailored to your business goals, ensuring relevance and impact.
              </p>
              <p>
                <b>Audience-Centric Approach:</b> We design campaigns that connect with the right audience and build meaningful engagement.
              </p>
              <p>
                <b>Results-Driven Approach:</b> Our focus is on measurable outcomes that support growth and long-term success.
              </p>
              <p>
                <b>Continuous Learning:</b> We stay updated with the latest tools, trends, and platform changes to keep your marketing competitive.
              </p>
              <p>
                <b>Future-Focused Execution:</b> Our strategies are designed not just for today, but to help your brand grow sustainably over time.
              </p>
              <Link target="_blank" href="https://cdn.jsdelivr.net/gh/wp-akash/Exista-Promo-Video@main/Exista_Brochure.pdf" className="inline-block mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">  Company Profile</Link>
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
