"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"

const faqs = [
  {
    question: "What is core numbers?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
  },
  {
    question: "How can numerology help me?",
    answer:
      "Numerology can provide insights into your personality, strengths, weaknesses, and life path. It can help you make better decisions, understand your purpose, and navigate challenges with greater awareness.",
  },
  {
    question: "How to start using numerology?",
    answer:
      "To start using numerology, you'll need to calculate your core numbers based on your birth date and name. Our experts can guide you through this process and provide a comprehensive reading to help you understand what these numbers mean for your life.",
  },
  {
    question: "Are numerology readings accurate?",
    answer:
      "Numerology readings can provide valuable insights and perspectives. While they shouldn't be used as the sole basis for major life decisions, many people find them remarkably accurate and helpful for self-reflection and personal growth.",
  },
  {
    question: "How often should I get a numerology reading?",
    answer:
      "Many people benefit from an annual reading to understand the energies of their personal year. However, you might want additional readings during major life transitions or when facing important decisions.",
  },
]

export default function Faq() {
  const ref = useRef(null)
  const textRef = useRef(null)
  const splitRef = useRef<SplitText | null>(null)
  const animationRef = useRef<gsap.core.Tween | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [openIndex, setOpenIndex] = useState(0)
  const imageRef = useRef(null)

  useEffect(() => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        y: -20,
        duration: 1.3,
        ease: "power2.easeOut",
        repeat: -1,
        yoyo: true,
      })
    }
  }, [])

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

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
    <section ref={ref} className="who">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="https://mysta.peerduck.com/wp-content/uploads/2022/01/astro-content@3x-880x2048.png"
              alt="Numerology illustration"
              width={100}
              height={100}
              className="w-[70%] h-[750px] object-contain"
              ref={imageRef}
            />
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <div className="section-title">FAQ</div>
              <h2 ref={textRef} className="section-heading">Fell free to ask more questions</h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="border-b border-gray-200 pb-4"
                >
                  <button
                    className="flex justify-between items-center w-full py-4 text-left font-playfair font-bold text-lg"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={openIndex === index}
                  >
                    {faq.question}
                    {openIndex === index ? (
                      <ChevronUp className="text-orange-600" />
                    ) : (
                      <ChevronDown className="text-gray-400" />
                    )}
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-gray-600">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
