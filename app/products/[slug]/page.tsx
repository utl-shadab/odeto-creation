import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"
import FinishSelector from "@/components/products/FinishSelector"
import SpecificationsTable from "@/components/products/SpecificationsTable"
export const dynamic = "force-dynamic"

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }))
}

export default async function ProductDetail({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
   
    const { slug } = await params

    const product = products.find((p) => p.slug === slug)

    if (!product) {
        notFound()
    }

    const similar = products.filter(
        (p) => p.category === product.category && p.slug !== product.slug
    )

    const thumbnails = product.images.slice(0, 4)

    return (
        <main className="w-full mx-auto px-6 md:px-10 bg-white py-20">
            <Link href="/products" className="text-sm text-black my-8 inline-block">
                ← Back to Products
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                {/* IMAGE GALLERY */}
                <div>
                    <div className="relative aspect-square bg-white border  mb-6">
                        <Image
                            src={product.images[0]}
                            alt={product.title}
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-contain p-12"
                        />
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {thumbnails.map((img, i) => (
                            <div
                                key={i}
                                className="relative aspect-square bg-white border"
                            >
                                <Image
                                    src={img}
                                    alt={`${product.title} view ${i + 1}`}
                                    fill
                                    className="object-contain p-4"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* INFO */}
                <div className="">
                    <h1 className="text-5xl text-black font-light mb-2">{product.title}</h1>
                    <p className="text-xl text-black mb-10">{product.subtitle}</p>

                    <div className="mb-12">
                        <h2 className="text-lg font-medium text-black mb-4">Description</h2>
                        <p className="text-sm leading-relaxed text-gray-700">
                            {product.description}
                        </p>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-lg font-medium text-black mb-4">Material</h2>
                        <div className="px-4 py-2 bg-black text-white inline-block">
                            {product.material}
                        </div>
                    </div>
                    <FinishSelector finishes={product.finishes} />
                    <SpecificationsTable specifications={product.specifications} />

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full">
                        <button
                            className="
      w-full sm:w-auto
      bg-black text-white
      px-6 sm:px-12
      py-4
      text-base sm:text-lg
      cursor-pointer
      transition
      hover:bg-black/90
    "
                        >
                            Get Quote
                        </button>

                        <button
                            className="
      w-full sm:w-auto
      border border-black
      text-black
      px-6 sm:px-12
      py-4
      text-base sm:text-lg
      cursor-pointer
      transition
      hover:bg-black hover:text-white
    "
                        >
                            Customize
                        </button>
                    </div>

                </div>
            </div>

            {/* SIMILAR PRODUCTS */}
            <div className="mt-32">
                <h2 className="text-3xl font-light text-black  mb-8">Similar Products</h2>
                <p className="text-sm text-black  mb-12">
                    Found {similar.length} similar products in "{product.category}"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {similar.map((item) => (
                        <Link key={item.id} href={`/products/${item.slug}`}>
                            <div className="relative aspect-square bg-[#f5f5f5] mb-6">
                                <Image
                                    src={item.images[0]}
                                    alt={item.title}
                                    fill
                                    className="object-contain p-12"
                                />
                            </div>
                            <h3 className="text-xl text-black ">{item.title}</h3>
                            <p className="text-sm text-black ">{item.subtitle}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    )
}
