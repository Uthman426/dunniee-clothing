import Link from "next/link"
import Image from "next/image"

export default function Landp() {

    const fourimg = [
        {
            href: "/dress",
            label: "Dresses",
            img: "/images/temmy1.jpg"
        },
        {
            href: "/skirts",
            label: "Skirts sets",
            img: "/images/temmy2.jpg"
        },
        {
            href: "/pants",
            label: "Pants Sets",
            img: "/images/temmy3.jpg"
        },
        {
            href: "/tops",
            label: "Tops",
            img: "/images/temmy4.jpg"
        }
    ]

    return (
        <div>
            <section className="w-full px-3 py-5">
            <div className=" grid grid-cols-2 md:grid-cols-4 md:gap-4 ">
                {
                    fourimg.map((items) => (
                        <Link
                            key={items.href} href={items.href}>
                        <div className=" group cursor-pointer  "
                            >
                                <div className="relative overflow-hidden h-140 ">
                                <Image
                                    src={items.img}
                                    alt={items.label}
                                    fill
                                    className="w-full h-auto object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105 "
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-1000"></div>
                                </div>
                                <div>
                                    {items.label}
                                </div>
                            </div>
                        </Link>
                    )
                    )
                }
            </div>
            </section>
        </div>
    )

}