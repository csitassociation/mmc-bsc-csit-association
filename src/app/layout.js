import Header from './components/Header'
import './globals.css'
import { Inter } from 'next/font/google'
import '../assets/icons/bootstrap-icons/font/bootstrap-icons.css'
import Footer from './components/Footer'
import NextTopLoader from 'nextjs-toploader'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'MMC - BSc. CSIT Association',
    description: 'Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta name="theme-color" content="#06721C" ></meta>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" />
                <link href="https://fonts.googleapis.com/css2?family=Merienda:wght@300;400;500;600;700;800;900&family=Oswald:wght@200;300;400;500;600;700&family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap" rel="stylesheet" />
            </head>
            <body className={inter.className + ' selection:bg-primary selection:text-white'}>
                <NextTopLoader
                    color="#06721C"
                />
                {/* <Navigation /> */}
                <Header />
                <div className='px-5 md:px-0'>
                    {children}
                </div>
                <Footer />
            </body>
        </html>
    )
}
