import Image from "next/image";
import Link from "next/link";
import Nodata from '../../assets/illustrations/nodata.svg';

export default function Page() {
    return (
        <>
            <div className="flex flex-col max-w-screen-xl mx-auto ">
                <nav className="flex mt-4" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li className="inline-flex items-center">
                            <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary">
                                <svg className="w-3 h-3 mr-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                                </svg>
                                Home
                            </Link>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <svg className="w-3 h-3 mx-1 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                </svg>
                                <Link href="/tshirt-application" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">Tshirt Application</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> T-shirt Application</span>
                </h2>

                {/* application closed */}
                <div className="flex flex-col items-center justify-center gap-5 my-16">
                    <Image className="w-32 h-auto" src={Nodata} width={300} height={300} alt="application closed" />
                    <h1 className="text-3xl font-bold text-center text-gray-900">Application Closed</h1>
                    <p className="mt-2 text-sm text-center text-gray-500">Application for T-shirt is closed. Please contact t-shirt coordinator for more information.</p>
                </div>

                {/* <CenteredIframe /> */}

            </div>
        </>
    )
}

const CenteredIframe = () => {
    return (
        <div className="flex items-center justify-center mt-10">
            <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSedusGbQ9_sSn1a5XbMXdhtlB8O_rQ-gBu7ken0cHZpsGAh9A/viewform?embedded=true"
                width="100%"
                height="100%"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
                className="w-full h-full"
            >
                Loading…
            </iframe>
        </div>
    );
};

export const metadata = {
    title: 'T-shirt Application - MMC BSc. CSIT Association',
    description: 'Apply for Departmental T-shirt of B.Sc. CSIT at Mechi Multiple Campus.',
    openGraph: {
        type: 'website',
        locale: 'en_IE',
        title: 'T-shirt Application - MMC BSc. CSIT Association',
        description: 'Apply for Departmental T-shirt of B.Sc. CSIT at Mechi Multiple Campus.',
        images: [
            '/tshirt-og.png'
        ]
    },
}