'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const
      }
    }
  }

  return (
    <section id="experience" ref={ref} className="section-padding bg-gradient-to-br from-warmWhite via-cream to-softStone relative overflow-hidden">
      {/* Clean Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,_theme(colors.sage.300)_0%,_transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,_theme(colors.accent.300)_0%,_transparent_60%)]"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 mb-8 text-balance"
            variants={itemVariants}
          >
            More than a box.
            <br />
            <span className="text-accent-600 italic">An experience.</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-warmGray-700 mb-16 leading-relaxed font-light max-w-3xl mx-auto text-balance"
            variants={itemVariants}
          >
            Every proposal begins with a single moment of anticipation. Our kinetic ring boxes transform that fleeting second into something extraordinary—a gentle dance that holds time suspended.
          </motion.p>

          {/* Experience Grid */}
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            {[
              {
                title: "The Approach",
                description: "Your heart races as you reach for the box. The weight feels perfect in your hands—substantial, meaningful.",
                gradient: "from-accent-400 to-accent-500"
              },
              {
                title: "The Opening",
                description: "A gentle motion begins. Not mechanical, but fluid. Like watching a flower bloom in slow motion.",
                gradient: "from-sage-400 to-sage-500"
              },
              {
                title: "The Moment",
                description: "Time stands still. The ring appears to float, caught in an elegant dance that mirrors your emotions.",
                gradient: "from-warmGray-400 to-warmGray-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={itemVariants}
              >
                {/* Enhanced Number Circle */}
                <motion.div
                  className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${item.gradient} rounded-full flex items-center justify-center font-serif text-white text-xl font-semibold shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5, y: -4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="absolute inset-1 bg-gradient-to-tr from-white/20 to-transparent rounded-full"></div>
                  <span className="relative">{index + 1}</span>
                </motion.div>

                <h3 className="font-serif text-xl md:text-2xl text-charcoal-900 mb-4 group-hover:text-accent-600 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-warmGray-700 leading-relaxed font-light text-balance">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Enhanced Quote Section */}
          <motion.div
            className="mt-20 pt-16 border-t border-lightGray/50"
            variants={itemVariants}
          >
            <div className="relative">
              <blockquote className="font-serif text-2xl md:text-3xl text-charcoal-800 italic text-center max-w-3xl mx-auto leading-relaxed text-balance">
                "It's not about the mechanism. It's about the memory you're creating."
              </blockquote>

              {/* Decorative Elements */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full"></div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-sage-400 to-sage-500 rounded-full"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
