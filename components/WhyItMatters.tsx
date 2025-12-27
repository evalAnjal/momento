'use client'

import { motion } from 'framer-motion'
import { Heart, Clock, Gem } from 'lucide-react'

const features = [
    {
        icon: Heart,
        title: 'The Emotion',
        description: 'A proposal is a moment frozen in time. The Kinetic Box amplifies the heartbeat of that memory.'
    },
    {
        icon: Clock,
        title: 'The Anticipation',
        description: 'The slow, deliberate reveal builds suspense, turning the act of opening into a cinematic experience.'
    },
    {
        icon: Gem,
        title: 'The Presentation',
        description: 'Designed to showcase the diamond from every angle, rotating it into the light as it rises.'
    }
]

export default function WhyItMatters() {
    return (
        <section className="py-32 bg-warmGray-50/50">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-accent-600 font-medium tracking-widest text-xs uppercase mb-6 block"
                        >
                            The Philosophy
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-serif text-charcoal-900 mb-8 leading-[1.1]"
                        >
                            More than a box.<br />
                            <span className="text-charcoal-400 italic">A stage for your promise.</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-charcoal-600 mb-8 leading-relaxed text-balance max-w-lg"
                        >
                            Standard ring boxes are functional storage. Momento is an instrument of presentation.
                            We engineered the mechanism to match the gravity of the question you're about to ask.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="flex items-start space-x-6 p-8 rounded-2xl bg-white shadow-gentle hover:shadow-luxury hover:-translate-y-1 transition-all duration-500 border border-warmGray-100/50"
                            >
                                <div className="bg-accent-50 p-4 rounded-xl text-accent-700">
                                    <feature.icon className="w-6 h-6" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-serif text-charcoal-900 mb-3">{feature.title}</h3>
                                    <p className="text-charcoal-600 leading-relaxed font-light">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
