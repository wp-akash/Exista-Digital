"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const clients = [
  { name: "Mithai", logo: "/logo/mithai_logo.png" },
  { name: "Shirtex", logo: "/logo/Shirtex.png" },
  { name: "Sadakalo", logo: "/logo/Sadakalo.png" },
  { name: "Daily Shopping", logo: "/logo/ds-logo.png" },
  { name: "Anzara", logo: "/logo/anzara.png" },
  { name: "The ICT Hub", logo: "/logo/The-ICT-hub-logo.png" },
  { name: "Cotton Club", logo: "/logo/cottonclubiconlogo.png" },
  { name: "Khabar Dabar Catering", logo: "/logo/KDC-Logo.png" },
  { name: "Manzar Properties Ltd", logo: "/logo/manzar.png" },
  { name: "Panshi Hotel & Resort", logo: "/logo/panshiresort.png" },
  { name: "Rong Roop", logo: "/logo/rongroop.png" },
  { name: "Unicert Global", logo: "/logo/unicertglobal.png" },
  { name: "ZSK Solution", logo: "/logo/zsksolution.png" },
  { name: "J & H Holdings Ltd.", logo: "/logo/24.jandhholdings-limited-logo.png" },
  { name: "Aran Properties", logo: "/logo/25.Aran-Properties-logo.jpg" },
  { name: "Aesthetic Events", logo: "/logo/aesthetic_events.jpg" },
  { name: "BD Patient Care", logo: "/logo/bd_patientcare.jpg" },
  { name: "CDB Contracting LLC", logo: "/logo/cdbblack.png" },
  { name: "Jameela Homes Spa FZE", logo: "/logo/jameela.png" },
  { name: "Moonflower Tailoring", logo: "/logo/moonflowertailoring.png" },
  { name: "Splash Salon", logo: "/logo/splash-men-salon-logo.jpeg" },
]

export function PortfolioClients() {
  return (
    
<>
      {/* Section */}
      <section className="py-24 section-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-medium text-black bg-primary/10 px-3 py-2 rounded-full mb-1 inline-block">
              Trusted By
            </span>

            <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Brands that trust us
            </p>

            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              We&apos;ve had the privilege of working with amazing brands across various industries.
            </p>
          </motion.div>

          {/* Clients Grid */}
          
            {/* Clients Slider */}
<div className="logo-slider mt-16">
  <div className="logo-track">
    {clients.concat(clients).map((client, index) => (
      <div
        key={index}
        className="logo-item flex items-center justify-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm"
      >
        <div className="relative w-20 h-20">
          <Image
            src={client.logo}
            alt={client.name}
            fill
            className="object-contain"
          />
        </div>
      </div>
    ))}
  </div>
</div>
          

        </div>
      </section>
</>
    
  )
}