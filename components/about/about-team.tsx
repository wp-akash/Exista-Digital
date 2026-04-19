"use client"

import { motion } from "framer-motion"
import { Linkedin, Twitter } from "lucide-react"

const team = [
  {
    name: "Jesika Reha",
    role: "Chairmen",
    bio: "Visionary strategist with 10+ years of experience leading global brand initiatives.",
    initials: "JR",
  },
  {
    name: "Muzahidul Islam",
    role: "Managing Director",
    bio: "Bridging technical innovation and business growth to deliver high-performance solutions.",
    initials: "MI",
  },
  {
    name: "Zubaer Ahammed",
    role: "Director",
    bio: "Expert in brand storytelling and crafting narratives that drive deep audience engagement.",
    initials: "ZA",
  },
  {
    name: "Imran khan Dhrubo",
    role: "Creative Director",
    bio: "Award-winning designer focused on building memorable and immersive brand experiences.",
    initials: "IKD",
  },
  {
    name: "MD Forhad Hossain",
    role: "Creative Director & Visualizer",
    bio: "Expert visualizer blending artistic innovation with strategic design to bring brand stories to life.",
    initials: "FH",
  },
  {
    name: "Tanvir An Nayem",
    role: "Social Media Lead",
    bio: "Strategic lead for high-impact social campaigns and data-driven community building.",
    initials: "TAN",
  }
]

export function AboutTeam() {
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
          <span className="text-sm font-medium text-black bg-primary/10 px-3 py-2 rounded-full mb-1 inline-block">Our Team</span>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
            Meet the experts behind your success
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            A diverse team of passionate professionals dedicated to delivering exceptional results.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold flex-shrink-0 shadow-lg shadow-primary/25">
                  {member.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  <div className="mt-4 flex gap-3">
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                      <Twitter className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
