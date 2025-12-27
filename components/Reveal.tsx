'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Reveal() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const Advanced3DRevealBox = () => (
    <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto perspective-2000">
      {/* 3D Kinetic Box Container */}
      <motion.div
        className="relative w-full h-full transform-gpu"
        animate={{
          rotateY: [0, 5, -3, 2, 0],
          rotateX: [0, -2, 3, -1, 0],
          rotateZ: [0, 0.8, -0.5, 0.3, 0],
        }}
        transition={{
          duration: 15,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        style={{ 
          transformStyle: 'preserve-3d',
          perspective: '2000px'
        }}
      >
        
        {/* Premium Box Structure */}
        <div className="relative w-full h-full">
          
          {/* Main Box Body - Enhanced 3D */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-cream via-softStone to-lightGray rounded-3xl shadow-premium border border-midGray/20"
            style={{ 
              transform: 'translateZ(50px)',
              transformStyle: 'preserve-3d'
            }}
            animate={{
              boxShadow: [
                '0 25px 80px rgba(0,0,0,0.2)',
                '0 35px 100px rgba(0,0,0,0.25)', 
                '0 25px 80px rgba(0,0,0,0.2)'
              ]
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            {/* Interior Luxury Layers */}
            <div className="absolute inset-6 bg-gradient-to-tr from-ivory via-warmWhite to-cream rounded-2xl border border-lightGray/30 shadow-inner">
              <div className="absolute inset-6 bg-gradient-to-bl from-warmWhite via-ivory to-softStone rounded-xl shadow-soft">
                
                {/* Master Kinetic Assembly */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  
                  {/* Outer Precision Ring System */}
                  <motion.div
                    className="w-44 h-44 relative"
                    animate={{ rotate: [0, 360] }}
                    transition={{
                      duration: 25,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                  >
                    {/* Precision Outer Assembly */}
                    <div className="absolute inset-0 border-4 border-accent-400 rounded-full shadow-kinetic bg-gradient-to-br from-accent-100/30 to-accent-200/40">
                      {/* Advanced Kinetic Points */}
                      {[0, 90, 180, 270].map((rotation, i) => (
                        <motion.div 
                          key={i}
                          className="absolute w-6 h-6 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full shadow-luxury"
                          style={{
                            left: '50%',
                            top: '50%',
                            transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-88px)`,
                          }}
                          animate={{ 
                            scale: [1, 1.4, 1], 
                            opacity: [0.8, 1, 0.8],
                            rotateZ: [0, 180, 360]
                          }}
                          transition={{ 
                            duration: 4, 
                            repeat: Infinity, 
                            delay: i * 0.5,
                            ease: "easeInOut"
                          }}
                        >
                          <div className="absolute inset-0.5 bg-gradient-to-tr from-white/40 to-transparent rounded-full"></div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Middle Precision Platform */}
                  <motion.div
                    animate={{
                      rotate: [0, -180, -360],
                      scale: [1, 1.12, 1],
                    }}
                    transition={{
                      duration: 12,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }}
                    className="absolute inset-10 border-3 border-sage-400 rounded-full bg-gradient-to-br from-ivory via-cream to-softStone shadow-luxury"
                  >
                    <div className="absolute inset-4 border-2 border-accent-300 rounded-full bg-gradient-to-tr from-warmWhite to-ivory shadow-floating">
                      
                      {/* Inner Jewel Platform */}
                      <motion.div
                        animate={{
                          rotate: [0, 240, 480],
                          scale: [1, 1.18, 1],
                        }}
                        transition={{
                          duration: 8,
                          ease: "easeInOut",
                          repeat: Infinity,
                          delay: 2,
                        }}
                        className="absolute inset-6 border-2 border-accent-400 rounded-full bg-gradient-to-br from-cream to-lightGray shadow-inner"
                      >
                        
                        {/* Premium Ring Display */}
                        <div className="absolute top-1/2 left-1/2 w-14 h-14 transform -translate-x-1/2 -translate-y-1/2">
                          <motion.div 
                            animate={{
                              scale: [1, 1.5, 1],
                              rotateZ: [0, 360, 720],
                              y: [0, -6, 0],
                            }}
                            transition={{
                              duration: 6,
                              ease: "easeInOut",
                              repeat: Infinity,
                              delay: 3,
                            }}
                            className="w-full h-full bg-gradient-to-br from-accent-400 via-accent-500 to-accent-600 rounded-full shadow-premium relative"
                          >
                            {/* Ring Surface Details */}
                            <div className="absolute inset-2 bg-gradient-to-tr from-warmWhite/50 to-transparent rounded-full"></div>
                            <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-to-br from-accent-600 to-accent-700 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-floating"></div>
                            
                            {/* Premium Sparkle Effects */}
                            {[0, 120, 240].map((angle, i) => (
                              <motion.div
                                key={i}
                                className="absolute w-2 h-6 bg-gradient-to-b from-white/90 to-transparent rounded-full"
                                style={{
                                  left: '50%',
                                  top: '50%',
                                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-8px)`,
                                }}
                                animate={{
                                  opacity: [0.4, 1, 0.4],
                                  scale: [0.8, 1.3, 0.8],
                                }}
                                transition={{
                                  duration: 3,
                                  ease: "easeInOut",
                                  repeat: Infinity,
                                  delay: i * 0.5,
                                }}
                              />
                            ))}
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Premium Detail Elements */}
                <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-br from-sage-300 to-sage-400 rounded-full opacity-70 shadow-floating"></div>
                <div className="absolute bottom-8 left-8 w-6 h-6 bg-gradient-to-br from-accent-300 to-accent-400 rounded-full opacity-80 shadow-gentle"></div>
                <div className="absolute top-12 left-16 w-4 h-4 bg-gradient-to-br from-warmGray-400 to-warmGray-500 rounded-full opacity-60 shadow-soft"></div>
                
                {/* Luxury Brand Elements */}
                <div className="absolute bottom-6 right-8 w-20 h-1 bg-gradient-to-r from-transparent via-accent-400 to-transparent opacity-50"></div>
              </div>
            </div>
          </motion.div>
          
          {/* 3D Box Sides for Depth */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-warmGray-300 to-lightGray rounded-3xl"
            style={{ 
              transform: 'rotateY(-90deg) translateZ(50px)',
              transformOrigin: 'left center'
            }}
          />
          
          <motion.div 
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-lightGray to-warmGray-300 rounded-3xl"
            style={{ 
              transform: 'rotateX(90deg) translateZ(50px)',
              transformOrigin: 'top center'
            }}
          />
          
          {/* Advanced Opening Lid */}
          <motion.div
            animate={{
              rotateX: [-20, -50, -30, -45, -20],
            }}
            transition={{
              duration: 12,
              ease: "easeInOut",
              repeat: Infinity,
              delay: 4,
            }}
            className="absolute -top-8 inset-x-0 h-20 bg-gradient-to-br from-softStone via-lightGray to-warmGray-300 rounded-t-3xl shadow-luxury transform-gpu origin-bottom border border-warmGray-200/40"
            style={{ 
              transformStyle: 'preserve-3d',
              transform: 'translateZ(50px)'
            }}
          >
            {/* Lid Interior Luxury */}
            <div className="absolute inset-4 bg-gradient-to-tr from-ivory via-warmWhite to-cream rounded-t-2xl shadow-inner">
              <div className="absolute top-4 left-1/2 w-28 h-6 bg-gradient-to-r from-accent-300 via-accent-400 to-accent-300 rounded-full transform -translate-x-1/2 shadow-floating"></div>
              <div className="absolute top-10 left-1/2 w-20 h-3 bg-gradient-to-r from-sage-300 to-sage-400 rounded-full transform -translate-x-1/2 opacity-80"></div>
              <div className="absolute top-14 left-1/2 w-12 h-1 bg-gradient-to-r from-warmGray-400 to-warmGray-500 rounded-full transform -translate-x-1/2 opacity-60"></div>
            </div>
          </motion.div>
        </div>
        
        {/* Enhanced Ambient Light Effects - No Fog */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: [0.8, 1.3, 0.8],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 120, 240, 360],
            }}
            transition={{
              duration: 10 + i * 3,
              ease: "easeInOut",
              repeat: Infinity,
              delay: i * 2,
            }}
            className={`absolute inset-0 rounded-3xl ${
              i === 0 
                ? 'bg-gradient-radial from-accent-200/20 via-transparent to-transparent' 
                : i === 1
                  ? 'bg-gradient-radial from-sage-200/15 via-transparent to-transparent'
                  : i === 2
                    ? 'bg-gradient-radial from-warmGray-200/10 via-transparent to-transparent'
                    : 'bg-gradient-radial from-cream/8 via-transparent to-transparent'
            }`}
            style={{ 
              transform: `translateZ(${-30 - i * 15}px) scale(${1.1 + i * 0.05})`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );

  return (
    <section id="reveal" ref={ref} className="relative section-padding bg-gradient-to-br from-ivory via-warmWhite to-cream overflow-hidden">
      {/* Clean Background Elements */}
      <motion.div 
        className="absolute inset-0 opacity-40"
        style={{ y }}
      >
        <div className="absolute top-20 left-20 w-40 h-40 bg-sage-200/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-32 w-48 h-48 bg-accent-200/12 rounded-full blur-3xl"></div>
      </motion.div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Enhanced 3D Visual */}
          <motion.div 
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          >
            <Advanced3DRevealBox />
            
            {/* Premium Floating Elements */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-${i % 2 === 0 ? '4' : '3'} h-${i % 2 === 0 ? '4' : '3'} bg-gradient-to-br ${
                  i % 3 === 0 
                    ? 'from-accent-400 to-accent-500' 
                    : i % 3 === 1 
                      ? 'from-sage-400 to-sage-500'
                      : 'from-warmGray-400 to-warmGray-500'
                } rounded-full shadow-floating`}
                style={{
                  left: `${15 + Math.random() * 70}%`,
                  top: `${15 + Math.random() * 70}%`,
                }}
                animate={{
                  y: [-25 - Math.random() * 35, -70 - Math.random() * 45, -25 - Math.random() * 35],
                  x: [Math.random() * 50 - 25, Math.random() * 70 - 35, Math.random() * 50 - 25],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [0.8, 1.5, 0.8],
                  rotate: [0, 360, 720],
                }}
                transition={{
                  duration: 6 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.7,
                }}
              />
            ))}
          </motion.div>
          
          {/* Content Section */}
          <motion.div 
            className="order-1 lg:order-2 text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <motion.h2 
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 mb-8 text-balance"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              The <span className="text-accent-600 italic">Reveal</span>
            </motion.h2>
            
            <div className="space-y-6 text-lg md:text-xl text-warmGray-700 leading-relaxed font-light">
              <motion.p 
                className="text-balance"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                The box opens in a way that defies expectation. A gentle, mesmerizing motion that holds their attention completely.
              </motion.p>
              
              <motion.p 
                className="text-balance"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                In that suspended moment, anticipation builds. The ring appears as if floating, caught in an elegant dance.
              </motion.p>
              
              <motion.p 
                className="text-balance font-serif text-2xl text-accent-600 italic pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                This is the pause before everything changes.
              </motion.p>
            </div>
            
            {/* Enhanced CTA */}
            <motion.div
              className="mt-12 pt-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <motion.button
                className="px-10 py-5 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-medium rounded-full shadow-luxury transition-all duration-300 group"
                whileHover={{ scale: 1.08, y: -4 }}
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
                <span className="group-hover:translate-x-3 transition-transform duration-300 text-lg">
                  Experience the Magic →
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
