import Hero from "./components/home/hero"
import Intro from "./components/home/intro"
import { Values } from "./components/home/values"
import Committee from "./components/home/committee"
import Activities from "./components/home/activities"
import Membership from "./components/home/membership"
import { Mission } from "./components/home/drawings"

export default function Home() {
    return (
        <>
            <Hero />
            <Intro />
            <Mission />
            <Values />
            <Committee />
            <Activities />
            <Membership />
        </>
    )
}

export const metadata = {
    title: 'Home - MMC - B.Sc. CSIT Association',
    description: 'Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.',
    openGraph: {
        type: 'website',
        locale: 'en_IE',
        title: 'Home - MMC - B.Sc. CSIT Association',
        description: 'Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.',
        images: ['/og-image.png'],
    },
}
