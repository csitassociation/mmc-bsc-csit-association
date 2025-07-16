import Image from "next/image"
import Link from "next/link"
import ITAudit from '../../../assets/itaudit.png'
import CSRD from '../../../assets/csrdinvert.png'
import Clubs from '../../../assets/clubs.png'

export default function Activities() {
    const activities = [
        {
            title: 'MMC IT Audit',
            description: 'MMC IT Audit is a program that aims to assess the IT infrastructure of Mechi Multiple Campus. The program is conducted by the MMC - BSc. CSIT Association in collaboration with the IT Department of Mechi Multiple Campus. The program is conducted annually.',
            image: ITAudit,
            link: '/',
        },
        {
            title: 'CSRD',
            description: 'The Center for Scientific Research and Development (CSRD) is a research and development center established by the MMC - BSc. CSIT Association. The center aims to conduct research and development activities in the field of software engineering and computer science. The center also aims to provide software development services to the local community.',
            image: CSRD,
            link: '/',
        },
        {
            title: 'Departmental Clubs',
            description: 'The MMC - BSc. CSIT Association has established departmental clubs to facilitate extracurricular activities. Clubs such as Software Club, Security Club, AI Club, Music Club, etc. are being established to facilitate extracurricular activities. The clubs are managed by the MMC - BSc. CSIT Association.',
            image: Clubs,
            link: '/',
        }
    ]
    return (
        <>
            <section className="py-8">
                <div className="container max-w-screen-xl mx-auto space-y-5">
                    <h2 className="text-2xl font-medium uppercase font-oswald text-primary">Ongoing Activities</h2>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {
                            activities.map((activity, index) => (
                                <>
                                    <div className="flex flex-col items-start justify-between max-w-sm bg-white border border-gray-200 rounded-lg">
                                        <div>
                                            <Link href={activity.link}>
                                                <Image
                                                    class="rounded-t-lg"
                                                    src={activity.image}
                                                    alt=""
                                                    height={500}
                                                    width={500}
                                                />
                                            </Link>
                                            <div class="p-5 flex flex-col justify-between items-start">
                                                <h5 class="mb-2 text-2xl font-bold tracking-tight text-primary font-oswald uppercase ">
                                                    {activity.title}
                                                </h5>
                                                <p class="mb-3 font-normal text-gray-700">
                                                    {activity.description}
                                                </p>
                                            </div>
                                        </div>
                                        <a href="#" class="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-primary rounded-lg hover:bg-secondary focus:ring-4 focus:outline-none focus:ring-blue-300 uppercase hover:underline m-5">
                                            Learn more
                                            <svg class="w-3.5 h-3.5 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                                            </svg>
                                        </a>
                                    </div>
                                </>
                            ))
                        }
                    </div>
                </div>
            </section>
        </>
    )
}