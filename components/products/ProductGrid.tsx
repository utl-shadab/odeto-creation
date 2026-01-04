import { Product } from "@/data/products"
import ProductCard from "./ProductCard"

export default function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
