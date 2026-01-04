"use client"

import { useState } from "react"
import { products } from "@/data/products"
import ProductGrid from "@/components/products/ProductGrid"
import Filters from "@/components/products/Filters"

export default function ProductsPage() {
  const [active, setActive] = useState("All")

  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active)

  return (
    <main className="w-full mx-auto px-6 md:px-20 py-20 bg-white">
      <h1 className="text-4xl mt-14 border-b text-black pb-6">All Products</h1>

      <Filters active={active} setActive={setActive} />

      <ProductGrid items={filtered} />

      {/* Pagination */}
      <div className="flex justify-center gap-4  mt-20 text-sm">
        <button className="w-8 h-8 rounded-full bg-black cursor-pointer text-white">1</button>
        <button className="w-8 h-8 rounded-full border-black cursor-pointer text-black  border">2</button>
      </div>
    </main>
  )
}
