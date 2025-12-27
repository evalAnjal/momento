'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const steps = [
    {
      number: "1",
      title: "Reserve",
      description: "Secure your spot with a deposit"
    },
    {
      number: "2", 
      title: "Customize",
      description: "Choose your personalization details"
    },
    {
      number: "3",
      title: "Delivered",
      description: "Arrives in 3-4 weeks, ready for your moment"
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-ivory via-warmWhite to-cream relative overflow-hidden">
      {/* Clean Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,_theme(colors.accent.300)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,_theme(colors.sage.300)_0%,_transparent_50%)]"></div>
      </div>
      
      <div className="container-custom text-center max-w-5xl mx-auto relative z-10">
        <motion.h2 
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-gradient-to-r from-accent-500 via-accent-600 to-accent-700 bg-clip-text text-transparent">
            How it works
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center relative"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="relative mb-8">
                <motion.div 
                  className="w-20 h-20 mx-auto bg-champagne-gradient rounded-full flex items-center justify-center text-2xl font-serif font-semibold text-charcoal"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {step.number}
                </motion.div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-16 h-px bg-mutedGold/30 transform -translate-x-8" />
                )}
              </div>
              
              <h3 className="font-serif text-2xl text-charcoal mb-4">{step.title}</h3>
              <p className="text-softGray leading-relaxed font-light text-balance">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
