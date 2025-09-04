"use client"

import { useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import Link from "next/link"

export default function Footer() {
  const ref = useRef(null)
  const textRef = useRef(null)
  const splitRef = useRef<SplitText | null>(null)
  const animationRef = useRef<gsap.core.Tween | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  useEffect(() => {
    if (isInView && textRef.current) {
      gsap.registerPlugin(SplitText)
      splitRef.current = new SplitText(textRef.current, {type:"chars,words,lines"})
      animationRef.current = gsap.from(splitRef.current.chars, {
        x: 150,
        opacity: 0,
        duration: 0.7,
        ease: "power4",
        stagger: 0.04
      })
    }

    return () => {
      if (splitRef.current) splitRef.current.revert()
      if (animationRef.current) animationRef.current.revert()
    }
  }, [isInView])

  return (
    <footer ref={ref} className="bg-navy text-white">
      <div className="py-16 cosmic-bg">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 ref={textRef} className="text-3xl md:text-4xl font-playfair font-bold mb-4">
              Get an answer to one question for free
            </h2>
            <p className="text-gray-300 mb-8">
              Your path is illuminated by a road-map of stars. I am here to guide you!
            </p>
            <button className="btn-primary">Get started</button>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-16 bg-cream text-navy">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-playfair font-bold mb-4">Harmonic Numbers</h3>
              <p className="text-gray-600 mb-6">
                Reinventing the way of creating websites, we aim to create the most master-peaced WordPress theme
                available on the market.
              </p>
              <p className="text-sm text-gray-500">Copyright ©2025 Harmonic Numbers. All rights reserved.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4">CONTACT US</h3>
              <div className="space-y-3 text-gray-600">
                <p>202 Helga Springs Rd, Crawford, TN 38554</p>
                <p>Call Us: 800.275.8777</p>
                <p>harmonicnumbers9@gmail.com</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-bold mb-4">SIGN UP FOR EMAIL UPDATES</h3>
              <div className="flex mb-4">
                <input
                  type="email"
                  placeholder="Your e-mail adress"
                  className="flex-grow p-3 border border-gray-300 focus:outline-none focus:border-orange-600"
                />
                <button className="bg-orange-600 hover:bg-orange-700 text-white p-3 flex items-center justify-center">
                  Subscribe
                </button>
              </div>
              <p className="text-sm text-gray-600">Sign up with your email address to receive news and updates</p>
            </motion.div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap justify-center md:justify-end gap-6">
              <Link href="#" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                Home
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                About Us
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                Services
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                Shop
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                FAQ
              </Link>
              <Link href="#" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
