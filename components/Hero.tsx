'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { Box } from 'lucide-react'
import KineticBox3D from './KineticBox3D'

export default function Hero() {
  const ref = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  // Subtle parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ivory">

      {/* Background Ambience & Texture */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-rose-100/30 rounded-full blur-[120px] mix-blend-multiply opacity-60 animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-gold-100/40 rounded-full blur-[100px] mix-blend-multiply opacity-50" />
        {/* Grain Texture */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
      </div>

      <motion.div
        className="container-custom relative z-10 grid lg:grid-cols-12 gap-12 items-center w-full"
        style={{ opacity, y }}
      >
        {/* Text Content - Spans 6 cols on large screens */}
        <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left pt-20 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block py-1.5 px-4 border border-charcoal-900/10 rounded-full text-[10px] tracking-[0.25em] text-charcoal-500 uppercase mb-8 bg-white/40 backdrop-blur-sm font-medium">
              The Art of Anticipation
            </span>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-charcoal-900 mb-8 leading-[1.05] tracking-tight">
              A Moment, <br />
              <span className="italic font-light text-charcoal-600">Unfolded.</span>
            </h1>

            <p className="text-lg md:text-xl text-charcoal-600 mb-10 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed text-balance">
              Elevate the proposal with a kinetic ring box that transforms a simple question into an eternal memory.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <Link href="/product" className="group">
                <button className="px-10 py-4 bg-charcoal-900 text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:bg-black transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 group-hover:scale-105">
                  Create Your Moment
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </Link>

              <Link href="/gallery" className="group">
                <button className="px-10 py-4 bg-white/60 border border-charcoal-200 text-charcoal-900 font-medium rounded-full shadow-sm hover:shadow-md hover:bg-white hover:border-charcoal-400 transition-all duration-300 w-full sm:w-auto backdrop-blur-sm">
                  View Gallery
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* 3D Visual - Spans 6 cols */}
        <motion.div
          className="lg:col-span-6 h-[50vh] lg:h-[80vh] w-full relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.9 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          style={{ scale }}
        >
          <div className="w-full h-full relative z-20 flex items-center justify-center">

            {/* Replaced 3D Model with Box Icon as requested */}
            <div className="flex items-center justify-center">
              <div className="p-16 border border-charcoal-900/5 rounded-[3rem] bg-white/40 backdrop-blur-md shadow-2xl relative group hover:-translate-y-2 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/60 to-transparent rounded-[3rem] -z-10"></div>
                <Box className="w-40 h-40 text-charcoal-800 opacity-80" strokeWidth={0.8} />
              </div>
            </div>

          </div>

          {/* Decorative Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-warmGray-200/40 to-transparent rounded-full blur-3xl -z-10 opacity-60" />
        </motion.div>

      </motion.div>
    </section>
  )
}