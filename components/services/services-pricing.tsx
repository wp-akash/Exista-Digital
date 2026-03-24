"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Star } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started with digital marketing.",
    price: "$999",
    period: "/month",
    features: [
      "Social Media Management (2 platforms)",
      "Basic SEO Setup",
      "Monthly Content Calendar",
      "Basic Analytics Reports",
      "Email Support",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    description: "Ideal for businesses looking to scale their digital presence.",
    price: "$2,499",
    period: "/month",
    features: [
      "Social Media Management (4 platforms)",
      "Advanced SEO Strategy",
      "Content Marketing (8 posts/month)",
      "PPC Campaign Management",
      "Weekly Analytics Reports",
      "Dedicated Account Manager",
      "Priority Support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Comprehensive solution for large-scale digital transformation.",
    price: "Custom",
    period: "",
    features: [
      "Full-Service Digital Marketing",
      "Custom Strategy Development",
      "Unlimited Content Creation",
      "Multi-Channel PPC Management",
      "Real-Time Analytics Dashboard",
      "Dedicated Team",
      "24/7 Support",
      "Quarterly Strategy Reviews",
    ],
    highlighted: false,
  },
]

export function ServicesPricing() {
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
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Pricing</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Choose your growth plan
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Transparent pricing with no hidden fees. All plans include monthly reporting and strategy consultations.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.highlighted
                  ? "bg-card border-primary shadow-xl shadow-primary/10"
                  : "bg-card border-border card-shadow"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-lg shadow-primary/25">
                  <Star className="h-3 w-3" />
                  Most Popular
                </div>
              )}

              <div className="text-center">
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`mt-8 w-full ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
                    : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                }`}
              >
                <Link href="/contact">Get Started</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
