"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Volume2, VolumeX } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  
  const toggleMusic = () => {
    // Toggle music state for UI purposes
    // We'll implement actual audio functionality after fixing the build issues
    setIsPlaying(!isPlaying)
  }

  return (
    <header className="bg-cream py-4 px-6 md:px-10 flex items-center justify-between relative z-50">
      <Link href="/" className="text-2xl font-playfair font-bold text-navy">
        Harmonic Numbers
      </Link>

      {/* Mobile menu button */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Desktop navigation */}
      <nav className="hidden md:flex items-center gap-8">
        <div className="relative group">
          <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
            
          </Link>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
        </div>
        <div className="relative group">
          <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
            About Us
          </Link>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
        </div>
        <div className="relative group">
          <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
            Services
          </Link>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
        </div>
        <div className="relative group">
          <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
            Shop
          </Link>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
        </div>
        <div className="relative group">
          <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
            FAQ
          </Link>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
        </div>
        <div className="relative group">
          <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
            Contact Us
          </Link>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
        </div>
        <Link
          href="#"
          className="ml-4 border border-navy px-6 py-2 font-inter text-sm hover:bg-navy hover:text-white transition-colors"
        >
          Book Now
        </Link>
        {/* <button
          onClick={toggleMusic}
          className="ml-4 border border-navy rounded-full w-5 h-5 flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button> */}
      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <motion.div
          className="absolute top-full left-0 right-0 bg-cream shadow-lg md:hidden z-50"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex flex-col p-6 space-y-4">
            <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
              
            </Link>
            <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
              About Us
            </Link>
            <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
              Services
            </Link>
            <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
              Contact Us
            </Link>
            <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
              Online Shop
            </Link>
            <Link href="#" className="font-inter text-sm hover:text-orange-600 transition-colors">
              Blog
            </Link>
            <Link
              href="#"
              className="border border-navy px-6 py-2 font-inter text-sm text-center hover:bg-navy hover:text-white transition-colors"
            >
              Buy Now
            </Link>
            <button
               onClick={toggleMusic}
               className="border border-navy rounded-full w-10 h-10 flex items-center justify-center mx-auto mt-4 hover:bg-navy hover:text-white transition-colors"
               aria-label={isPlaying ? "Pause music" : "Play music"}
             >
               {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
             </button>
          </div>
        </motion.div>
      )}
    </header>
  )
}
