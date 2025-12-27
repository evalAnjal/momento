'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function KineticShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const Micro3DBox = ({ size = "w-24 h-24", delay = 0, className = "" }) => (
    <motion.div
      className={`relative ${size} ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8, delay }}
      style={{ perspective: '500px' }}
    >
      <motion.div
        className="relative w-full h-full transform-gpu"
        animate={{
          rotateY: [0, 360],
          rotateX: [0, 10, -5, 10, 0],
        }}
        transition={{
          duration: 8 + delay,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Mini Box Front */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-cream via-softStone to-lightGray rounded-xl shadow-floating border border-midGray/20"
          style={{ transform: 'translateZ(12px)' }}
        >
          <div className="absolute inset-2 bg-gradient-to-tr from-ivory to-warmWhite rounded-lg">
            <motion.div
              className="absolute top-1/2 left-1/2 w-4 h-4 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full"
              animate={{
                scale: [1, 1.4, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: delay * 0.5,
              }}
            />
          </div>
        </div>
        
        {/* Mini Box Sides */}
        <div 
          className="absolute inset-0 bg-gradient-to-l from-warmGray-300 to-lightGray rounded-xl"
          style={{ 
            transform: 'rotateY(-90deg) translateZ(12px)',
            transformOrigin: 'left center'
          }}
        />
        <div 
          className="absolute inset-0 bg-gradient-to-b from-lightGray to-warmGray-300 rounded-xl"
          style={{ 
            transform: 'rotateX(90deg) translateZ(12px)',
            transformOrigin: 'top center'
          }}
        />
      </motion.div>
    </motion.div>
  );

  const MediumKineticBox = ({ delay = 0 }) => (
    <motion.div
      className="relative w-48 h-48 perspective-1000"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 1, delay }}
    >
      <motion.div
        className="relative w-full h-full transform-gpu"
        animate={{
          rotateY: [0, 10, -5, 8, 0],
          rotateX: [0, -3, 5, -2, 0],
        }}
        transition={{
          duration: 18,
          ease: "easeInOut",
          repeat: Infinity,
          delay: delay * 2,
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Main Structure */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-cream via-softStone to-lightGray rounded-2xl shadow-luxury border border-midGray/25"
          style={{ 
            transform: 'translateZ(30px)',
            transformStyle: 'preserve-3d'
          }}
        >
          <div className="absolute inset-4 bg-gradient-to-tr from-ivory via-warmWhite to-cream rounded-xl border border-lightGray/30">
            <div className="absolute inset-4 bg-gradient-to-bl from-warmWhite via-ivory to-softStone rounded-lg shadow-inner">
              
              {/* Advanced Central Mechanism */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                
                {/* Triple Ring System */}
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{
                    duration: 25,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  className="w-32 h-32 relative"
                >
                  <div className="absolute inset-0 border-3 border-accent-400/70 rounded-full bg-gradient-to-br from-accent-100/20 to-accent-200/30">
                    {[0, 72, 144, 216, 288].map((rotation, i) => (
                      <motion.div 
                        key={i}
                        className="absolute w-3 h-3 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full shadow-floating"
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-60px)`,
                        }}
                        animate={{ 
                          scale: [1, 1.3, 1], 
                          opacity: [0.7, 1, 0.7] 
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          delay: i * 0.2
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
                
                {/* Counter-rotating Inner Ring */}
                <motion.div
                  animate={{
                    rotate: [0, -240],
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    duration: 15,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  className="absolute inset-8 border-2 border-sage-400/60 rounded-full bg-gradient-to-br from-ivory via-cream to-softStone shadow-floating"
                >
                  <div className="absolute inset-3 border border-accent-300/50 rounded-full bg-gradient-to-tr from-warmWhite to-ivory">
                    
                    {/* Central Jewel Platform */}
                    <motion.div
                      animate={{
                        rotate: [0, 180],
                        scale: [1, 1.15, 1],
                      }}
                      transition={{
                        duration: 8,
                        ease: "easeInOut",
                        repeat: Infinity,
                        delay: 1,
                      }}
                      className="absolute inset-4 border border-accent-400/60 rounded-full bg-gradient-to-br from-cream to-lightGray shadow-inner"
                    >
                      
                      {/* Premium Ring Display */}
                      <div className="absolute top-1/2 left-1/2 w-8 h-8 transform -translate-x-1/2 -translate-y-1/2">
                        <motion.div 
                          animate={{
                            scale: [1, 1.4, 1],
                            rotateZ: [0, 360],
                            y: [0, -3, 0],
                          }}
                          transition={{
                            duration: 5,
                            ease: "easeInOut",
                            repeat: Infinity,
                            delay: 2,
                          }}
                          className="w-full h-full bg-gradient-to-br from-accent-400 via-accent-500 to-accent-600 rounded-full shadow-premium relative"
                        >
                          <div className="absolute inset-1 bg-gradient-to-tr from-warmWhite/40 to-transparent rounded-full"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* 3D Sides */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-warmGray-300 to-lightGray rounded-2xl"
          style={{ 
            transform: 'rotateY(-90deg) translateZ(30px)',
            transformOrigin: 'left center'
          }}
        />
        <motion.div 
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-lightGray to-warmGray-300 rounded-2xl"
          style={{ 
            transform: 'rotateX(90deg) translateZ(30px)',
            transformOrigin: 'top center'
          }}
        />
        
        {/* Opening Lid Animation */}
        <motion.div
          animate={{
            rotateX: [-15, -40, -25, -35, -15],
          }}
          transition={{
            duration: 12,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 4,
          }}
          className="absolute -top-4 inset-x-0 h-12 bg-gradient-to-br from-softStone via-lightGray to-warmGray-300 rounded-t-2xl shadow-luxury transform-gpu origin-bottom"
          style={{ 
            transformStyle: 'preserve-3d',
            transform: 'translateZ(30px)'
          }}
        >
          <div className="absolute inset-2 bg-gradient-to-tr from-ivory via-warmWhite to-cream rounded-t-xl">
            <div className="absolute top-2 left-1/2 w-16 h-3 bg-gradient-to-r from-accent-300 via-accent-400 to-accent-300 rounded-full transform -translate-x-1/2 shadow-floating"></div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-softStone via-cream to-warmWhite relative overflow-hidden">
      {/* Clean Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-32 left-32 w-64 h-64 bg-accent-200/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-32 w-80 h-80 bg-sage-200/12 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 mb-8">
            Kinetic <span className="text-accent-600 italic">Artistry</span>
          </h2>
          <p className="text-lg md:text-xl text-warmGray-700 max-w-3xl mx-auto leading-relaxed font-light">
            Every box features a unique kinetic mechanism, engineered for smooth, mesmerizing motion that captivates and enchants.
          </p>
        </motion.div>

        {/* Multiple 3D Boxes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-20 items-center mb-20">
          
          {/* Featured Medium Box */}
          <div className="lg:col-span-2 flex justify-center">
            <MediumKineticBox delay={0.2} />
          </div>
          
          {/* Mini Boxes Column */}
          <div className="flex flex-col gap-8 items-center">
            <Micro3DBox size="w-28 h-28" delay={0.4} />
            <Micro3DBox size="w-24 h-24" delay={0.6} />
            <Micro3DBox size="w-32 h-32" delay={0.8} />
          </div>
        </div>

        {/* Floating Mini Boxes */}
        <div className="relative h-40">
          {[...Array(6)].map((_, i) => (
            <Micro3DBox
              key={i}
              size="w-16 h-16 md:w-20 md:h-20"
              delay={1 + i * 0.2}
              className={`absolute ${
                i === 0 ? 'top-0 left-1/4' :
                i === 1 ? 'top-8 right-1/4' :
                i === 2 ? 'bottom-0 left-1/6' :
                i === 3 ? 'bottom-8 right-1/6' :
                i === 4 ? 'top-4 left-1/2 transform -translate-x-1/2' :
                'bottom-4 right-1/3'
              }`}
            />
          ))}
        </div>
        
        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.button
            className="px-12 py-6 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xl font-medium rounded-full shadow-luxury transition-all duration-300 group"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                '0 15px 50px rgba(0,0,0,0.15)',
                '0 20px 60px rgba(0,0,0,0.18)',
                '0 15px 50px rgba(0,0,0,0.15)'
              ]
            }}
            transition={{ 
              boxShadow: { duration: 4, repeat: Infinity },
              scale: { type: 'spring', stiffness: 300 }
            }}
          >
            <span className="group-hover:translate-x-3 transition-transform duration-300">
              See Them in Motion →
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
