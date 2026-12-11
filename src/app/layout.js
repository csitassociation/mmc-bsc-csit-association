import './globals.css'
import '../assets/icons/bootstrap-icons/font/bootstrap-icons.css'
import { Inter, Bodoni_Moda, Caveat } from 'next/font/google'
import NextTopLoader from 'nextjs-toploader'
import Header from './components/Header'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import { InkDefs } from './components/art'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' })
const serif = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif', adjustFontFallback: false })
const hand = Caveat({ subsets: ['latin'], variable: '--font-hand' })

// Arriving from /plain via "I like CSS": start covered in ink, then wipe it away (see globals.css).
const inkIn = "try{if(sessionStorage.getItem('ink')){sessionStorage.removeItem('ink');document.documentElement.classList.add('ink-in')}}catch(e){}"

const noJs = '[data-reveal]{opacity:1!important;transform:none!important}.line-art path{stroke-dashoffset:0!important}.line-art text{opacity:1!important}'

export const metadata = {
    title: 'MMC - B.Sc. CSIT Association',
    description: 'Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${sans.variable} ${serif.variable} ${hand.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: inkIn }} />
                <meta name="theme-color" content="#0B3D1A" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500&display=swap" rel="stylesheet" />
                <noscript><style>{noJs}</style></noscript>
            </head>
            <body className="font-sans antialiased">
                <InkDefs />
                <NextTopLoader color="#06721C" showSpinner={false} />
                <Header />
                <main>{children}</main>
                <Footer />
                <Reveal />
            </body>
        </html>
    )
}
