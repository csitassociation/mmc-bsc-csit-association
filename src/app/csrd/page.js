import Link from "next/link";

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
                                <Link href="/csrd" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">CSRD</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> CSRD</span>
                </h2>

                <div className="flex mb-16">
                    <p className="text-justify text-black/80">
                        Center for Scientific Research and Development (CSRD) is a research center established under the joint administration of the Department of B.Sc. CSIT and MMC BSc. CSIT Association. The center is established to promote research activities among the students and faculty members of the department. The center is run by the students under the guidance of the faculty members.
                    </p>
                </div>
            </div>
        </>
    )
}

export const metadata = {
    title: 'CSRD - MMC BSc. CSIT Association',
    description: 'Center for Scientific Research and Development (CSRD) is a research center established under the joint administration of the Department of B.Sc. CSIT and MMC BSc. CSIT Association. The center is established to promote research activities among the students and faculty members of the department. The center is run by the students under the guidance of the faculty members.',
    image: '/csrd-og.png',
    openGraph: {
        type: 'website',
        locale: 'en_IE',
        title: 'CSRD - MMC BSc. CSIT Association',
        description: 'Center for Scientific Research and Development (CSRD) is a research center established under the joint administration of the Department of B.Sc. CSIT and MMC BSc. CSIT Association. The center is established to promote research activities among the students and faculty members of the department. The center is run by the students under the guidance of the faculty members.',
        images: [
            '/csrd-og.png',
        ],
    },
}