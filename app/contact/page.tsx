import { Metadata } from "next"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"

export const metadata: Metadata = {
  title: "Contact Us | Exista Digital",
  description: "Get in touch with Exista Digital. Let's discuss how we can help grow your business with our digital marketing solutions.",
}

export default function ContactPage() {
  return (
    <>
      <main>
        <ContactHero />
        <div className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
