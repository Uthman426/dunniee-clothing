"use client"
import Link from "next/link"
import { ShoppingCart, MenuIcon, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function Navs() {
    const [open, setOpen] = useState(false)
    const Navbarlinks = [
        { href: "/", label: "Home" },
        { href: "/About", label: "About" },
        { href: "/Shop", label: "Shop by Categories" },
        { href: '/contact', label: "Contact us" },
        { href: "/cart", label: <ShoppingCart size={20} strokeWidth={4} /> }

    ]
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [open])


    return (
        <div className="">
            <div className="w-full hidden md:w-[90%] md:flex justify-between gap-7 text-gray-400 mx-auto p-2 ">
                <div className="flex">
                    <img src="/images/temlogo.png" alt="logo" className="w-25 h-25" />
                    <div className="p-5 text-3xl font-cursiveStyle font-semibold">Dunniee Clothing Brand</div>
                </div>

                <div className="flex gap-4 mt-5 text-lg">
                    {
                        Navbarlinks.map((navbars) => {
                            return (
                                <div key={navbars.href} className="">
                                    <Link href={navbars.href} className="">
                                        {navbars.label}
                                    </Link>


                                </div>
                            )
                        })
                    }
                </div>
            </div>
            <div className="md:hidden flex mx-auto w-[95%] justify-between py-6  border-buttom">
                <div className="">
                    <div className="flex">
                        <img src="/images/temlogo.png" alt="logo" className="w-15 h-15" />
                        <div className="p-2 text-2xl font-cursiveStyle font-semibold">Dunniee Clothing Brand</div>
                    </div>

                </div>
                <div>
                    {!open && (
                        <button onClick={() => setOpen(true)} className="pt-4">
                            <Menu size={30} />
                        </button>
                    )}
                </div>
                {
                    open && (
                        <div className="md:hidden fixed inset-0 z-[60] bg-black/70">
                            <button
                                onClick={() => setOpen(false)}
                                className="absolute top-5 right-5 text-white "
                            >
                                <X size={30} />
                            </button>


                            <nav className="mx-auto w-[90%] py-6 flex flex-col gap-4 mt-5">
                                {Navbarlinks.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="text-gray-200 text-lg py-2 border-b border-gray-300"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    )
                }


            </div>

        </div>
    )
}