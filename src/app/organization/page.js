"use client"

import Link from "next/link";
import Current from "../../assets/080081-1.jpg"
import Image from "next/image";
import Bhaskar from "../../assets/tenure080081/Bhaskar.png"
import Dipesh from "../../assets/tenure080081/Dipesh.png"
import Abhishek from "../../assets/tenure080081/Abhishek.png"
import Pukar from "../../assets/tenure080081/Pukar.png"
import Prabidhi from "../../assets/tenure080081/Prabidhi.png"
import Rachana from "../../assets/tenure080081/Rachana.jpg"
import Alaka from "../../assets/tenure080081/Alaka.png"
import Jigyasha from "../../assets/tenure080081/Jigyasha.jpg"
import Kobin from "../../assets/tenure080081/Kobin.png"
import Diksha from "../../assets/tenure080081/Dikshya.png"
import Yogen from "../../assets/tenure080081/Yogen.png"
import Samrat from "../../assets/tenure080081/Samrat.png"
import Hridayadev from "../../assets/tenure080081/Hridayadev.png"
import Aloj from "../../assets/tenure080081/Aloj.png"
import Saugat from "../../assets/tenure080081/Saugat.png"
import Neeraj from "../../assets/tenure080081/Neeraj.png"
import Samisha from "../../assets/tenure080081/Samisha.png"

import { useState } from "react";

export default function Page() {

    const team = [
        // {
        //     id: 1,
        //     name: 'Bhaskar Rijal',
        //     designation: 'President',
        //     image: Bhaskar,
        //     batch: '077',
        //     email: 'mail@bhaskarrijal.me',
        //     phone: '9862775192',
        // },
        {
            id: 2,
            name: 'Dipesh Khatiwada',
            designation: 'Vice President',
            image: Dipesh,
            batch: '076',
            email: 'deepeshkhatiwada0@gmail.com',
            phone: '9814007282',
        },
        {
            id: 3,
            name: 'Pukar Bajgain',
            designation: 'Secretary',
            image: Pukar,
            batch: '077',
            email: 'mail@pukarbajgai.info.np',
            phone: '9762233944',
        },
        {
            id: 4,
            name: 'Abhishek Tiwari',
            designation: 'Secretary',
            image: Abhishek,
            batch: '078',
            email: 'me@mrabhyasi.com',
            phone: '9842105110',
        },
        {
            id: 5,
            name: 'Prabidhi Pokharel',
            designation: 'Treasurer',
            image: Prabidhi,
            batch: '079',
            email: 'aatrayaprabidhi@gmail.com',
            phone: '9844839710',
        },
        {
            id: 6,
            name: 'Alaka Dahal',
            designation: 'Executive Member',
            image: Alaka,
            batch: '077',
            email: 'me@alakadahal.me',
            phone: '9842071021',
        },
        {
            id: 7,
            name: 'Rachana Shrestha',
            designation: 'Executive Member',
            image: Rachana,
            batch: '077',
            email: 'rachnastha912@gmail.com',
            phone: '9825963078',
        },
        {
            id: 8,
            name: 'Jigyasha Dahal',
            designation: 'Executive Member',
            image: Jigyasha,
            batch: '078',
            email: 'Jigyashadahal@gmail.com',
            phone: '9814918360',
        },
        {
            id: 9,
            name: 'Kobin Neupane',
            designation: 'Executive Member',
            image: Kobin,
            batch: '078',
            email: 'kobinneupane@gmail.com',
            phone: '9842071600',
        },
        {
            id: 10,
            name: 'Diksha Pradhan',
            designation: 'Executive Member',
            image: Diksha,
            batch: '078',
            email: 'pradhandiksha2004@gmail.com',
            phone: '9807967832',
        },
        {
            id: 11,
            name: 'Yogen Shrestha',
            designation: 'Executive Member',
            image: Yogen,
            batch: '078',
            email: 'yogenstha520@gmail.com',
            phone: '9815074927',
        },
        {
            id: 12,
            name: 'Samrat Paudel',
            designation: 'Executive Member',
            image: Samrat,
            batch: '076',
            email: 'aatreyasamrat@gmail.com',
            phone: '9810479122',
        },
        {
            id: 13,
            name: 'Hridayadev Dhungana',
            designation: 'Executive Member',
            image: Hridayadev,
            batch: '079',
            email: 'hridayadev.dhungana@gmail.com',
            phone: '9867992408',
        },
        {
            id: 14,
            name: 'Aloj Oli',
            designation: 'Executive Member',
            image: Aloj,
            batch: '076',
            email: 'aloj2056@gmail.com',
            phone: '9804986162',
        },
        {
            id: 15,
            name: 'Saugat Gautam',
            designation: 'Executive Member',
            image: Saugat,
            batch: '076',
            email: 'saugat.gautam2002@gmail.com',
            phone: '9817992291',
        },
        {
            id: 16,
            name: 'Neeraj Gautam',
            designation: 'Executive Member',
            image: Neeraj,
            batch: '079',
            email: 'reaperneeraj@gmail.com',
            phone: '9816971691',
        },
        {
            id: 17,
            name: 'Samisha Yonghang',
            designation: 'Executive Member',
            image: Samisha,
            batch: '079',
            email: 'sameshayonghang151@gmail.com',
            phone: '9841192708',
        },
    ];

    const tenure079080 = [
        {
            id: 1,
            name: 'Sandeep Acharya',
            designation: 'President',
            batch: '076',
        },
        {
            id: 2,
            name: 'Bhaskar Rijal',
            designation: 'Vice President',
            batch: '077',
        },
        {
            id: 3,
            name: 'Pukar Bajgain',
            designation: 'Secretary',
            batch: '077',
        },
        {
            id: 4,
            name: 'Samrat Paudel',
            designation: 'Secretary',
            batch: '076',
        },
        {
            id: 5,
            name: 'Jigyasha Dahal',
            designation: 'Treasurer',
            batch: '078',
        },
        {
            id: 6,
            name: 'Ankita Gurung',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 7,
            name: 'Abhishek Tiwari',
            designation: 'Executive',
            batch: '078',
        },
        {
            id: 8,
            name: 'Srijana Kattel',
            designation: 'Executive',
            batch: '078',
        },
        {
            id: 9,
            name: 'Dipesh Khatiwada',
            designation: 'Executive',
            batch: '076',
        },
        {
            id: 10,
            name: 'Bishwa K. Poudel',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 11,
            name: 'Kobin Neupane',
            designation: 'Executive',
            batch: '078',
        },
        {
            id: 12,
            name: 'Alaka Dahal',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 13,
            name: 'Rachana Shrestha',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 14,
            name: 'Aloz Oli',
            designation: 'Executive',
            batch: '076',
        },
        {
            id: 15,
            name: 'Saugat Gautam',
            designation: 'Executive',
            batch: '076',
        },
    ];

    const tenure078079 = [
        {
            id: 1,
            name: 'Nischal Budhathoki',
            designation: 'President',
            batch: '075',
        },
        {
            id: 2,
            name: 'Utsav Ghimire',
            designation: 'Vice President',
            batch: '075',
        },
        {
            id: 3,
            name: 'Sandeep Acharya',
            designation: 'Secretary',
            batch: '076',
        },
        {
            id: 4,
            name: 'Alaka Dahal',
            designation: 'Treasurer',
            batch: '077',
        },
        {
            id: 5,
            name: 'Bhaskar Rijal',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 6,
            name: 'Urmila Rajbanshi',
            designation: 'Executive',
            batch: '076',
        },
        {
            id: 7,
            name: 'Uttam Pradhan',
            designation: 'Executive',
            batch: '076',
        },
        {
            id: 8,
            name: 'Madhuri Rajbanshi',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 9,
            name: 'Konika Sitoula',
            designation: 'Executive',
            batch: '075',
        },
        {
            id: 10,
            name: 'Dipesh Rajbanshi',
            designation: 'Executive',
            batch: '075',
        },
        {
            id: 11,
            name: 'Bishwa K. Poudel',
            designation: 'Executive',
            batch: '077',
        },
        {
            id: 12,
            name: 'Sushant Timalsina',
            designation: 'Executive',
            batch: '075',
        },
        {
            id: 13,
            name: 'Samrat Paudel',
            designation: 'Executive',
            batch: '076',
        },
        {
            id: 14,
            name: 'Udaya Ram Sharma',
            designation: 'Executive',
            batch: '077',
        }
    ]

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
                                <Link href="/organization" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">Organization</Link>
                            </div>
                        </li>
                    </ol>
                </nav>
                {/* <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> Organization</span>
                </h2> */}

                <div className="flex flex-col justify-center w-full mb-16">
                    <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-3xl">
                        <span className="text-primary">
                            Executive Committee 2080/081 (023/024)
                        </span>
                    </h2>
                    {/* <Image src={Current} alt="MMC Logo" width={1000} height={1000} placeholder="blur" className="w-auto h-auto rounded-lg" /> */}
                    <div className="flex flex-col p-4 mb-5 border rounded-lg">
                        <Image
                            src={Bhaskar}
                            alt={'Bhaskar Rijal'}
                            width={100}
                            height={100}
                            className="w-auto h-auto mx-auto mb-4 rounded-full"
                        />
                        <div className="text-center">
                            <h2 className="mb-2 text-lg font-bold text-gray-900 capitalize">{'Bhaskar Rijal'}</h2>
                            <p className="mb-2 text-sm text-gray-600">President</p>
                            <p className="mb-2 text-sm text-gray-600">Batch 077</p>
                            <p><a href={`mailto:mail@bhaskarrijal.me`} className="mb-2 text-sm text-gray-600 underline hover:text-primary">mail@bhaskarrijal.me</a></p>
                            <p><a href={`tel:9862775192`} className="mb-2 text-sm text-gray-600 underline hover:text-primary">9862775192</a></p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {
                            team.map((member) => (
                                <>
                                    <div className="flex flex-col p-4 border rounded-lg">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            width={100}
                                            height={100}
                                            className="object-cover w-32 h-32 mx-auto mb-4 rounded-full"
                                        />
                                        <div className="text-center">
                                            <h2 className="mb-2 text-lg font-bold text-gray-900 capitalize">{member.name}</h2>
                                            <p className="mb-2 text-sm text-gray-600">{member.designation}</p>
                                            <p className="mb-2 text-sm text-gray-600">Batch {member.batch}</p>
                                            <p><a href={`mailto:${member.email}`} className="mb-2 text-sm text-gray-600 underline hover:text-primary">{member.email}</a></p>
                                            <p><a href={`tel:${member.phone}`} className="mb-2 text-sm text-gray-600 underline hover:text-primary">{member.phone}</a></p>
                                        </div>
                                    </div>

                                </>
                            ))
                        }
                    </div>
                </div >
                <Tenure
                    committee={tenure079080}
                    tenure="079/080 (022/023)"
                />
                <Tenure
                    committee={tenure078079}
                    tenure="078/079 (021/022)"
                />
            </div>

        </>
    )
}

const Tenure = (
    { committee, tenure }
) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="relative mb-16 overflow-x-auto border">
                <div className='flex items-center justify-between gap-1 p-5 text-xl cursor-pointer font-karma text-primary' onClick={() => setOpen(!open)}>
                    <h3 className='mt-1 text-lg uppercase hover:underline font-oswald'>Tenure {tenure}</h3>
                    <div>
                        {
                            open === true ? (
                                <i className="bi bi-chevron-up"></i>
                            ) : (
                                <i className="bi bi-chevron-down"></i>
                            )
                        }
                    </div>
                </div>
                {open === true && (
                    <table className="w-full text-sm text-left text-gray-500 ">
                        <thead className="text-sm text-gray-700 uppercase border-t font-karma bg-gray-50 ">
                            <th scope="col" className="py-3 px-6 w-[10%]">
                                #
                            </th>
                            <th scope="col" className="py-3 px-6 w-[30%]">
                                Name
                            </th>
                            <th scope="col" className="py-3 px-6 w-[20%]">
                                Batch
                            </th>
                            <th scope="col" className="py-3 px-6 w-[30%]">
                                Designation
                            </th>
                        </thead>
                        <tbody>
                            {
                                committee.map((item, index) => {
                                    return (
                                        <>
                                            <tr className="text-black bg-white border-t font-karma">
                                                <td scope="row" className="px-6 py-4 font-medium whitespace-nowrap ">
                                                    {item.id}
                                                </td>
                                                <td scope="row" className="px-6 py-4 font-medium whitespace-nowrap ">
                                                    {item.name === '' ? '-' : item.name}
                                                </td>
                                                <td scope="row" className="px-6 py-4 font-medium whitespace-nowrap ">
                                                    {item.batch}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {item.designation === '' ? '-' : item.designation}
                                                </td>

                                            </tr>
                                        </>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                )}
            </div>
        </>
    )
}