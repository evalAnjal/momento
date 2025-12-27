'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Info } from 'lucide-react'
import { useProductStore, Material, Finish, Package } from '@/lib/store'
import KineticBox3D from './KineticBox3D'

export default function Personalization() {
    const {
        material, finish, package: pkg, price, engraving,
        setMaterial, setFinish, setPackage, setEngraving
    } = useProductStore()

    const materials: { id: Material; name: string; price: string; color: string }[] = [
        { id: 'walnut', name: 'Dark Walnut', price: 'Included', color: '#4A3728' },
        { id: 'obsidian', name: 'Obsidian Black', price: '+$50', color: '#1A1A1A' },
        { id: 'pearl', name: 'Pearl White', price: '+$50', color: '#F5F5F0' },
    ]

    const finishes: { id: Finish; name: string; color: string }[] = [
        { id: 'gold', name: '24K Gold', color: '#EAB308' },
        { id: 'rose-gold', name: 'Rose Gold', color: '#F472B6' },
        { id: 'silver', name: 'Sterling Silver', color: '#E5E7EB' },
    ]

    const packages: { id: Package; name: string; price: string; description: string }[] = [
        { id: 'solo', name: 'The Solo', price: 'Included', description: 'Just the kinetic box in a premium travel case.' },
        { id: 'chocolates', name: 'Sweet Moment', price: '+$40', description: 'Pairs the box with 6 handcrafted artisan truffles.' },
        { id: 'flowers', name: 'Eternal Bloom', price: '+$80', description: 'Includes preserved roses that last for one year.' },
    ]

    return (
        <section className="py-24 bg-softStone relative overflow-hidden">
            <div className="container-custom">
                <div className="grid lg:grid-cols-12 gap-12 items-center">

                    {/* Left: Product Preview */}
                    <div className="lg:col-span-7 relative h-[600px] bg-white rounded-3xl shadow-soft flex items-center justify-center p-12 overflow-hidden">

                        {/* Background Context */}
                        <div className="absolute inset-0 bg-gradient-radial from-gray-100 to-white opacity-50" />

                        {/* The Dynamic Kinetic Box */}
                        <div className="w-80 h-80 relative z-10">
                            <KineticBox3D material={material} finish={finish} isOpen={true} />
                        </div>

                        {/* Dynamic Price Tag */}
                        <div className="absolute top-8 right-8">
                            <motion.div
                                key={price}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="text-3xl font-serif text-charcoal-900"
                            >
                                ${price}
                            </motion.div>
                        </div>
                    </div>

                    {/* Right: Configurator Controls */}
                    <div className="lg:col-span-5 space-y-10">
                        <div>
                            <h2 className="text-4xl font-serif text-charcoal-900 mb-2">Design Your Momento</h2>
                            <p className="text-charcoal-500">Customize every detail to match their style.</p>
                        </div>

                        {/* Material Selection */}
                        <div className="space-y-4">
                            <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Box Material</span>
                            <div className="flex space-x-4">
                                {materials.map((m) => (
                                    <button
                                        key={m.id}
                                        onClick={() => setMaterial(m.id)}
                                        className={`relative w-16 h-16 rounded-full border-2 transition-all duration-300 ${material === m.id ? 'border-accent-500 ring-2 ring-accent-200 ring-offset-2' : 'border-transparent hover:scale-105'
                                            }`}
                                        style={{ backgroundColor: m.color }}
                                        title={m.name}
                                    >
                                        {material === m.id && (
                                            <span className="absolute inset-0 flex items-center justify-center text-white/80">
                                                <Check className="w-6 h-6 drop-shadow-md" />
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                            <p className="text-sm text-charcoal-600">
                                Selected: <span className="font-medium text-charcoal-900">{materials.find(m => m.id === material)?.name}</span>
                                <span className="text-charcoal-400 ml-2">{materials.find(m => m.id === material)?.price}</span>
                            </p>
                        </div>

                        {/* Finish Selection */}
                        <div className="space-y-4">
                            <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Mechanism Finish</span>
                            <div className="grid grid-cols-3 gap-3">
                                {finishes.map((f) => (
                                    <button
                                        key={f.id}
                                        onClick={() => setFinish(f.id)}
                                        className={`flex items-center justify-center py-3 px-4 rounded-xl border transition-all ${finish === f.id
                                                ? 'border-accent-500 bg-white shadow-md text-charcoal-900'
                                                : 'border-gray-200 bg-white/50 text-charcoal-500 hover:border-gray-300'
                                            }`}
                                    >
                                        <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: f.color }} />
                                        <span className="text-sm font-medium">{f.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Engraving */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Laser Engraving</span>
                                <span className="text-xs text-accent-600 font-medium">+$30</span>
                            </div>
                            <input
                                type="text"
                                placeholder="Enter initials or date (e.g., A & M)"
                                value={engraving}
                                onChange={(e) => setEngraving(e.target.value)}
                                maxLength={20}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all outline-none bg-white font-serif text-lg placeholder:font-sans"
                            />
                        </div>

                        {/* Package Selection */}
                        <div className="space-y-4">
                            <span className="text-sm font-medium text-charcoal-400 uppercase tracking-widest">Experience Package</span>
                            <div className="space-y-3">
                                {packages.map((p) => (
                                    <div
                                        key={p.id}
                                        onClick={() => setPackage(p.id)}
                                        className={`flex items-start p-4 rounded-xl border cursor-pointer transition-all ${pkg === p.id
                                                ? 'border-accent-500 bg-white shadow-soft ring-1 ring-accent-100'
                                                : 'border-gray-200 bg-white/50 hover:bg-white'
                                            }`}
                                    >
                                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 mr-4 shrink-0 ${pkg === p.id ? 'border-accent-500 bg-accent-500' : 'border-gray-300'
                                            }`}>
                                            {pkg === p.id && <div className="w-2 h-2 rounded-full bg-white" />}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-1">
                                                <span className={`font-medium ${pkg === p.id ? 'text-charcoal-900' : 'text-charcoal-700'}`}>
                                                    {p.name}
                                                </span>
                                                <span className="text-sm font-medium text-accent-600">{p.price}</span>
                                            </div>
                                            <p className="text-sm text-charcoal-500 leading-relaxed">{p.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Action */}
                        <div className="pt-6 border-t border-gray-200">
                            <button className="w-full py-4 bg-charcoal-900 text-white rounded-full font-medium text-lg hover:bg-charcoal-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                                Add to Cart — ${price}
                            </button>
                            <p className="text-center mt-4 text-xs text-charcoal-400 flex items-center justify-center">
                                <Info className="w-3 h-3 mr-1" />
                                Ships by October 15th. Free implementation of love.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
