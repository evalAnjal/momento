'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Star, Award } from 'lucide-react'

export default function Crafted() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: Heart,
      title: "Made with Care",
      description: "Each box is individually crafted by skilled artisans who understand the significance of your moment."
    },
    {
      icon: Star,
      title: "Premium Materials Only",
      description: "Selected metals and finishes that reflect light beautifully and age gracefully over time."
    },
    {
      icon: Award,
      title: "Hand-Finished",
      description: "Every surface is carefully refined by hand, ensuring no two boxes are exactly alike."
    }
  ]

  return (
    <section id="crafted" ref={ref} className="section-padding bg-gradient-to-br from-warmWhite via-cream to-softStone">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Content Section */}
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <motion.h2 
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 mb-8 text-balance"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Crafted with 
              <br />
              <span className="text-accent-600 italic">Intention</span>
            </motion.h2>
            
            <motion.div 
              className="space-y-6 text-lg md:text-xl text-warmGray-700 leading-relaxed font-light mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-balance">
                Each box is custom-made by skilled artisans using premium materials and time-honored techniques.
              </p>
              
              <p className="text-balance">
                Hand-finished surfaces meet precise engineering. Every detail considered.
              </p>
              
              <p className="text-balance font-serif text-xl text-accent-600 italic">
                Limited monthly production ensures exceptional quality and exclusivity.
              </p>
            </motion.div>

            {/* Features Grid */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.6 + (index * 0.1) }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center shadow-floating group-hover:scale-110 transition-transform duration-300">
                    <feature.icon size={20} className="text-white" />
                  </div>
                  
                  <div>
                    <h3 className="font-serif text-xl text-charcoal-900 mb-2 group-hover:text-accent-600 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-warmGray-700 leading-relaxed font-light text-balance">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Enhanced Visual Section */}
          <motion.div 
            className="relative h-96 md:h-[500px] flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          >
            {/* Advanced 3D Crafted Box Visual */}
            <div className="relative">
              <motion.div 
                className="w-56 h-36 md:w-72 md:h-44 bg-gradient-to-br from-cream via-softStone to-lightGray rounded-2xl shadow-luxury relative overflow-hidden border border-midGray/20"
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Premium Surface Shine */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: 'easeInOut'
                  }}
                />
                
                {/* Inner Luxury Mechanism */}
                <div className="absolute inset-4 bg-gradient-to-tr from-ivory via-warmWhite to-cream rounded-xl border border-lightGray/30 shadow-inner">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    {/* Outer Precision Ring */}
                    <motion.div 
                      className="w-20 h-20 md:w-24 md:h-24 border-3 border-accent-400/60 rounded-full bg-gradient-to-br from-accent-100/20 to-accent-200/30"
                      animate={{ rotate: 360 }}
                      transition={{ 
                        duration: 12,
                        repeat: Infinity,
                        ease: 'linear'
                      }}
                    >
                      {/* Inner Kinetic Elements */}
                      <div className="absolute inset-3 border-2 border-sage-400/50 rounded-full bg-gradient-to-tr from-sage-100/30 to-sage-200/40">
                        <motion.div 
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full shadow-floating"
                          animate={{ 
                            scale: [1, 1.3, 1],
                            opacity: [0.8, 1, 0.8],
                            rotate: [0, -360]
                          }}
                          transition={{ 
                            duration: 3,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        >
                          <div className="absolute inset-1 bg-gradient-to-tr from-white/40 to-transparent rounded-full"></div>
                        </motion.div>
                        
                        {/* Precision Details */}
                        {[0, 120, 240].map((rotation, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-gradient-to-br from-sage-400 to-sage-500 rounded-full"
                            style={{
                              left: '50%',
                              top: '50%',
                              transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-12px)`,
                            }}
                            animate={{
                              scale: [0.8, 1.2, 0.8],
                              opacity: [0.6, 1, 0.6],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.3,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Luxury Details */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full opacity-70 shadow-soft"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-gradient-to-br from-sage-400 to-sage-500 rounded-full opacity-60 shadow-soft"></div>
              </motion.div>
              
              {/* Enhanced Craftsmanship Details */}
              <div className="absolute -top-6 -left-6 w-4 h-4 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full opacity-60 shadow-floating" />
              <div className="absolute -bottom-8 -right-8 w-3 h-3 bg-gradient-to-br from-sage-400 to-sage-500 rounded-full opacity-50 shadow-gentle" />
              <div className="absolute top-12 -right-10 w-2 h-2 bg-gradient-to-br from-warmGray-500 to-warmGray-600 rounded-full opacity-40 shadow-soft" />
              
              {/* Floating Quality Indicators */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-1 h-1 bg-gradient-to-br ${
                    i === 0 ? 'from-accent-400 to-accent-500' : 
                    i === 1 ? 'from-sage-400 to-sage-500' : 
                    'from-warmGray-400 to-warmGray-500'
                  } rounded-full shadow-soft`}
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    y: [-10, -25, -10],
                    opacity: [0.3, 0.8, 0.3],
                    scale: [0.8, 1.4, 0.8],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    delay: i * 1.2,
                  }}
                />
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
