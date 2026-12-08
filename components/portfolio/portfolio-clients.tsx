"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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
  {
    name: "J & H Holdings Ltd.",
    logo: "/logo/24.jandhholdings-limited-logo.png",
  },
  { name: "Aran Properties", logo: "/logo/25.Aran-Properties-logo.jpg" },
  { name: "Aesthetic Events", logo: "/logo/aesthetic_events.jpg" },
  { name: "BD Patient Care", logo: "/logo/bd_patientcare.jpg" },
  { name: "CDB Contracting LLC", logo: "/logo/cdbblack.png" },
  { name: "Jameela Homes Spa FZE", logo: "/logo/jameela.png" },
  { name: "Moonflower Tailoring", logo: "/logo/moonflowertailoring.png" },
  { name: "Splash Salon", logo: "/logo/splash-men-salon-logo.jpeg" },
];

const midpoint = Math.ceil(clients.length / 2);
const topRowClients = clients.slice(0, midpoint);
const bottomRowClients = clients.slice(midpoint);

function MarqueeRow({
  items,
  direction = "left",
  duration = 35,
}: {
  items: typeof clients;
  direction?: "left" | "right";
  duration?: number;
}) {
  const startX = direction === "left" ? "0%" : "-50%";
  const endX = direction === "left" ? "-50%" : "0%";

  return (
    <div className="group relative flex overflow-hidden">
      <motion.div
        className="flex w-max shrink-0 gap-4 sm:gap-6 group-hover:[animation-play-state:paused]"
        initial={{ x: startX }}
        animate={{ x: endX }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
        }}
      >
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex shrink-0 gap-4 sm:gap-6">
            {items.map((client, idx) => (
              <div
                key={`${dupIndex}-${client.name}-${idx}`}
                className="flex h-28 w-40 sm:w-48 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="relative h-16 w-28 sm:w-32">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="(max-width: 640px) 112px, 128px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function PortfolioClients() {
  return (
    <section className="py-24 section-muted overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-2 text-sm font-medium text-black dark:text-white">
            Trusted By
          </span>

          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Brands that trust us
          </p>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            We&apos;ve had the privilege of working with amazing brands across
            various industries.
          </p>
        </motion.div>

        {/* Two-Row Opposite Infinite Marquee */}
        <div className="relative mt-16 space-y-5">
          {/* Left & Right Edge Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-background to-transparent" />

          {/* Row 1: Left to Right */}
          <MarqueeRow items={topRowClients} direction="right" duration={32} />

          {/* Row 2: Right to Left */}
          <MarqueeRow items={bottomRowClients} direction="left" duration={36} />
        </div>
      </div>
    </section>
  );
}
