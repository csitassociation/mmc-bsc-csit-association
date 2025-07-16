"use client"

import React from "react";
import Image from 'next/image'
import Logo from '../../assets/logo.png'
import Link from "next/link";

export default function Header({ fixed }) {
    const [navbarOpen, setNavbarOpen] = React.useState(false);

    const menuItems = [
        {
            name: 'Home',
            link: '/'
        },
        // {
        //     name: 'About',
        //     link: '/about'
        // },
        // {
        //     name: 'Events',
        //     link: '/events'
        // },
        // {
        //     name: 'Gallery',
        //     link: '/gallery'
        // },
        // {
        //     name: 'Admission',
        //     link: '/admission'
        // },
        {
            name: 'Organization',
            link: '/organization'
        },
        {
            name: 'Clubs',
            link: '/clubs'
        },
        {
            name: 'Contact',
            link: '/contact'
        },
    ]

    return (
        <>

            <div className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm">
                <nav className="flex flex-wrap items-center justify-between max-w-screen-xl px-5 py-5 mx-auto md:px-0">
                    <div className="container flex flex-wrap items-center justify-between mx-auto">
                        <div className="relative flex justify-between w-full lg:w-auto lg:static lg:block lg:justify-start">
                            <div className="flex items-center flex-shrink-0 mr-6 space-x-5">
                                <Link href="/">
                                    <Image
                                        src={Logo}
                                        alt="MMC - BSc. CSIT Association Logo"
                                        width={100}
                                        height={100}
                                        placeholder="blur"
                                        className="w-24 h-auto"
                                    />
                                </Link>
                                <div className="flex-col hidden space-y-1 md:flex">
                                    <div className="flex items-center">
                                        <Link
                                            className="inline-block mr-4 text-2xl font-bold leading-relaxed whitespace-nowrap text-primary font-oswald"
                                            href="/"
                                        >
                                            MMC - BSc. CSIT ASSOCIATION
                                        </Link>
                                        {/* beta */}
                                        <span title="The site is currently under active development and testing. We apologize for errors like broken link and empty pages." className="inline-block px-2 py-1 text-xs font-bold leading-none text-yellow-800 uppercase bg-yellow-200 rounded ring-1 ring-yellow-800">Beta</span>
                                    </div>
                                    <span className="inline-block text-xs text-gray-500">Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus.</span>
                                </div>
                            </div>
                            <button
                                className="block px-3 py-1 text-3xl leading-none bg-transparent border border-transparent border-solid rounded outline-none cursor-pointer text-primary lg:hidden focus:outline-none"
                                type="button"
                                onClick={() => setNavbarOpen(!navbarOpen)}
                            >
                                {
                                    navbarOpen ? <i className="bi bi-x"></i> : <i className="bi bi-text-right"></i>
                                }
                            </button>
                        </div>
                        <div
                            className={
                                "lg:flex flex-grow items-center pt-5 transition-transform duration-300 ease-in-out transform origin-top" +
                                (navbarOpen ? "flex translate-y-0" : "-translate-y-full hidden")
                            }
                        >
                            <ul className="flex flex-col list-none lg:flex-row lg:ml-auto">
                                {
                                    menuItems.map((item, index) => (
                                        <li className="nav-item" key={index}>
                                            <Link
                                                className="flex items-center px-3 py-2 text-sm font-bold leading-snug uppercase text-primary hover:opacity-75 hover:bg-primary/10 hover:rounded-lg"
                                                href={item.link}
                                                onClick={() => setNavbarOpen(false)}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))
                                }
                                {/* <li className="nav-item">
                                    <Link
                                        className="flex items-center px-3 py-2 text-sm font-bold leading-snug uppercase text-primary hover:opacity-75 hover:bg-primary/10 hover:rounded-lg"
                                        href={'https://pretest.csitassociation.org'}
                                        onClick={() => setNavbarOpen(false)}
                                        target="_blank"
                                    >
                                        Pre-Test
                                        <i className="ml-2 bi bi-box-arrow-up-right"></i>
                                    </Link>
                                </li> */}
                                <li className="nav-item">
                                    <Link
                                        className="flex items-center px-3 py-2 text-sm font-bold leading-snug uppercase text-primary hover:opacity-75 hover:bg-primary/10 hover:rounded-lg"
                                        href={'https://csitrequirement.vercel.app/'}
                                        onClick={() => setNavbarOpen(false)}
                                        target="_blank"
                                    >
                                        Eligibility
                                        <i className="ml-2 bi bi-box-arrow-up-right"></i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
            {/* <div className="flex w-full px-5 text-white md:hidden bg-primary">
                98
            </div> */}

            <div className="block px-5 py-2 md:py-0 bg-primary">
                <div className="flex items-center justify-between max-w-screen-xl mx-auto">
                    <div className="flex gap-5">
                        <a href="https://www.facebook.com/mmcbsccsitassociation" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:underline">
                            <i className="text-white bi bi-facebook"></i>
                            <span className="hidden text-xs text-white md:block">MMC - BSc. CSIT Association</span>
                        </a>
                        <a href="mailto:mail@csitassociation.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:underline">
                            <i className="text-white bi bi-envelope"></i>
                            <span className="hidden text-xs text-white md:block">mail@csitassociation.org</span>
                        </a>
                    </div>

                    {/* phone numbers */}
                    <div className="flex items-center gap-1">
                        <a href="tel:+977 9762233944" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:underline">
                            <i className="text-white bi bi-telephone"></i>
                            <span className="text-xs text-white">+977 9762233944 </span>
                        </a>
                        <span className="hidden text-xs text-white md:block">(Secretariat 0)</span>
                        {' '}
                        <a href="tel:+977 9842105110" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:underline">
                            <span className="text-xs text-white">+977 9842105110</span>
                        </a>
                        <span className="hidden text-xs text-white md:block">(Secretariat 1)</span>
                    </div>
                </div>
            </div>
        </>
    );
}