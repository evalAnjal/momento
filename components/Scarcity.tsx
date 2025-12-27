'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Scarcity() {
    return (
        <section className="py-24 bg-charcoal-900 text-white relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-gold-400 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-500 rounded-full blur-[120px]" />
            </div>

            <div className="container-custom relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full border border-gold-500/30 text-gold-300 text-xs font-medium tracking-widest uppercase mb-6 backdrop-blur-sm">
                        Limited Production Run
                    </span>

                    <h2 className="text-4xl md:text-5xl font-serif mb-6">
                        Crafted for the few.
                    </h2>

                    <p className="text-lg text-charcoal-200 mb-10 leading-relaxed text-balance">
                        Due to the complexity of the 3D-printed titanium mechanism and hand-assembled finish,
                        we only produce 50 units per month. Secure yours today to ensure it arrives before your special date.
                    </p>

                    <Link
                        href="#reserve"
                        className="inline-flex items-center justify-center bg-white text-charcoal-900 px-8 py-4 rounded-full font-medium hover:bg-gold-50 transition-all transform hover:scale-105"
                    >
                        Reserve Your Momento
                    </Link>

                    <p className="mt-6 text-sm text-charcoal-400">
                        Current Batch: <span className="text-green-400">85% Reserved</span> • Next Shipment: Oct 15th
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
