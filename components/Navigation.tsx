'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ShoppingBag, Menu, X, ChevronRight } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const cartItems = useCartStore((state) => state.items)
    const cartCount = cartItems.length

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-white/80 backdrop-blur-md border-b border-black/5 py-4'
                    : 'bg-transparent py-6'
                    }`}
            >
                <div className="container-custom flex items-center justify-between">
                    <Link href="/" className="relative z-50 group">
                        <span className={`font-serif text-2xl tracking-tight transition-colors duration-300 ${isScrolled || isMobileMenuOpen ? 'text-charcoal-900' : 'text-charcoal-900'
                            }`}>
                            Momento
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-12">
                        <Link href="/about" className="text-sm font-medium text-charcoal-600 hover:text-charcoal-900 transition-colors tracking-wide">
                            Story
                        </Link>
                        <Link href="/gallery" className="text-sm font-medium text-charcoal-600 hover:text-charcoal-900 transition-colors tracking-wide">
                            Gallery
                        </Link>
                        <Link href="/contact" className="text-sm font-medium text-charcoal-600 hover:text-charcoal-900 transition-colors tracking-wide">
                            Contact
                        </Link>
                        <Link href="/cart" className="flex items-center space-x-2 text-charcoal-900 hover:text-gold-600 transition-colors">
                            <ShoppingBag className="w-5 h-5" />
                            <span className="text-sm font-medium">Cart ({cartCount})</span>
                        </Link>
                        <Link
                            href="/product"
                            className="bg-charcoal-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-600 transition-all duration-300 shadow-lg hover:shadow-gold-200/50"
                        >
                            Shop Momento
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden relative z-50 p-2 text-charcoal-900"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col space-y-8">
                            <Link
                                href="/about"
                                className="flex items-center justify-between text-2xl font-serif text-charcoal-900 border-b border-black/5 pb-4"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Story
                                <ChevronRight className="w-5 h-5 opacity-40" />
                            </Link>
                            <Link
                                href="/gallery"
                                className="flex items-center justify-between text-2xl font-serif text-charcoal-900 border-b border-black/5 pb-4"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Gallery
                                <ChevronRight className="w-5 h-5 opacity-40" />
                            </Link>
                            <Link
                                href="/contact"
                                className="flex items-center justify-between text-2xl font-serif text-charcoal-900 border-b border-black/5 pb-4"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Contact
                                <ChevronRight className="w-5 h-5 opacity-40" />
                            </Link>
                            <div className="pt-8">
                                <Link
                                    href="/product"
                                    className="block w-full text-center bg-charcoal-900 text-white px-6 py-4 rounded-full text-lg font-medium"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Shop Momento
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
