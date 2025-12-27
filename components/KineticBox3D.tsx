'use client'

import { motion } from 'framer-motion'

interface KineticBox3DProps {
    material?: 'walnut' | 'obsidian' | 'pearl'
    finish?: 'gold' | 'rose-gold' | 'silver'
    isOpen?: boolean
}

export default function KineticBox3D({
    material = 'walnut',
    finish = 'gold',
    isOpen = false
}: KineticBox3DProps) {

    // Color Mapping based on props
    const getMaterialColors = () => {
        switch (material) {
            case 'obsidian':
                return {
                    face: 'from-gray-900 via-black to-gray-800',
                    side: 'from-gray-800 to-gray-900',
                    interior: 'from-gray-900 via-gray-800 to-black',
                }
            case 'pearl':
                return {
                    face: 'from-ivory via-white to-gray-100',
                    side: 'from-gray-100 to-gray-200',
                    interior: 'from-white via-ivory to-cream',
                }
            case 'walnut':
            default:
                return {
                    // Abstract representation of wood tones
                    face: 'from-amber-900 via-yellow-900 to-brown-900',
                    side: 'from-amber-950 to-amber-900',
                    interior: 'from-amber-800 via-amber-900 to-amber-950',
                }
        }
    }

    const getFinishColors = () => {
        switch (finish) {
            case 'rose-gold':
                return {
                    metal: 'from-rose-300 via-rose-400 to-rose-500',
                    glow: 'rgba(244, 114, 182, 0.5)',
                }
            case 'silver':
                return {
                    metal: 'from-gray-200 via-gray-300 to-gray-400',
                    glow: 'rgba(209, 213, 219, 0.5)',
                }
            case 'gold':
            default:
                return {
                    metal: 'from-yellow-400 via-yellow-500 to-yellow-600',
                    glow: 'rgba(234, 179, 8, 0.5)',
                }
        }
    }

    const mat = getMaterialColors()
    const fin = getFinishColors()

    return (
        <div className="relative w-full h-full perspective-2000">
            <motion.div
                className="relative w-full h-full transform-gpu"
                animate={{
                    rotateY: [0, 5, -3, 2, 0],
                    rotateX: [0, -2, 3, -1, 0],
                }}
                transition={{
                    duration: 12,
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
                style={{
                    transformStyle: 'preserve-3d',
                }}
            >
                <div className="relative w-full h-full">
                    {/* Box Front Face */}
                    <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${mat.face} rounded-2xl shadow-luxury border border-white/10`}
                        style={{
                            transform: 'translateZ(40px)',
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        {/* Front Face Interior */}
                        <div className={`absolute inset-4 bg-gradient-to-tr ${mat.interior} rounded-xl border border-white/5`}>
                            <div className="absolute inset-4 rounded-lg shadow-inner bg-black/20">

                                {/* Advanced Kinetic Mechanism */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : [0, 360] }}
                                        transition={{
                                            duration: isOpen ? 2 : 20,
                                            ease: isOpen ? "easeOut" : "linear",
                                            repeat: isOpen ? 0 : Infinity,
                                        }}
                                        className="w-36 h-36 relative"
                                    >
                                        {/* Ring Assembly using Dynamic Finish */}
                                        <div className={`absolute inset-0 border-3 rounded-full shadow-lg border-white/20`}>
                                            {[0, 90, 180, 270].map((deg, i) => (
                                                <motion.div
                                                    key={i}
                                                    className={`absolute w-5 h-5 bg-gradient-to-br ${fin.metal} rounded-full shadow-md`}
                                                    style={{
                                                        top: i === 0 || i === 2 ? (i === 0 ? '-0.5rem' : 'auto') : '50%',
                                                        bottom: i === 2 ? '-0.5rem' : 'auto',
                                                        left: i === 3 || i === 1 ? (i === 3 ? '-0.5rem' : 'auto') : '50%',
                                                        right: i === 1 ? '-0.5rem' : 'auto',
                                                        transform: `translate(${i % 2 === 0 ? '-50%' : '0'}, ${i % 2 !== 0 ? '-50%' : '0'})`
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box Sides */}
                    <motion.div
                        className={`absolute top-0 left-0 w-full h-full bg-gradient-to-l ${mat.side} rounded-2xl`}
                        style={{
                            transform: 'rotateY(-90deg) translateZ(40px)',
                            transformOrigin: 'left center'
                        }}
                    />
                    <motion.div
                        className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b ${mat.side} rounded-2xl`}
                        style={{
                            transform: 'rotateX(90deg) translateZ(40px)',
                            transformOrigin: 'top center'
                        }}
                    />

                    {/* Animated Box Lid */}
                    <motion.div
                        animate={{
                            rotateX: isOpen ? -100 : [-15, -25, -15],
                        }}
                        transition={{
                            duration: 2,
                            ease: "easeInOut",
                            repeat: isOpen ? 0 : Infinity,
                        }}
                        className={`absolute -top-6 inset-x-0 h-16 bg-gradient-to-br ${mat.face} rounded-t-2xl shadow-2xl transform-gpu origin-bottom border border-white/10`}
                        style={{
                            transformStyle: 'preserve-3d',
                            transform: 'translateZ(40px)'
                        }}
                    >
                        <div className={`absolute inset-3 bg-gradient-to-tr ${mat.interior} rounded-t-xl`} />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    )
}
