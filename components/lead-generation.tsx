"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function LeadGeneration() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="service">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="section-title">FIRST CONSULTATION</div>
            <h2 className="section-heading">Ask one question for free</h2>
            <p className="text-gray-300 mb-8">
              Tarot will give you the power to transform your life into something magnificent and magical.
            </p>
            <button className="btn-primary">Get started</button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="https://mysta.peerduck.com/wp-content/uploads/2022/01/Tarot-3.png"
              alt="Tarot cards"
              width={100}
              height={300}
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
