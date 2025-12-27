'use client'

import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
    const { items, total, clearCart } = useCartStore()
    const router = useRouter()
    const [isProcessing, setIsProcessing] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    // Form State
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zip: '',
        card: '',
        exp: '',
        cvc: ''
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsProcessing(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))

        setIsProcessing(false)
        setIsSuccess(true)
        clearCart()
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-softStone flex flex-col items-center justify-center text-center p-6">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-12 rounded-3xl shadow-soft max-w-lg w-full"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h1 className="text-3xl font-serif text-charcoal-900 mb-4">Order Confirmed</h1>
                    <p className="text-charcoal-600 mb-8 leading-relaxed">
                        Thank you for choosing Momento. Your order has been received and is now being crafted. Check your email for details.
                    </p>
                    <Link href="/">
                        <button className="px-8 py-3 bg-charcoal-900 text-white rounded-full font-medium hover:bg-gold-600 transition-colors">
                            Return Home
                        </button>
                    </Link>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white border-b border-gray-100 py-6 sticky top-0 z-50">
                <div className="container-custom flex items-center justify-between">
                    <Link href="/" className="font-serif text-2xl text-charcoal-900">Momento</Link>
                    <span className="text-sm font-medium text-gray-500 flex items-center">
                        <span className="w-4 h-4 rounded-full bg-charcoal-900 text-white flex items-center justify-center text-xs mr-2">1</span>
                        Checkout
                    </span>
                </div>
            </div>

            <main className="container-custom py-12">
                <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">

                    {/* Form Section */}
                    <div className="lg:col-span-7 space-y-8">
                        <Link href="/cart" className="flex items-center text-sm text-gray-500 hover:text-charcoal-900 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Return to Cart
                        </Link>

                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">

                            {/* Contact */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                                <h2 className="text-lg font-medium text-charcoal-900 mb-4">Contact</h2>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Email address"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-1 focus:ring-accent-500 outline-none"
                                />
                            </div>

                            {/* Shipping */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                                <h2 className="text-lg font-medium text-charcoal-900 mb-2">Shipping Address</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" name="firstName" required placeholder="First Name" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                    <input type="text" name="lastName" required placeholder="Last Name" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                </div>
                                <input type="text" name="address" required placeholder="Address" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" name="city" required placeholder="City" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                    <input type="text" name="zip" required placeholder="ZIP / Postal Code" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                                <h2 className="text-lg font-medium text-charcoal-900 mb-2">Payment</h2>
                                <div className="p-4 border border-accent-200 bg-accent-50 rounded-lg text-sm text-accent-800 flex items-start">
                                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5" />
                                    Secure encrypted transaction. Your card is safe.
                                </div>
                                <input type="text" name="card" required placeholder="Card Number" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" name="exp" required placeholder="MM / YY" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                    <input type="text" name="cvc" required placeholder="CVC" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 outline-none" />
                                </div>
                            </div>

                        </form>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-5">
                        <div className="bg-white p-8 rounded-2xl shadow-soft border border-gray-100 sticky top-32">
                            <h3 className="text-lg font-medium text-charcoal-900 mb-6">Order Summary</h3>

                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-start text-sm">
                                        <div>
                                            <p className="font-medium text-charcoal-900">Momento One</p>
                                            <p className="text-gray-500 capitalize">{item.material} / {item.finish}</p>
                                        </div>
                                        <p className="font-medium text-charcoal-900">NRs {item.price.toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-600 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>NRs {total().toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-600">Free</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-center">
                                <span className="font-semibold text-charcoal-900 text-lg">Total</span>
                                <span className="font-serif text-2xl text-charcoal-900">NRs {total().toLocaleString()}</span>
                            </div>

                            <button
                                type="submit"
                                form="checkout-form"
                                disabled={isProcessing || items.length === 0}
                                className="w-full py-4 bg-charcoal-900 text-white rounded-full font-medium transition-all hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                            >
                                {isProcessing ? (
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                    />
                                ) : (
                                    `Pay NRs ${total().toLocaleString()}`
                                )}
                            </button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )
}
