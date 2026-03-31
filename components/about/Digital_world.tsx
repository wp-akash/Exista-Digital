"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function Digital_world() {
  return (
    <section className="py-24 bg-[white]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Innovation that moves with the digital world.
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
               <b>Strategic Planning:</b> We plan every step with your business goals clearly in focus.
              </p>
              <p>
                <b>Creative Execution:</b> From content to campaigns, we create solutions that align with your brand vision.
              </p>
              <p>
                <b>Seamless Implementation:</b> Strategies are implemented efficiently to ensure smooth and effective execution.
              </p>
              <p>
                <b>Targeted Promotion:</b> We promote your business across the right channels to achieve maximum impact.
              </p>
              <p>
                <b>Goal-Oriented Results:</b> Our focus is on delivering outcomes that support both short-term wins and long-term growth.
              </p>
              <p>
                <b>Client-Centric Communication:</b> We ensure transparency, clarity, and easy communication at every stage.
              </p>
              <p>
                <b>Commitment to Satisfaction</b> Dedicated to meeting client needs and delivering enhanced results for your brand.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div style={{ position: "relative", width: "100%", height: "500px" }}>
  <Image
    src="/digital_world.jpg"
    alt="Digital World"
    fill
    style={{ objectFit: "contain" }}
  />
</div>

          </motion.div>
            {/* Decorative elements */}
            <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            
<div style={{ position: "relative", width: "100%", height: "500px",borderRadius: "10px",
    overflow: "hidden",}}>
  <Image
    src="/Shaping_brand.jpg"
    alt="Shaping brand"
    fill
    style={{ objectFit: "contain" }}
  />
</div>
          </motion.div>
            <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Shaping your brand vision with proven expertise

            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
               As a global digital marketing agency, we specialize in creating meaningful designs that amplify and enhance your brand. Our team of experts is available to create a wide range of creative disciplines for a variety of jobs, projects, and ventures, delivering exciting experiences for our clients. Trust us to be your one-stop digital marketing solution.
              </p>
              
            </div>
          </motion.div>

          
        </div>
      </div>
    </section>
  )
}


