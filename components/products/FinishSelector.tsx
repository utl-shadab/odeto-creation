"use client"

import { useState } from "react"

export default function FinishSelector({
  finishes,
}: {
  finishes: string[]
}) {
  const [activeFinish, setActiveFinish] = useState(finishes[0])

  return (
    <div className="mb-12">
      <h2 className="text-lg font-medium text-black mb-4">Finish</h2>

      <div className="flex gap-4">
        {finishes.map((finish) => {
          const isActive = finish === activeFinish

          return (
            <button
              key={finish}
              onClick={() => setActiveFinish(finish)}
              className={`
                px-6 py-2 border  text-sm transition
                ${
                  isActive
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-gray-300 hover:border-black"
                }
              `}
            >
              {finish}
            </button>
          )
        })}
      </div>
    </div>
  )
}
