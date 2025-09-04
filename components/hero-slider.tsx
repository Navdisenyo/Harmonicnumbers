"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"


export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const textRef = useRef(null)
  const imageRef = useRef(null)
  const splitRef = useRef<SplitText | null>(null)
  const animationRef = useRef<gsap.core.Tween | null>(null)

  const slides = [
    {
      title: "Learn more about your destiny",
      description:
        "Fusce sit amet velit eleifend, iaculis velit quis, malesuada lacus. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "https://mysta.peerduck.com/wp-content/uploads/2022/01/astrology-circle-orance-dots.png",
      features: [
        { title: "Privacy", description: "Information obtained during the consultation is private." },
        { title: "Result guarantee", description: "We provide a guaranteed 100% result" },
        { title: "Competence", description: "We only take on issues that we can solve" },
      ],
    },
    
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
    }, 5000)
    
    // Register GSAP plugins
    gsap.registerPlugin(SplitText)
    
    // Setup SplitText animation
    if (textRef.current) {
      splitRef.current = new SplitText(textRef.current, {type:"chars,words,lines"})
      
      // Initial animation
      animationRef.current = gsap.from(splitRef.current.chars, {
        x: 150,
        opacity: 0,
        duration: 0.7,
        ease: "power4",
        stagger: 0.04
      })
    }

    // Image rotation animation
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        rotation: 360,
        duration: 20, // Very slow animation
        ease: "none",
        repeat: -1 // Infinite loop
      })
    }
    
    return () => {
      clearInterval(interval)
      // Cleanup SplitText and animations
      if (splitRef.current) splitRef.current.revert()
      if (animationRef.current) animationRef.current.revert()
    }
  }, [slides.length])

  return (
    <section className="hero-slider">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div ref={textRef} className="text-orange-600 font-inter text-sm uppercase tracking-widest">
                ASK ONE QUESTION FOR FREE
              </div>
              <h1 ref={textRef} className="text-4xl md:text-6xl font-playfair font-bold leading-tight">
                {slides[currentSlide].title}
              </h1>
              <p className="text-gray-600 max-w-md">{slides[currentSlide].description}</p>
              <button className="btn-primary" onClick={() => {
                if (animationRef.current) animationRef.current.revert();
                if (splitRef.current) {
                  animationRef.current = gsap.from(splitRef.current.chars, {
                    x: 150,
                    opacity: 0,
                    duration: 0.7,
                    ease: "power4",
                    stagger: 0.04
                  });
                }
              }}>Learn More...</button>
              
            </motion.div>
          </AnimatePresence>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  ref={imageRef}
                  src={slides[currentSlide].image || "/placeholder.svg"}
                  alt="Astrological chart"
                  width={600}
                  height={600}
                  className="w-full h-auto"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-16">
          {slides[currentSlide].features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start space-x-4"
            >
              <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                <div className="w-6 h-6 text-gold">
                  {index === 0 && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-lg">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
