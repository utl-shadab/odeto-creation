import Image from "next/image"
import Link from "next/link"
import { Product } from "@/data/products"

export default function ProductCard({ product }: { product: Product }) {
    return (
        <Link href={`/products/${product.slug}`} className="group">
            <div className="relative  bg-[#efefef] overflow-hidden flex items-center  justify-center">
                <Image
                    src={product.images[0]}
                    alt={product.title}
                    height={800}
                    width={500}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="border-b border-black pb-3"></div>
            <div className="pt-4 ">
                <h3 className="text-xl text-black font-light">{product.title}</h3>
                <p className="text-[13px] text-black">{product.type}</p>
            </div>
        </Link>
    )
}
