"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Check } from "lucide-react"
import Link from "next/link"

const pricingPlans = [
  {
    name: "STAR",
    price: 30,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
    features: ["Personal life advice", "Forecast for month", "Natal chart", "Forecast for year"],
    buttonColor: "bg-blue-600 hover:bg-blue-700",
  },
  {
    name: "SKY",
    price: 50,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
      </svg>
    ),
    features: ["Personal life advice", "Forecast for month", "Natal chart", "Forecast for year"],
    buttonColor: "bg-orange-400 hover:bg-orange-500",
  },
  {
    name: "SPACE",
    price: 80,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
      </svg>
    ),
    features: ["Personal life advice", "Forecast for month", "Natal chart", "Forecast for year"],
    buttonColor: "bg-teal-600 hover:bg-teal-700",
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section ref={ref} className="pricing">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">PRICING</div>
          <h2 className="section-heading">The sky speaks to you</h2>
          <p className="text-gray-300 mt-4">
            Anyone can be a millionaire, but to become a billionaire you need an astrologer.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div key={index} variants={itemVariants} className="bg-white text-navy">
              <div className="p-8 text-center">
                <div className="text-center mb-4">
                  <div className="inline-block p-3 bg-gray-100 rounded-lg text-navy">{plan.icon}</div>
                </div>
                <div className="text-sm font-medium text-gray-500 mb-4">{plan.name}</div>
                <div className="text-5xl font-playfair font-bold mb-4">${plan.price}</div>
                <div className="text-gray-500 mb-8">monthly payment</div>

                <div className="space-y-4 text-left mb-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center">
                      <Check size={20} className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-3 px-4 text-white ${plan.buttonColor} transition-colors`}>
                  Get started
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <p className="text-gray-300">
            Do you have any questions?{" "}
            <Link href="#" className="text-orange-600 hover:underline">
              Contact us now
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
