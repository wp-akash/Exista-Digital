"use client"

import { motion } from "framer-motion"
import { Compass, Palette, Rocket, BarChart, Zap, ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Discovery & Strategy",
    description: "We analyze your business, competitors, and target audience to create a winning strategy.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design & Development",
    description: "Our creative team brings your vision to life with stunning designs and robust development.",
    color: "from-purple-500 to-pink-500",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch & Execute",
    description: "We launch your campaigns and continuously optimize for maximum performance.",
    color: "from-orange-500 to-red-500",
  },
  {
    number: "04",
    icon: BarChart,
    title: "Analyze & Grow",
    description: "Data-driven insights help us scale what works and improve what doesn't.",
    color: "from-green-500 to-emerald-500",
  },
]

export function ProcessSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -20, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 40, 0],
            y: [0, 30, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Our Process</p>
            </div>
          </motion.div>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent tracking-tight">
            How we deliver results
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            A proven methodology that transforms your digital presence and drives measurable growth through strategic excellence.
          </p>
        </motion.div>

        {/* Desktop View - Hub and Spoke */}
        <div className="hidden lg:block relative h-[700px] w-full">
          {/* Center Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="relative">
              {/* Multi-layer glow effect */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(99, 102, 241, 0.3), 0 0 60px rgba(99, 102, 241, 0.2)",
                    "0 0 60px rgba(99, 102, 241, 0.5), 0 0 90px rgba(99, 102, 241, 0.3)",
                    "0 0 30px rgba(99, 102, 241, 0.3), 0 0 60px rgba(99, 102, 241, 0.2)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-8 rounded-full"
              />
              <motion.div
                animate={{
                  background: [
                    "conic-gradient(from 0deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.3), rgba(99, 102, 241, 0.3))",
                    "conic-gradient(from 180deg, rgba(99, 102, 241, 0.4), rgba(168, 85, 247, 0.4), rgba(99, 102, 241, 0.4))",
                    "conic-gradient(from 360deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.3), rgba(99, 102, 241, 0.3))",
                  ],
                }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute -inset-6 rounded-full opacity-40 blur-xl"
              />
              <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-primary via-purple-500 to-primary flex items-center justify-center border border-primary/40 shadow-2xl shadow-primary/60">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-transparent border-t-primary/60 border-r-primary/40"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <Zap className="w-12 h-12 text-white drop-shadow-lg" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* SVG Connection Lines with gradients */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.5)" />
                <stop offset="100%" stopColor="rgba(99, 102, 241, 0.1)" />
              </linearGradient>
              <linearGradient id="lineGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.5)" />
                <stop offset="100%" stopColor="rgba(99, 102, 241, 0.1)" />
              </linearGradient>
            </defs>
            {/* Top left line */}
            <motion.line
              x1="25%"
              y1="10%"
              x2="50%"
              y2="50%"
              stroke="url(#lineGradient1)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.5 }}
            />
            {/* Top right line */}
            <motion.line
              x1="75%"
              y1="10%"
              x2="50%"
              y2="50%"
              stroke="url(#lineGradient2)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.6 }}
            />
            {/* Bottom left line */}
            <motion.line
              x1="25%"
              y1="90%"
              x2="50%"
              y2="50%"
              stroke="url(#lineGradient1)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.7 }}
            />
            {/* Bottom right line */}
            <motion.line
              x1="75%"
              y1="90%"
              x2="50%"
              y2="50%"
              stroke="url(#lineGradient2)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.8 }}
            />
          </svg>

          {/* Process Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {steps.map((step, index) => {
              const positions = [
                "top-0 left-0",
                "top-0 right-0",
                "bottom-0 left-0",
                "bottom-0 right-0",
              ]
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className={`absolute ${positions[index]} w-1/4`}
                >
                  <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-primary/20 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden">
                    {/* Gradient background effect */}
                    <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />
                    
                    {/* Animated top border */}
                    <motion.div
                      className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    />

                    <div className="relative">
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} text-white mb-4 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="text-xs font-bold text-primary/60 mb-2 uppercase tracking-wider">Step {step.number}</div>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-purple-500 transition-all duration-300">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground/70 transition-colors duration-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Mobile and Tablet View - Grid Layout */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative p-8 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-primary/20 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden h-full">
                  {/* Gradient background effect */}
                  <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />
                  
                  {/* Animated top border */}
                  <motion.div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  />

                  <div className="flex gap-4 h-full flex-col">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 w-fit`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-primary/60 mb-2 uppercase tracking-wider">Step {step.number}</div>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-purple-500 transition-all duration-300 line-clamp-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground/70 transition-colors duration-300">
                        {step.description}
                      </p>
                    </div>
                    <motion.div
                      className="flex items-center gap-2 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300"
                      whileHover={{ x: 4 }}
                    >
                      Learn more <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
