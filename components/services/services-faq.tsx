"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does it take to see results from digital marketing?",
    answer: "Results vary depending on the services and your industry. SEO typically shows significant results within 3-6 months, while PPC and social media advertising can show immediate results. We provide monthly reports so you can track progress throughout your campaign.",
  },
  {
    question: "What makes Exista Digital different from other agencies?",
    answer: "We take a personalized, data-driven approach to every project. Our team combines creativity with analytics to deliver measurable results. We also pride ourselves on transparent communication and treating your business goals as our own.",
  },
  {
    question: "Do you offer custom packages?",
    answer: "Absolutely! We understand that every business is unique. We can create a custom package tailored to your specific needs, goals, and budget. Contact us for a free consultation to discuss your requirements.",
  },
  {
    question: "How do you measure success?",
    answer: "We establish clear KPIs at the start of every campaign based on your goals. These may include website traffic, conversion rates, lead generation, ROI, social engagement, and more. We provide detailed monthly reports tracking all relevant metrics.",
  },
  {
    question: "What industries do you work with?",
    answer: "We work with businesses across various industries including e-commerce, healthcare, technology, real estate, professional services, and more. Our diverse experience allows us to bring fresh perspectives and proven strategies to any sector.",
  },
  {
    question: "How do I get started?",
    answer: "Getting started is easy! Simply contact us through our website or give us a call. We'll schedule a free consultation to understand your business, discuss your goals, and recommend the best strategy for your success.",
  },
]

export function ServicesFAQ() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-medium text-black bg-primary/10 px-3 py-2 rounded-full mb-1 inline-block">FAQ</span>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Frequently asked questions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30 card-shadow"
              >
                <AccordionTrigger className="text-left text-foreground hover:no-underline hover:text-primary py-4 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
