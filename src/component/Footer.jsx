import { IoLogoFacebook } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
export default function Footer() {
    return (
        <div className="w-full h-[365px] bg-[#101010] flex justify-center">
            <div className="container">
                <div className="w-full h-[25px] mt-[70px]">
                    <nav className="relative flex items-center gap-[690px] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px">
                        <div className='font-bold text-2xl'>audiophile</div>
                        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                            <div className="relative flex h-16 items-center justify-between">
                                <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                                </div>
                                <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                                    <div className="hidden sm:ml-6 sm:block">
                                        <div className="flex space-x-4">
                                            <a
                                                href="#"
                                                aria-current="page"
                                                className="rounded-md px-3 py-2 text-sm text-white"
                                            >
                                                HOME
                                            </a>
                                            <a
                                                href="#"
                                                className="rounded-md px-3 py-2 text-sm text-white"
                                            >
                                                HEADPHONES
                                            </a>
                                            <a
                                                href="#"
                                                className="rounded-md px-3 py-2 text-sm text-white"
                                            >
                                                SPEAKERS
                                            </a>
                                            <a
                                                href="#"
                                                className="rounded-md px-3 py-2 text-sm text-white"
                                            >
                                                EARPOHNES
                                            </a>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </nav>
                    <div className="flex items-center justify-between">
                        <p className="w-[560px] mt-[30px] text-[#FFFFFF]">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.</p>
                        <div className="flex gap-3 mt-[120px]"> 
                        <IoLogoFacebook className="text-[30px]" />
                        <FaTwitter className="text-[30px]" />
                        <FaInstagram  className="text-[30px]"/>
                        </div>
                    </div>
                    <p className="mt-[50px] text-[#FFFFFF]">Copyright 2021. All Rights Reserved</p>
                </div>
            </div>
        </div>
    )
}