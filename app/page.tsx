'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Philosophy from '@/components/Philosophy'
import WhyItMatters from '@/components/WhyItMatters'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const { scrollYProgress } = useScroll()

  return (
    <div className="min-h-screen bg-ivory selection:bg-accent-200 selection:text-charcoal-900">
      <Navigation />

      <main>
        <Hero />

        {/* Philosophy / Statement Section */}
        <Philosophy />

        <WhyItMatters />

        {/* Cinematic CTA Section - Updated to Light Premium */}
        <section className="py-32 relative overflow-hidden">

          {/* Subtle Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-warmGray-100 via-white to-white" />

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-charcoal-200 to-transparent opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-100/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="container-custom relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-7xl font-serif text-charcoal-900 mb-8 tracking-tight">
                The Perfect <span className="text-accent-600 italic font-light">Beginning</span>
              </h2>
              <p className="text-xl text-charcoal-600 max-w-2xl mx-auto mb-12 font-light leading-relaxed text-balance">
                You have found the person. Now discover the object worthy of the question.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <Link href="/product">
                  <button className="px-12 py-5 bg-charcoal-900 text-white rounded-full font-medium text-lg hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 duration-300 flex items-center gap-3">
                    Design Yours
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="/about" className="group flex items-center text-charcoal-500 hover:text-charcoal-900 transition-colors px-6 py-4 rounded-full hover:bg-warmGray-50">
                  <span className="text-lg">Read Our Story</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
