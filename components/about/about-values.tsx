"use client"

import { motion } from "framer-motion"
import { Heart, Target, Lightbulb, Shield, Users, Rocket } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Client-Centric",
    description: "Your success is our success. We put our clients at the heart of everything we do.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "We focus on measurable outcomes that impact your bottom line.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We stay ahead of trends and embrace new technologies to keep you competitive.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We believe in transparent communication and ethical practices.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work as an extension of your team, fostering true partnership.",
  },
  {
    icon: Rocket,
    title: "Excellence",
    description: "We strive for excellence in every project, no matter the size.",
  },
]

export function AboutValues() {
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
          <span className="text-sm font-medium text-black bg-primary/10 px-3 py-2 rounded-full mb-1 inline-block">Our Values</span>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            The principles that guide us
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            These core values shape our culture and define how we work with our clients and each other.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 bg-card rounded-2xl border border-border card-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-primary-foreground mb-4 shadow-lg shadow-primary/25">
                <value.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
