"use client"

import { useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import Image from "next/image"

export default function WhoWeAre() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)
  const splitRef = useRef<SplitText | null>(null)
  const animationRef = useRef<gsap.core.Tween | null>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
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

    if (isInView && imageRef.current) {
      gsap.to(imageRef.current, {
        y: "+=20px",
        yoyo: true,
        repeat: -1,
        ease: "power2.easeOut",
        duration: 1.3
      })
    }

    return () => {
      if (splitRef.current) splitRef.current.revert()
      if (animationRef.current) animationRef.current.revert()
    }
  }, [isInView])

  return (
    <section ref={sectionRef} className="who">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              ref={imageRef}
              src="https://mysta.peerduck.com/wp-content/uploads/2022/02/hand-light-p-2.png"
              alt="Tarot illustration"
              width={100}
              height={100}
              className="w-[70%] h-[750px] object-contain"
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="section-title">
              WHO WE ARE
            </motion.div>
            <motion.h2 ref={textRef} variants={itemVariants} className="section-heading">
              We are passionate about numerology and tarot
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam mi tellus, pulvinar vel tempus eget,
              finibus vitae ante. Fusce sit amet velit eleifend, iaculis velit quis, malesuada lacus. Vestibulum sodales
              magna a volutpat tempus. Mauris vestibulum id urna viverra ultrices. Nullam rhoncus elit eget libero
              varius dapibus.
            </motion.p>
            <motion.div variants={itemVariants}>
              <button className="btn-primary">Get started</button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-3 gap-8 mt-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-5xl md:text-6xl font-playfair font-bold">16K</div>
            <div className="text-gray-600 mt-2">Learned their destiny</div>
          </motion.div>
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-5xl md:text-6xl font-playfair font-bold">2</div>
            <div className="text-gray-600 mt-2">Predictions last week</div>
          </motion.div>
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-5xl md:text-6xl font-playfair font-bold">1</div>
            <div className="text-gray-600 mt-2">Years of experience</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
