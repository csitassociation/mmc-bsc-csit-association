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
                                <Link href="/about" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">About</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">About
                    <span className="text-primary"> Us</span>
                </h2>


                <div className="flex flex-col items-center justify-center w-full px-4 py-16 mx-auto bg-white border border-gray-200 rounded-lg shadow-sm md:px-10 lg:px-12 md:flex-row md:py-12">
                    <div className="w-full md:w-1/2">
                        <div className="flex flex-col items-start justify-center w-full h-full pr-4 mb-10 md:pr-16 md:mb-0 md:items-start md:justify-center">
                            <h4 className="mb-2 text-2xl font-bold leading-none tracking-tight text-gray-900 font-oswald md:text-3xl">Who We Are</h4>
                            <p className="pr-0 mb-3 text-base text-gray-600 md:text-lg">
                                We are a team of passionate people whose goal is to improve everyone's life through disruptive products. We build great products to solve your business problems.
                            </p>
                            <p className="pr-0 mb-3 text-base text-gray-600 md:text-lg">
                                Our products are designed for small to medium size companies willing to optimize their performance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}