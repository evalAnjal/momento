'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Reserve() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="reserve" ref={ref} className="section-padding bg-gradient-to-br from-warmGray-700 via-charcoal-800 to-warmGray-800 relative overflow-hidden">
      {/* Clean Background Effects */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,_theme(colors.accent.400)_0%,_transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,_theme(colors.sage.400)_0%,_transparent_60%)]"></div>
      </div>
      
      <div className="container-custom text-center max-w-5xl mx-auto relative z-10">
        <motion.h2 
          className="font-serif text-5xl md:text-6xl lg:text-7xl text-ivory mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent-300">Reserve yours</span>
        </motion.h2>
        
        <motion.p 
          className="text-xl md:text-2xl text-cream mb-16 leading-relaxed font-light max-w-3xl mx-auto text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Each box is meticulously crafted to order. Begin your journey to create an unforgettable moment.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Pricing Card */}
          <motion.div 
            className="bg-gradient-to-br from-ivory via-cream to-warmWhite p-12 rounded-3xl shadow-2xl backdrop-blur-sm border border-lightGray/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="mb-8">
              <div className="text-7xl font-serif text-charcoal-900 mb-2">$450</div>
              <p className="text-warmGray-700 font-medium text-lg">Complete kinetic box experience</p>
            </div>
            
            <div className="space-y-4 mb-8 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-warmGray-700">Handcrafted premium kinetic mechanism</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-warmGray-700">Custom engraving and personalization</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-warmGray-700">Worldwide shipping in luxury packaging</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-warmGray-700">Lifetime warranty and support</p>
              </div>
            </div>
            
            <motion.button 
              className="bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xl px-12 py-5 w-full rounded-full font-medium shadow-2xl hover:shadow-luxury transition-all duration-300 mb-6"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Begin Your Story →
            </motion.button>
            
            <div className="text-center">
              <p className="text-sm text-warmGray-600 font-light mb-2">$150 deposit secures your order</p>
              <p className="text-xs text-warmGray-500">Balance due before shipping • 3-4 week delivery</p>
            </div>
          </motion.div>
          
          {/* Features Highlight */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-left">
              <h3 className="font-serif text-3xl text-ivory mb-6">
                <span className="text-accent-300">Why Choose Us?</span>
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    icon: "✨",
                    title: "Artisan Crafted",
                    description: "Each box is individually handcrafted by master artisans with decades of experience."
                  },
                  {
                    icon: "⚡",
                    title: "Kinetic Magic",
                    description: "Our proprietary mechanisms create fluid, mesmerizing motion that captivates and enchants."
                  },
                  {
                    icon: "💎",
                    title: "Premium Materials",
                    description: "Only the finest metals, woods, and components are used in every creation."
                  },
                  {
                    icon: "🎯",
                    title: "Perfect Moments",
                    description: "Designed specifically for proposals, each box creates an unforgettable experience."
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-4 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  >
                    <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-cream mb-2 group-hover:text-accent-300 transition-colors duration-300">
                        {feature.title}
                      </h4>
                      <p className="text-lightGray font-light leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
