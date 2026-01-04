import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-light mb-4">404</h1>
      <p className="text-gray-500 mb-8">
        This product does not exist.
      </p>

      <Link
        href="/products"
        className="border px-6 py-3 text-sm hover:bg-black hover:text-white transition"
      >
        Back to Products
      </Link>
    </div>
  )
}
