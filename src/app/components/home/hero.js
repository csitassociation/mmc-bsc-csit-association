import Image from "next/image";
import Logo from "../../../assets/logo.png";
import Link from "next/link";

export default function Hero() {
    return (
        <>
            <div className="flex w-full herobg">
                <div className="flex flex-col items-center justify-center w-full max-w-screen-xl mx-auto md:flex-row">
                    <div className="flex justify-start py-32 md:py-48 md:w-1/2 ">
                        <div className="container flex flex-col items-center md:flex-row">
                            <div className="flex flex-col items-center justify-center w-full text-center md:items-start md:text-left">
                                <h1 className="hidden my-4 text-4xl font-medium leading-tight md:block font-oswald">
                                    WELCOME TO MMC - <span className="text-primary">B.Sc. CSIT</span> ASSOCIATION!
                                </h1>
                                <h1 className="my-4 text-4xl font-medium leading-tight uppercase md:hidden font-oswald">
                                    <p className="text-2xl text-black/70">Welcome to </p>
                                    <p className="w-full text-3xl">
                                        MMC - <span className="text-primary">BSc. CSIT</span> Association!
                                    </p>
                                </h1>
                                <p className="mb-8 text-sm text-justify text-black/70">
                                    At MMC - BSc. CSIT Association, we spark a passionate community where B.Sc. CSIT students of Mechi Multiple Campus find the unwavering support, invaluable resources, and transformative opportunities to propel them towards academic and professional fulfillment.
                                </p>
                                <Link href={'/contact'} className="px-8 py-3 mx-auto my-4 font-bold text-white transition duration-300 ease-in-out transform rounded-full shadow-lg lg:mx-0 bg-primary focus:outline-none focus:shadow-outline hover:scale-105">
                                    CONTACT
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-end md:w-1/2">
                        <Image
                            src={Logo}
                            alt="MMC - BSc. CSIT Association Logo"
                            className="hidden w-1/2 h-auto md:block"
                        />
                    </div>
                </div>
            </div>
        </>
    )
}