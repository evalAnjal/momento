'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Disc, Heart, Clock } from 'lucide-react'

const philosophies = [
    {
        icon: Clock,
        title: "Suspended Time",
        description: "The mechanism isn't just movement; it's a choreographed delay. A physical breath taken before the life-changing question."
    },
    {
        icon: Disc, // Representing the mechanism
        title: "Kinetic Poetry",
        description: "Inspired by aperture irises and watch escapements, our signature opening sequence is smooth, silent, and mesmerizingly complex."
    },
    {
        icon: Heart,
        title: "Heirloom Quality",
        description: "Crafted from solid ethically sourced woods and aerospace-grade aluminum. Built not just for one moment, but for generations."
    }
]

export default function Philosophy() {
    const containerRef = useRef(null)

    return (
        <section ref={containerRef} className="py-32 bg-white relative overflow-hidden">

            {/* Visual Connector from Hero */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-charcoal-200"></div>

            {/* Subtle Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="container-custom relative z-10">

                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.h2
                        className="font-serif text-4xl md:text-5xl text-charcoal-900 mb-6 relative inline-block"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        More Than a Box. <br />
                        <span className="italic text-charcoal-500">A Ritual.</span>
                    </motion.h2>
                    <motion.p
                        className="text-lg text-charcoal-600 font-light leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        We believe the vessel that holds the ring should be as significant as the ring itself.
                        Momento is designed to honor the gravity of the occasion.
                    </motion.p>
                </div>

                {/* Philosophy Grid */}
                <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
                    {philosophies.map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center text-center group"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <div className="w-16 h-16 rounded-2xl bg-warmGray-50 border border-warmGray-100 flex items-center justify-center mb-8 group-hover:bg-ivory group-hover:border-gold-200 transition-all duration-500 shadow-sm group-hover:shadow-md">
                                <item.icon className="w-7 h-7 text-charcoal-600 group-hover:text-gold-600 transition-colors duration-500" strokeWidth={1.2} />
                            </div>

                            <h3 className="font-serif text-2xl text-charcoal-900 mb-4 tracking-tight">
                                {item.title}
                            </h3>

                            <p className="text-charcoal-600 font-light leading-relaxed text-sm lg:text-base px-4">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
