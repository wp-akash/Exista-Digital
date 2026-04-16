"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden section-muted">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-8 md:p-12 bg-card rounded-3xl border border-border text-center card-shadow"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary border border-primary/20 mb-6">
            {/* <Sparkles className="h-4 w-4 text-primary" /> */}
            <span className="text-sm font-medium text-white">Ready to grow your business?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Let’s Create Something Exceptional
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Get innovative and creative solutions to turn your ideas into exceptional projects. 
            Let&apos;s work together to achieve your business goals.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 shadow-lg shadow-primary/25">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              <Link href="/contact">
                Start Your Project
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
