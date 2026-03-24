"use client"

import { motion } from "framer-motion"
import { CheckCircle, Zap, Target, Lightbulb, TrendingUp, Users } from "lucide-react"

const features = [
  {
    icon: CheckCircle,
    title: "Perfection in Execution",
    description: "We deliver pixel-perfect results with meticulous attention to detail in every project we undertake.",
  },
  {
    icon: Target,
    title: "Unbeatable Strategy",
    description: "Data-driven strategies tailored to your unique business goals and target audience.",
  },
  {
    icon: Lightbulb,
    title: "Unique & Creative Design",
    description: "Stand out with innovative designs that capture attention and drive engagement.",
  },
  {
    icon: TrendingUp,
    title: "Exemplary Results",
    description: "Proven track record of delivering measurable growth and ROI for our clients.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Quick delivery without compromising on quality, keeping your business ahead of the curve.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "Round-the-clock support from our expert team to ensure your success.",
  },
]

export function FeaturesSection() {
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
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Why Choose Us</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Get the best marketing plan for every step of your business
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            We understand that every business is unique, which is why we take a personalized approach 
            to provide you with the best possible results.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
