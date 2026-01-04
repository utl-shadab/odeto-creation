"use client"

const categories = [
  "All",
  "Seatings",
  "Tables",
  "Partition",
  "Storage & Shelves",
]

export default function Filters({
  active,
  setActive,
}: {
  active: string
  setActive: (v: string) => void
}) {
  return (
    <div className="flex items-center justify-end border-b pb-4 my-14">
      <div className="flex gap-6 text-sm">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`${
              active === cat ? "text-black" : "text-gray-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <button className="border px-4 py-2 text-sm">Sort</button>
    </div>
  )
}
