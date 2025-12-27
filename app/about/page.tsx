import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Image from 'next/image'
import KineticBox3D from '@/components/KineticBox3D'

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-ivory">
            <Navigation />

            <main className="pt-32 pb-24">
                {/* Header */}
                <div className="container-custom mb-24 text-center">
                    <h1 className="text-5xl md:text-7xl font-serif text-charcoal-900 mb-8">The Art of <span className="italic text-accent-600">Waiting</span></h1>
                    <p className="text-xl text-charcoal-600 max-w-2xl mx-auto leading-relaxed">
                        We believe the moment before the question is as important as the answer itself.
                    </p>
                </div>

                {/* Story Section */}
                <div className="container-custom grid lg:grid-cols-2 gap-16 items-center mb-32">
                    <div className="aspect-[4/5] bg-warmGray-200 rounded-2xl relative overflow-hidden group flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-warmGray-200 to-warmGray-300" />
                        <div className="w-full h-full relative z-10 p-12">
                            <KineticBox3D material="obsidian" finish="gold" isOpen={true} />
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h2 className="text-3xl font-serif text-charcoal-900">Engineered Emotion</h2>
                        <div className="space-y-6 text-lg text-charcoal-600 font-light leading-relaxed">
                            <p>
                                Standard ring boxes are purely functional—a hinged lid, a velvet slot. They are designed for storage, not for the most important performance of your life.
                            </p>
                            <p>
                                Momento was born from a desire to slow down time. To create a mechanism that doesn't just open, but blooms. Our patented kinetic aperture mimics the opening of a camera lens or the petals of a flower, drawing the eye to the center.
                            </p>
                            <p>
                                Each box takes 14 hours to print and assemble by hand in our studio in Itahari, Nepal. We use aerospace-grade titanium for the mechanism and sustainable hardwoods for the enclosure.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Values Grid */}
                <div className="bg-white py-24">
                    <div className="container-custom">
                        <div className="grid md:grid-cols-3 gap-12">
                            <div className="text-center p-8">
                                <h3 className="text-xl font-serif text-charcoal-900 mb-4">Precision</h3>
                                <p className="text-charcoal-500">
                                    Tolerances within 0.1mm ensure the silent, fluid motion that defines the Momento experience.
                                </p>
                            </div>
                            <div className="text-center p-8 border-l border-r border-gray-100">
                                <h3 className="text-xl font-serif text-charcoal-900 mb-4">Sustainability</h3>
                                <p className="text-charcoal-500">
                                    We use reclaimed walnuts and biodegradable polymers, ensuring your love leaves a light footprint.
                                </p>
                            </div>
                            <div className="text-center p-8">
                                <h3 className="text-xl font-serif text-charcoal-900 mb-4">Legacy</h3>
                                <p className="text-charcoal-500">
                                    Built to last generations. A keepsake that can be passed down alongside the ring itself.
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
