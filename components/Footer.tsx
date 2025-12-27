'use client'

export default function Footer() {
  return (
    <footer className="bg-charcoal-800 text-ivory py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="font-serif text-3xl text-accent-300 mb-4">Momento</div>
            <p className="text-ivory/80 font-light leading-relaxed">Designed for meaningful moments</p>
          </div>
          
          <div className="text-center md:text-right space-y-2">
            <p className="text-ivory/80 font-light">hello@momento.com</p>
            <p className="text-ivory/60 font-light text-sm">Handcrafted with care in Nepal</p>
            <a 
              href="#" 
              className="inline-block text-accent-300 hover:text-accent-400 transition-colors duration-300 font-light"
            >
              @momento
            </a>
          </div>
        </div>
        
        <div className="border-t border-ivory/20 mt-12 pt-8 text-center">
          <p className="text-ivory/60 text-sm font-light">
            © 2025 Momento. Designed with care for eternal moments.
          </p>
        </div>
      </div>
    </footer>
  )
}
