import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import KineticBox3D from '@/components/KineticBox3D'

export default function GalleryPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            <main className="pt-32 pb-24">
                <div className="container-custom mb-16">
                    <h1 className="text-5xl font-serif text-charcoal-900">Gallery</h1>
                    <p className="text-charcoal-500 mt-4">Real moments, captured in motion.</p>
                </div>

                <div className="container-custom">
                    {/* Masonry-style Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {/* Large Feature Item - The Proposal */}
                        <div className="md:col-span-2 aspect-[16/9] bg-warmGray-100 rounded-xl overflow-hidden relative group cursor-pointer flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-warmGray-100 to-warmGray-200" />
                            <div className="w-64 h-64 md:w-80 md:h-80 relative z-10 transform group-hover:scale-105 transition-transform duration-700">
                                <KineticBox3D material="walnut" finish="gold" isOpen={true} />
                            </div>
                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <span className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-charcoal-900 font-medium text-sm shadow-sm">
                                    The Proposal (Paris, 2024)
                                </span>
                            </div>
                        </div>

                        {/* Portrait Item - Obsidian */}
                        <div className="aspect-[3/4] bg-softStone rounded-xl overflow-hidden relative group cursor-pointer flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
                            <div className="w-48 h-48 relative z-10">
                                <KineticBox3D material="obsidian" finish="silver" isOpen={false} />
                            </div>
                        </div>

                        {/* Standard Item - Pearl */}
                        <div className="aspect-square bg-accent-50 rounded-xl overflow-hidden relative group cursor-pointer flex items-center justify-center">
                            <div className="w-40 h-40 relative z-10">
                                <KineticBox3D material="pearl" finish="rose-gold" isOpen={true} />
                            </div>
                        </div>

                        {/* Portrait Item - Macro Detail */}
                        <div className="md:row-span-2 aspect-[3/4] bg-charcoal-900 rounded-xl overflow-hidden relative group cursor-pointer flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-b from-charcoal-800 to-black" />
                            <div className="w-64 h-64 relative z-10 scale-150 opacity-80">
                                <KineticBox3D material="obsidian" finish="gold" isOpen={true} />
                            </div>
                            <div className="absolute bottom-8 text-center">
                                <span className="text-white/40 font-serif italic text-xl">Precision Engineering</span>
                            </div>
                        </div>

                        {/* Standard Item - Walnut */}
                        <div className="aspect-square bg-sage-50 rounded-xl overflow-hidden relative group cursor-pointer flex items-center justify-center">
                            <div className="w-40 h-40 relative z-10">
                                <KineticBox3D material="walnut" finish="silver" isOpen={false} />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
