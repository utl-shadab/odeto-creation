import { Product } from "@/data/products"
import ProductGrid from "./ProductGrid"

export default function SimilarProducts({ items }: { items: Product[] }) {
  if (!items.length) return null

  return (
    <section className="mt-32">
      <h2 className="text-2xl mb-12 text-center">Similar Products</h2>
      <ProductGrid items={items} />
    </section>
  )
}
