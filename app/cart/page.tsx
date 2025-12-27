'use client'

import Link from 'next/link'
import { Trash2, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import KineticBox3D from '@/components/KineticBox3D'
import { useEffect, useState } from 'react'

export default function CartPage() {
    // Hydration fix for persisted store
    const [mounted, setMounted] = useState(false)
    const { items, removeItem, total } = useCartStore()

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="min-h-screen bg-softStone flex flex-col">
            <Navigation />

            <main className="flex-grow pt-32 pb-24">
                <div className="container-custom">
                    <h1 className="text-4xl font-serif text-charcoal-900 mb-12">Your Cart</h1>

                    {items.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl shadow-soft">
                            <h2 className="text-2xl font-serif text-charcoal-600 mb-6">Your cart is empty.</h2>
                            <Link href="/product">
                                <button className="px-8 py-3 bg-charcoal-900 text-white rounded-full font-medium hover:bg-charcoal-800 transition-all">
                                    Start Designing
                                </button>
                            </Link>
                        </div>
                    ) : (
                        <div className="grid lg:grid-cols-12 gap-12">
                            {/* Cart Items */}
                            <div className="lg:col-span-8 space-y-6">
                                {items.map((item) => (
                                    <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-center">
                                        {/* Thumbnail */}
                                        <div className="w-24 h-24 bg-gray-50 rounded-xl relative overflow-hidden flex-shrink-0">
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-16 h-16">
                                                    <KineticBox3D material={item.material} finish={item.finish} isOpen={false} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-lg font-medium text-charcoal-900">Momento One</h3>
                                                <p className="text-lg font-serif text-charcoal-900">NRs {item.price.toLocaleString()}</p>
                                            </div>
                                            <div className="text-sm text-charcoal-500 space-y-1">
                                                <p className="capitalize">Material: {item.material}</p>
                                                <p className="capitalize">Finish: {item.finish.replace('-', ' ')}</p>
                                                <p>Package: {item.package}</p>
                                                {item.engraving && <p>Engraving: "{item.engraving}"</p>}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Summary */}
                            <div className="lg:col-span-4">
                                <div className="bg-white p-8 rounded-2xl shadow-soft border border-gray-100 sticky top-32">
                                    <h3 className="text-xl font-serif text-charcoal-900 mb-6">Order Summary</h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-charcoal-600">
                                            <span>Subtotal</span>
                                            <span>NRs {total().toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-charcoal-600">
                                            <span>Shipping</span>
                                            <span className="text-green-600 font-medium">Free</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-100 pt-6 mb-8">
                                        <div className="flex justify-between items-center">
                                            <span className="font-medium text-charcoal-900">Total</span>
                                            <span className="text-2xl font-serif text-charcoal-900">NRs {total().toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <Link href="/checkout">
                                        <button className="w-full py-4 bg-charcoal-900 text-white rounded-full font-medium flex items-center justify-center group hover:bg-gold-600 transition-colors">
                                            Check Out
                                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    )
}
