'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Info, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useProductStore, Material, Finish, Package } from '@/lib/store'
import { useCartStore } from '@/lib/cartStore'
import KineticBox3D from '@/components/KineticBox3D'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function ProductPage() {
    const router = useRouter()
    const {
        material, finish, package: pkg, price, engraving,
        setMaterial, setFinish, setPackage, setEngraving
    } = useProductStore()

    const { addItem } = useCartStore()

    const materials: { id: Material; name: string; price: string; color: string }[] = [
        { id: 'walnut', name: 'Dark Walnut', price: 'Included', color: '#4A3728' },
        { id: 'obsidian', name: 'Obsidian Black', price: '+NRs 5,000', color: '#1A1A1A' },
        { id: 'pearl', name: 'Pearl White', price: '+NRs 5,000', color: '#F5F5F0' },
    ]

    const finishes: { id: Finish; name: string; color: string }[] = [
        { id: 'gold', name: '24K Gold', color: '#EAB308' },
        { id: 'rose-gold', name: 'Rose Gold', color: '#F472B6' },
        { id: 'silver', name: 'Sterling Silver', color: '#E5E7EB' },
    ]

    const packages: { id: Package; name: string; price: string; description: string }[] = [
        { id: 'solo', name: 'The Solo', price: 'Included', description: 'Just the kinetic box in a premium travel case.' },
        { id: 'chocolates', name: 'Sweet Moment', price: '+NRs 4,000', description: 'Pairs the box with 6 handcrafted artisan truffles.' },
        { id: 'flowers', name: 'Eternal Bloom', price: '+NRs 8,000', description: 'Includes preserved roses that last for one year.' },
    ]

    const handleAddToCart = () => {
        addItem({
            material,
            finish,
            package: pkg,
            engraving,
            price,
            quantity: 1
        })
        router.push('/cart')
    }

    return (
        <div className="min-h-screen bg-softStone flex flex-col">
            <Navigation />

            <main className="flex-grow pt-24 lg:pt-32 pb-16">
                <div className="container-custom">
                    {/* Breadcrumb / Back */}
                    <div className="mb-8">
                        <Link href="/" className="inline-flex items-center text-charcoal-500 hover:text-charcoal-900 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Home
                        </Link>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                        {/* Left: Product Preview (Sticky) */}
                        <div className="lg:col-span-7 lg:sticky lg:top-32">
                            <div className="relative h-[500px] lg:h-[700px] bg-white rounded-3xl shadow-soft flex items-center justify-center p-12 overflow-hidden border border-white/50">
                                <div className="absolute inset-0 bg-gradient-radial from-gray-50 to-white opacity-60" />

                                {/* The Dynamic Kinetic Box */}
                                <div className="w-full h-full relative z-10 flex items-center justify-center">
                                    <div className="w-full max-w-lg aspect-square">
                                        <KineticBox3D material={material} finish={finish} isOpen={true} />
                                    </div>
                                </div>

                                {/* Dynamic Price Tag Overlay */}
                                <div className="absolute top-8 right-8 z-20">
                                    <motion.div
                                        key={price}
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-4xl font-serif text-charcoal-900"
                                    >
                                        NRs {price.toLocaleString()}
                                    </motion.div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Configurator Controls */}
                        <div className="lg:col-span-5 space-y-12">
                            <div>
                                <h1 className="text-5xl font-serif text-charcoal-900 mb-4">Momento One</h1>
                                <p className="text-lg text-charcoal-600 leading-relaxed">
                                    The world's first kinetic engagement ring box. Engineered creates a moment of suspended animation before the reveal.
                                </p>
                            </div>

                            {/* Material Selection */}
                            <div className="space-y-6">
                                <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Select Material</span>
                                <div className="grid grid-cols-3 gap-4">
                                    {materials.map((m) => (
                                        <button
                                            key={m.id}
                                            onClick={() => setMaterial(m.id)}
                                            className={`relative aspect-square rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center p-4 ${material === m.id
                                                ? 'border-accent-500 bg-white ring-2 ring-accent-100 ring-offset-2'
                                                : 'border-transparent bg-white hover:bg-gray-50'
                                                }`}
                                        >
                                            <div className="w-12 h-12 rounded-full shadow-inner mb-3" style={{ backgroundColor: m.color }} />
                                            <span className="text-sm font-medium text-charcoal-900">{m.name}</span>
                                            <span className="text-xs text-charcoal-400 mt-1">{m.price}</span>

                                            {material === m.id && (
                                                <div className="absolute top-2 right-2 text-accent-500">
                                                    <Check className="w-5 h-5" />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Finish Selection */}
                            <div className="space-y-6">
                                <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Mechanism Finish</span>
                                <div className="flex flex-wrap gap-3">
                                    {finishes.map((f) => (
                                        <button
                                            key={f.id}
                                            onClick={() => setFinish(f.id)}
                                            className={`flex-1 min-w-[120px] flex items-center justify-center py-4 px-6 rounded-xl border transition-all ${finish === f.id
                                                ? 'border-accent-500 bg-white shadow-md text-charcoal-900'
                                                : 'border-gray-200 bg-white/50 text-charcoal-500 hover:border-gray-300'
                                                }`}
                                        >
                                            <div className="w-4 h-4 rounded-full mr-3 border border-black/5" style={{ backgroundColor: f.color }} />
                                            <span className="text-sm font-medium">{f.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Engraving */}
                            <div className="space-y-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center">
                                        <span className="text-sm font-medium text-charcoal-900 uppercase tracking-widest mr-2">Personalization</span>
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accent-50 text-accent-700">Optional</span>
                                    </div>
                                    <span className="text-sm text-accent-600 font-medium">+NRs 3,000</span>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Engrave initials or date (e.g., A & M)"
                                    value={engraving}
                                    onChange={(e) => setEngraving(e.target.value)}
                                    maxLength={20}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all outline-none bg-gray-50/50 font-serif text-lg placeholder:font-sans"
                                />
                            </div>

                            {/* Package Selection */}
                            <div className="space-y-6">
                                <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Curated Experience</span>
                                <div className="space-y-4">
                                    {packages.map((p) => (
                                        <div
                                            key={p.id}
                                            onClick={() => setPackage(p.id)}
                                            className={`flex items-start p-5 rounded-xl border cursor-pointer transition-all ${pkg === p.id
                                                ? 'border-accent-500 bg-white shadow-gentle ring-1 ring-accent-100'
                                                : 'border-gray-200 bg-white/50 hover:bg-white'
                                                }`}
                                        >
                                            <div className={`w-6 h-6 rounded-full border flex items-center justify-center mt-0.5 mr-5 shrink-0 transition-colors ${pkg === p.id ? 'border-accent-500 bg-accent-500' : 'border-gray-300'
                                                }`}>
                                                {pkg === p.id && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between mb-1">
                                                    <span className={`font-medium text-lg ${pkg === p.id ? 'text-charcoal-900' : 'text-charcoal-700'}`}>
                                                        {p.name}
                                                    </span>
                                                    <span className="text-base font-medium text-accent-600">{p.price}</span>
                                                </div>
                                                <p className="text-sm text-charcoal-500 leading-relaxed pr-8">{p.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Action */}
                            <div className="pt-8 border-t border-gray-200">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="text-sm text-charcoal-500">
                                        <p>Estimated Delivery</p>
                                        <p className="font-medium text-charcoal-900">Oct 15 - Oct 20</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-charcoal-500">Total</p>
                                        <p className="text-2xl font-serif text-charcoal-900">NRs {price.toLocaleString()}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    className="w-full py-5 bg-charcoal-900 text-white rounded-full font-medium text-lg hover:bg-charcoal-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden group"
                                >
                                    <span className="relative z-10">Add to Cart</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal-800 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </button>

                                <p className="text-center mt-4 text-xs text-charcoal-400 flex items-center justify-center">
                                    <Info className="w-3 h-3 mr-1" />
                                    30-day returns • Lifetime Warranty • Secure Checkout
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
