import Row from './Row'

export default function PriceEstimate({
  pages = 0,
  copies = 0,
  paper = { name: '', rate: 0 },
  binding = { name: '', cost: 0 },
}) {
  const printCost = pages * copies * paper.rate
  const subtotal = printCost + binding.cost
  const gst = subtotal * 0.18
  const total = subtotal + gst

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-2xl font-bold">
        Price Estimate
      </h3>

      <div className="space-y-4 text-sm">
        <Row label="Paper" value={paper.name} />
        <Row label="Pages × Copies" value={`${pages} × ${copies}`} />
        <Row label="Rate / page" value={`₹${paper.rate}`} />
        <Row label="Print Cost" value={`₹${printCost.toFixed(2)}`} />
        <Row label={binding.name} value={`₹${binding.cost}`} />
      </div>

      <hr className="my-5" />

      <div className="space-y-3">
        <Row label="Subtotal" value={`₹${subtotal.toFixed(2)}`} />
        <Row label="GST (18%)" value={`₹${gst.toFixed(2)}`} />
      </div>

      <hr className="my-5" />

      <div className="flex items-center justify-between">
        <span className="text-xl font-bold">Total</span>

        <span className="text-3xl font-bold text-orange-500">
          ₹{total.toFixed(2)}
        </span>
      </div>

      <button className="mt-6 w-full rounded-2xl bg-blue-900 py-4 font-semibold text-white">
        Proceed to Checkout →
      </button>
    </div>
  )
}