"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@existadigital.com",
    link: "mailto:contact@existadigital.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "01816221339",
    link: "tel:+8801816221339",
  },
  {
    icon: MapPin,
    title: "Address",
    value: `House no. 8, 2nd Floor, Mohammadia Housing main road, Mohammadpur, Dhaka – 1207`,
    link: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "10:00 AM - 6:00 PM",
    link: null,
  },
]

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/exista.digital" },
  // { name: "Twitter", icon: Twitter, href: "https://twitter.com/existadigital" },
  // { name: "Instagram", icon: Instagram, href: "https://instagram.com/existadigital" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/exista-digital/" },
]

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="lg:pl-8"
    >
      <h2 className="text-2xl font-bold text-foreground mb-2">Contact Information</h2>
      <p className="text-muted-foreground mb-8">
        Reach out to us through any of these channels. We&apos;re here to help!
      </p>

      <div className="space-y-6">
        {contactDetails.map((item) => (
          <div key={item.title} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border card-shadow">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <item.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{item.title}</div>
              {item.link ? (
                <a href={item.link}
                  className="text-foreground font-medium hover:text-primary transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <div className="text-foreground font-medium">{item.value}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="mt-12">
        <h3 className="text-lg font-semibold text-foreground mb-4">Follow Us</h3>
        <div className="flex gap-4">
          {socialLinks.map((social) => (
            <a target="_blank"
              key={social.name}
              href={social.href}
              className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors card-shadow"
              aria-label={social.name}
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      {/* Map placeholder */}
      {/* <div className="mt-12">
        <h3 className="text-lg font-semibold text-foreground mb-4">Our Location</h3>
        <div className="aspect-video rounded-2xl bg-card border border-border overflow-hidden card-shadow">
          <div className="w-full h-full bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Interactive map coming soon</p>
            </div>
          </div>
        </div>
      </div> */}
    </motion.div>
  )
}
