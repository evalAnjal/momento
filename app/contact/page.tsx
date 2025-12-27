'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-softStone">
            <Navigation />

            <main className="pt-32 pb-24">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-soft overflow-hidden grid md:grid-cols-2">

                        {/* Contact Info */}
                        <div className="bg-charcoal-900 p-12 text-white flex flex-col justify-between">
                            <div>
                                <h1 className="text-3xl font-serif mb-6">Get in Touch</h1>
                                <p className="text-charcoal-300 leading-relaxed mb-8">
                                    Have questions about shipping, customization, or the mechanism? We're here to help you plan the perfect moment.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <Mail className="w-6 h-6 text-accent-400 mt-1" />
                                    <div>
                                        <p className="font-medium">Email Us</p>
                                        <p className="text-charcoal-400">hello@momento.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <MapPin className="w-6 h-6 text-accent-400 mt-1" />
                                    <div>
                                        <p className="font-medium">Studio</p>
                                        <p className="text-charcoal-400">Itahari, Nepal</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-12">
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-charcoal-700 mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-accent-500 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-charcoal-700 mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-accent-500 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-charcoal-700 mb-2">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-accent-500 outline-none transition-all" />
                                </div>
                                <button type="button" className="w-full py-3 bg-accent-600 text-white rounded-lg font-medium hover:bg-accent-700 transition-colors">
                                    Send Message
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
