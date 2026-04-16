"use client"

import { useState, useRef } from "react" // useRef যোগ করা হয়েছে
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, CheckCircle, Loader2 } from "lucide-react" // Loader যোগ করা হয়েছে
import emailjs from "@emailjs/browser"

const services = [
  "Google Ads Marketing",
  "Facebook Ads Marketing",
  "Web Development",
  "SEO",
  "Content Marketing",
  "PPC Advertising",
  "E-commerce",
  "Branding",
  "Other",
]

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null) // ফর্মের রেফারেন্স
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false) // লোডিং স্টেট
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // EmailJS এর মাধ্যমে ইমেইল পাঠানো
    try {
      await emailjs.sendForm(
        'service_4j282ca',    // EmailJS থেকে প্রাপ্ত Service ID, Template ID ,Public Key
        'template_h3r237g',   // EmailJS থেকে প্রাপ্ত Template ID
        formRef.current!,
        'B7_TcpDt9K_4ir9aE'     // EmailJS থেকে প্রাপ্ত Public Key
      )
      setIsSubmitted(true)
    } catch (error) {
      console.error("Failed to send email:", error)
      alert("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center p-12 bg-card rounded-3xl border border-border text-center card-shadow"
      >
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/25">
          <CheckCircle className="h-8 w-8 text-primary-foreground" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Thank you!</h3>
        <p className="mt-2 text-muted-foreground">
          We&apos;ve received your message and will get back to you within 24 hours.
        </p>
        <Button
          onClick={() => {
            setIsSubmitted(false)
            setSelectedServices([])
          }}
          variant="outline"
          className="mt-6 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Send another message
        </Button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-3xl border border-border p-8 card-shadow"
    >
      <h2 className="text-2xl font-bold text-foreground mb-2">Send us a message</h2>
      <p className="text-muted-foreground mb-8">
        Fill out the form below and we&apos;ll get back to you as soon as possible.
      </p>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
              First Name
            </label>
            <Input
              id="firstName"
              name="first_name" // EmailJS template এর সাথে মিল রাখতে name যোগ করুন
              placeholder="John"
              required
              className="bg-secondary border-border focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
              Last Name
            </label>
            <Input
              id="lastName"
              name="last_name"
              placeholder="Doe"
              required
              className="bg-secondary border-border focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email Address
          </label>
          <Input
            id="email"
            name="user_email"
            type="email"
            placeholder="john@example.com"
            required
            className="bg-secondary border-border focus:border-primary"
          />
        </div>
<div className="grid sm:grid-cols-2 gap-4">
  <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            Phone Number
          </label>
          <Input
            id="phone"
            name="phone_number"
            required
            placeholder="Your Phone Number"
            className="bg-secondary border-border focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
            Company Name
          </label>
          <Input
            id="company"
            name="company_name"
            placeholder="Your Company"
            className="bg-secondary border-border focus:border-primary"
          />
        </div>
        
</div>
        {/* Selected Services কে ইমেইলে পাঠানোর জন্য একটি হিডেন ইনপুট */}
        <input type="hidden" name="selected_services" value={selectedServices.join(", ")} />

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Services Interested In
          </label>
          <div className="flex flex-wrap gap-2">
            {services.map((service) => (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedServices.includes(service)
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-secondary text-muted-foreground hover:text-primary hover:border-primary/30 border border-transparent"
                }`}
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Your Message
          </label>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell us about your project..."
            rows={5}
            required
            className="bg-secondary border-border focus:border-primary resize-none"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
        >
          {isLoading ? (
            <>
              Sending...
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            </>
          ) : (
            <>
              Send Message
              <Send className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </form>
    </motion.div>
  )
}