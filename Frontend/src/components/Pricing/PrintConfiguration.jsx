import { useState } from 'react'
import PriceEstimate from './PriceEstimate'

export default function PrintQuote() {
  const [pages, setPages] = useState(10)
  const [copies, setCopies] = useState(8)

  const [paper, setPaper] = useState({
    name: 'Bond 90gsm',
    rate: 7,
  })

  const [binding, setBinding] = useState({
    name: 'Hard Cover Binding',
    cost: 250,
  })

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-6 text-2xl font-bold">
          Print Configuration
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium">
              Number of Pages
            </label>

            <input
              type="number"
              value={pages}
              min="1"
              onChange={(e) => setPages(Number(e.target.value))}
              className="w-full rounded-xl border border-gray-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Number of Copies
            </label>

            <input
              type="number"
              value={copies}
              min="1"
              onChange={(e) => setCopies(Number(e.target.value))}
              className="w-full rounded-xl border border-gray-300 px-4 py-3"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="mb-2 block font-medium">
            Paper Type
          </label>

          <select
            className="w-full rounded-xl border border-gray-300 px-4 py-3"
            value={paper.name}
            onChange={(e) => {
              const value = e.target.value

              if (value === 'Bond 90gsm') {
                setPaper({ name: value, rate: 7 })
              }

              if (value === 'Gloss 130gsm') {
                setPaper({ name: value, rate: 12 })
              }

              if (value === 'Premium 170gsm') {
                setPaper({ name: value, rate: 18 })
              }
            }}
          >
            <option>Bond 90gsm</option>
            <option>Gloss 130gsm</option>
            <option>Premium 170gsm</option>
          </select>
        </div>

        <div className="mt-6">
          <label className="mb-2 block font-medium">
            Binding / Finishing
          </label>

          <select
            className="w-full rounded-xl border border-gray-300 px-4 py-3"
            value={binding.name}
            onChange={(e) => {
              const value = e.target.value

              if (value === 'Hard Cover Binding') {
                setBinding({ name: value, cost: 250 })
              }

              if (value === 'Spiral Binding') {
                setBinding({ name: value, cost: 120 })
              }

              if (value === 'Perfect Binding') {
                setBinding({ name: value, cost: 180 })
              }
            }}
          >
            <option>Hard Cover Binding</option>
            <option>Spiral Binding</option>
            <option>Perfect Binding</option>
          </select>
        </div>
      </div>

      <PriceEstimate
        pages={pages}
        copies={copies}
        paper={paper}
        binding={binding}
      />
    </div>
  )
}