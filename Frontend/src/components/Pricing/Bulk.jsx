export default function BulkPricingCard() {
  return (
    <div className="rounded-3xl border border-gray-200 bg-slate-50 p-6">
      <h4 className="text-lg font-bold">
        Need bulk pricing?
      </h4>

      <p className="mt-2 text-gray-600">
        Orders above 500 pages qualify for volume discounts up to 30%.
      </p>

      <a
        href="#contact"
        className="mt-4 inline-flex items-center gap-2 font-semibold text-orange-500"
      >
        Contact our sales team →
      </a>
    </div>
  )
}
