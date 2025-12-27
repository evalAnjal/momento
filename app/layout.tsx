import type { Metadata } from 'next'
import { Inter, Crimson_Text } from 'next/font/google'
import './globals.css'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

const crimsonText = Crimson_Text({
    weight: ['400', '600', '700'],
    subsets: ['latin'],
    variable: '--font-crimson',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Momento | The Kinetic Ring Box',
    description: 'A masterpiece of engineering and emotion. The ultimate way to present a ring.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${crimsonText.variable}`}>
            <body className="bg-ivory text-charcoal-900 font-sans antialiased selection:bg-gold-200 selection:text-charcoal-900">
                {children}
            </body>
        </html>
    )
}
