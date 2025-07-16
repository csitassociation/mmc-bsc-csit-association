import Image from "next/image";
import Link from "next/link";

export default function Page() {
    // software, security, ai, art, sports,  
    const data = [
        {
            title: "Software Club",
            image: "/assets/clubs/4.png",
        },
        {
            title: "Security Club",
            image: "/assets/clubs/5.png",
        },
        {
            title: "Art Club",
            image: "/assets/clubs/6.png",
        },
        {
            title: "AI Club",
            image: "/assets/clubs/7.png",
        },
        {
            title: "Sports Club",
            image: "/assets/clubs/8.png",
        },
    ];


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
                                <Link href="/clubs" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">Clubs</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> Clubs</span>
                </h2>

                <div className="flex mb-16">
                    <p className="text-justify text-black/80">
                        MMC - BSc. CSIT Association handles various student clubs formed under the joint administration with the Department of B.Sc. CSIT at Mechi Multiple Campus. The clubs are formed to provide students with a platform to explore their interests and develop their skills. The clubs and committees are run by the students under the guidance of the faculty members.
                    </p>
                </div>

                <div className="flex flex-col items-center gap-8 mb-16">
                    <div className="flex flex-col justify-center w-full gap-8 md:flex-row">
                        {data.slice(0, 2).map((item, index) => (
                            <Image
                                key={index}
                                src={item.image}
                                alt={item.title}
                                className="rounded w-[400px] h-auto"
                                width={500}
                                height={500}
                            />
                        ))}
                    </div>
                    <div className="flex flex-col justify-center w-full gap-8 md:flex-row">
                        {data.slice(2).map((item, index) => (
                            <Image
                                key={index + 2}
                                src={item.image}
                                alt={item.title}
                                className="rounded w-[400px] h-auto"
                                width={500}
                                height={500}
                            />
                        ))}
                    </div>
                    <Link href={'/clubs/apply'}>
                        <button className="px-8 py-3 mx-auto my-4 font-bold text-white transition duration-300 ease-in-out transform rounded-full shadow-lg lg:mx-0 bg-primary focus:outline-none focus:shadow-outline hover:scale-105">
                            Apply Now
                        </button>
                    </Link>
                </div>




                {/* <h3 className="mt-8 text-2xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-3xl">
                    Applications opening soon for the following clubs:
                </h3>

                <ul className="mt-4 list-disc list-inside text-black/80">
                    <li>Software Club</li>
                    <li>Sports Club</li>
                    <li>Security Club</li>
                    <li>Art Club</li>
                    <li>AI Club</li>
                </ul> */}

            </div>
        </>
    )
}