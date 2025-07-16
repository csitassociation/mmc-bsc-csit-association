import Activities from "./components/home/activities"
import Hero from "./components/home/hero"
import Intro from "./components/home/intro"
import Membership from "./components/home/membership"
import { Values } from "./components/home/values"

export default function Home() {
    return (
        <>
            <Hero />
            <Intro />
            <Values />
            <Membership />
            <Activities />
        </>
    )
}

export const metadata = {
    title: 'Home - MMC BSc. CSIT Association',
    description: 'Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.',
    image: '/og-image.png',
    openGraph: {
        type: 'website',
        locale: 'en_IE',
        title: 'Home - MMC BSc. CSIT Association',
        description: 'Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.',
        images: [
            '/og-image.png',
        ],
    },
}