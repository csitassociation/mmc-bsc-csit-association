import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    return (
        <>
            <footer className="w-full bg-white border-t">
                {/* <div className="max-w-screen-xl mx-auto">
                    <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-4">
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Company</h2>
                            <ul className="font-medium text-gray-500">
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">About</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Careers</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Brand Center</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Blog</a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Help center</h2>
                            <ul className="font-medium text-gray-500">
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Discord Server</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Twitter</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Facebook</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Contact Us</a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Legal</h2>
                            <ul className="font-medium text-gray-500">
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Privacy Policy</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Licensing</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Terms &amp; Conditions</a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Download</h2>
                            <ul className="font-medium text-gray-500">
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">iOS</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Android</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Windows</a>
                                </li>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">MacOS</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div> */}


                <div className="flex flex-col max-w-screen-xl gap-16 py-20 m-auto mx-auto md:flex-row">
                    <div className="md:w-[20%] w-full flex flex-col">
                        {/* image */}
                        <div className="flex items-center gap-3 px-5 md:px-0">
                            <Image src={require('../../assets/logo.png')} alt="Trek Nepal logo" className="w-32" />
                        </div>
                        {/* <p className="mt-4 text-xs text-justify text-black bg-blend-multiply">
                            MMC - BSc. CSIT Association is a non-profit organization of students studying BSc. CSIT at Mechi Multiple Campus, Bhadrapur, Jhapa, Nepal. The association is formed to promote the academic and professional development of the students.
                        </p> */}
                    </div>

                    <div className='flex flex-col gap-10 bg-white/70 backdrop-blur-sm rounded-lg w-full p-5 md:p-0 md:w-[80%] md:bg-white/0 md:backdrop-blur-0'>
                        <div className="grid grid-cols-2 gap-16 md:grid-cols-4">
                            <div>
                                <h2 className="mb-6 text-sm font-semibold uppercase text-primary">Utility</h2>
                                <ul className="text-sm text-black">
                                    <li className="mb-4">
                                        <Link href="/tshirt-application" className="hover:underline">T-shirt Application</Link>
                                    </li>
                                    <li className="mb-4">
                                        <a href="/admission" className="hover:underline">Admission</a>
                                    </li>
                                    <li className="mb-4">
                                        <a target='_blank' href="https://csitrequirement.vercel.app/" className="hover:underline">
                                            Eligibility Checker
                                        </a>
                                    </li>
                                    {/* <li className="mb-4">
                                        <a target='_blank' href="https://pretest.csitassociation.org" className="hover:underline">
                                            Pre-Test
                                        </a>
                                    </li> */}
                                </ul>
                            </div>
                            <div>
                                <h2 className="mb-6 text-sm font-semibold uppercase text-primary">Useful</h2>
                                <ul className="text-sm text-black">
                                    <li className="mb-4">
                                        <Link href="/organization" className="hover:underline">Organization</Link>
                                    </li>
                                    <li className="mb-4">
                                        <Link href="/contact" className="hover:underline">Contact</Link>
                                    </li>
                                    <li className="mb-4">
                                        <Link href="https://facebook.com/mmcbsccsit" className="hover:underline">Facebook</Link>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h2 className="mb-6 text-sm font-semibold uppercase text-primary">Resources</h2>
                                <ul className="text-sm text-black">
                                    <li className="mb-4">
                                        <Link href="https://csrd.csitassociation.org/" target='_blank' className="hover:underline">CSRD</Link>
                                    </li>
                                    <li className="mb-4">
                                        <Link href="/clubs" className="hover:underline">Clubs</Link>
                                    </li>
                                    <li className="mb-4">
                                        <Link href="/it-audit" className="hover:underline">IT Audit</Link>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h2 className="mb-6 text-sm font-semibold uppercase text-primary">
                                    Downloads
                                </h2>
                                <ul className="text-sm text-black">
                                    <li className="mb-4">
                                        <a download={true} href="/internship-survey-2023.pdf" className="underline text-primary">Internship Survey 2023 <i className='ml-1 bi bi-download text-primary'></i></a>
                                    </li>

                                </ul>
                            </div>
                        </div>

                        {/* <div>
                            <h2 className="mb-6 text-sm font-semibold uppercase text-primary">
                                Our Agents
                            </h2>
                            <div className="grid gap-5 grid-cols1 md:grid-cols-3">
                                <div className='flex items-center gap-3 p-3 text-black border rounded-lg bg-white/60 backdrop-blur-sm'>
                                    <Image src={require('../assets/icons/avatar.svg')} alt="Phone" className="w-16 h-16 rounded-full" />
                                    <div className='flex flex-col'>
                                        <p className="text-lg">Mr. Falaano</p>
                                        <a href="tel:+977-984-1234567" className="text-sm hover:underline">+977-984-1234567</a>
                                        <a href='https://api.whatsapp.com/send?phone=9851102825' target='_blank' className='mt-1 text-green-600'>
                                            <i className="bi bi-whatsapp"></i> Contact
                                        </a>
                                    </div>

                                </div>
                                <div className='flex items-center gap-3 p-3 text-black border rounded-lg bg-white/60 backdrop-blur-sm'>
                                    <Image src={require('../assets/icons/avatar.svg')} alt="Phone" className="w-16 h-16 rounded-full" />
                                    <div className='flex flex-col'>
                                        <p className="text-lg">Mr. Falaano</p>
                                        <p className="text-sm">USA</p>
                                        <a href="tel:+977-984-1234567" className="text-sm hover:underline">+977-984-1234567</a>
                                        <a href='https://api.whatsapp.com/send?phone=9851102825' target='_blank' className='mt-1 text-green-600'>
                                            <i className="bi bi-whatsapp"></i> Contact
                                        </a>
                                    </div>

                                </div>
                                <div className='flex items-center gap-3 p-3 text-black border rounded-lg bg-white/60 backdrop-blur-sm'>
                                    <Image src={require('../assets/icons/avatar.svg')} alt="Phone" className="w-16 h-16 rounded-full" />
                                    <div className='flex flex-col'>
                                        <p className="text-lg">Mr. Falaano</p>
                                        <a href="tel:+977-984-1234567" className="text-sm hover:underline">+977-984-1234567</a>
                                        <a href='https://api.whatsapp.com/send?phone=9851102825' target='_blank' className='mt-1 text-green-600'>
                                            <i className="bi bi-whatsapp"></i> Contact
                                        </a>
                                    </div>

                                </div>

                            </div>
                        </div> */}
                    </div>
                </div>

                <div className="w-full px-5 bg-gray-100 border-t border-gray-200">
                    <div className="items-center justify-between hidden max-w-screen-xl py-6 mx-auto md:flex">
                        <span className="text-xs text-gray-500 sm:text-center">©
                            {' ' + new Date().getFullYear() + ' '}
                            MMC - BSc. CSIT Association. All rights reserved.
                        </span>
                        <div className="text-xs text-right text-gray-500">
                            Developed at CSRD, Mechi Multiple Campus.
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center py-6 md:hidden">
                        <div className="text-xs text-gray-500 sm:text-center">©
                            {' ' + new Date().getFullYear() + ' '}
                            MMC - BSc. CSIT Association. All rights reserved.
                        </div>
                        <div className="text-xs text-right text-gray-500">
                            Developed at CSRD, Mechi Multiple Campus.
                        </div>
                    </div>
                </div>

            </footer>

        </>
    )
}