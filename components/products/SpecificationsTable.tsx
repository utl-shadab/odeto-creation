import { Product } from "@/data/products"

export default function SpecificationsTable({
  specifications,
}: {
  specifications: Product["specifications"]
}) {
  return (
    <div className="mb-12 w-full">
      <h2 className="text-lg font-medium text-black mb-4">Specifications</h2>

      <table className="w-full max-w-4xl text-sm border-collapse">
        <tbody>
          <tr className="border-b">
            <td className="py-4 text-gray-600">Category</td>
            <td className="py-4 text-right text-black font-medium">
              {specifications.category}
            </td>
          </tr>

          <tr className="border-b">
            <td className="py-4 text-gray-600">Type</td>
            <td className="py-4 text-right text-black font-medium">
              {specifications.type}
            </td>
          </tr>

          <tr className="border-b">
            <td className="py-4 text-gray-600">Dimensions</td>
            <td className="py-4 text-right text-black font-medium">
              {specifications.dimensions}
            </td>
          </tr>

          <tr>
            <td className="py-4 text-gray-600">Warranty</td>
            <td className="py-4 text-right text-black font-medium">
              {specifications.warranty}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
