"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Mithai",
    role: "Head of Business",
    content: "Exista Digital really understood our brand and audience. Their content and ad strategy helped us get consistent engagement and real customer responses. The communication was smooth and results-driven",
    rating: 5,
  },
  {
    name: "Shirtex",
    role: "Founder, GlobalRetail",
    content: "We saw a clear improvement in reach and sales after working with Exista Digital. Their campaign planning was sharp, well-timed, and focused on actual conversions, not just views.",
    rating: 5,
  },
  {
    name: "Sadakalo",
    role: "Founder, Creative Studios",
    content: "What we liked most was their clarity and execution. Exista Digital didn’t overpromise. They planned properly, tested creatives, and delivered steady growth for our brand.",
    rating: 5,
  },
  {
    name: "Daily Shopping",
    role: "Founder, Creative Studios",
    content: "Our online performance improved significantly after partnering with Exista Digital. Their data-driven approach and constant optimization made a real difference.",
    rating: 5,
  },
  {
    name: "Anzara",
    role: "Founder, Creative Studios",
    content: "Exista Digital helped us structure our digital marketing the right way. Their strategy gave us better visibility and stronger brand positioning across platforms",
    rating: 5,
  },
  {
    name: "The ICT Hub",
    role: "Founder, Creative Studios",
    content: "Working with Exista Digital felt like working with an in-house team. They understood our objectives clearly and translated them into effective digital campaigns.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Testimonials</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            What our clients say
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 bg-card rounded-2xl border border-border card-shadow hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
