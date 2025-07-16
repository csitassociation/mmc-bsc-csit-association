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
                                <Link href="/admission" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">Admission</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> Admission</span>
                </h2>

                <div className="flex flex-col items-start gap-5 mb-16">
                    <p className="text-justify text-black/80">
                        Applications to study B.Sc. CSIT at Mechi Multiple Campus are currently open. The admission process is conducted by the Institute of Science and Technology (IOST), Tribhuvan University. The admission process is conducted in two phases. The first phase is the entrance examination conducted by the Institute of Science and Technology, Tribhuvan University. The second phase is the interview conducted by the Department of B.Sc. CSIT, Mechi Multiple Campus. The total marks for the entrance examination is 100 and is conducted in the English language. The interview is conducted in the college premises.
                    </p>

                    <p className="text-justify text-black/80">
                        Reach us for more information regarding the admission process. The MMC - BSc. CSIT Association also terminally conducts mock tests for the entrance examination. The mock tests are conducted in the college premises and are open to students who have applied for the entrance examination. Follow us on our social media handles to stay updated about the upcoming mock tests.
                    </p>

                    <div className="flex items-center gap-5">
                        <Link href='/contact' className="px-4 py-2 text-sm font-medium text-white rounded-md bg-primary hover:bg-primary/90">
                            Contact Us
                        </Link>
                        <Link href='https://facebook.com/mmcbsccsit' className="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-md hover:bg-blue-700">
                            Facebook
                        </Link>
                        <Link href='mailto:mail@csitassociation.org' className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-gray-700">
                            Email
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}