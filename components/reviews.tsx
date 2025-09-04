"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Marketing Executive",
    content:
      "The numerology reading was incredibly accurate. It helped me understand my strengths and weaknesses in a way I never had before. Highly recommended!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    content:
      "I was skeptical at first, but the insights from my life path number analysis were spot on. It's helped me make better career decisions.",
    rating: 4,
  },
  {
    name: "Emma Williams",
    role: "Teacher",
    content:
      "The tarot reading gave me clarity during a difficult time. The reader was compassionate and insightful. I'll definitely be back for another session.",
    rating: 5,
  },
  {
    name: "David Rodriguez",
    role: "Entrepreneur",
    content:
      "My numerology chart revealed patterns I'd never noticed before. It's been invaluable for my personal growth and business decisions.",
    rating: 5,
  },
]

export default function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length)
  }

  return (
    <section ref={ref} className="who">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">TESTIMONIALS</div>
          <h2 className="section-heading">What our clients say</h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-12 shadow-lg relative"
          >
            <div className="absolute -top-5 -left-5 text-5xl text-orange-600 font-serif">"</div>
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={i < reviews[currentIndex].rating ? "fill-orange-600 text-orange-600" : "text-gray-300"}
                />
              ))}
            </div>
            <p className="text-lg mb-6">{reviews[currentIndex].content}</p>
            <div className="font-playfair font-bold">{reviews[currentIndex].name}</div>
            <div className="text-gray-500 text-sm">{reviews[currentIndex].role}</div>
          </motion.div>

          <div className="flex justify-center mt-8 space-x-4">
            <button
              onClick={prevReview}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextReview}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
