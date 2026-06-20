export default function Pricing() {
  return (
    <section id="pricing" className="bg-gray-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Price calculator
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Get an instant quote
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Upload your file and configure your print job. Prices update in real time.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg sm:p-10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700">Upload file</label>
                <div className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-12 transition hover:border-brand-400 hover:bg-brand-50">
                  <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="mt-3 text-sm font-medium text-gray-700">
                    Drop PDF, DOCX, or image here
                  </p>
                  <p className="mt-1 text-xs text-gray-500">Max 100 MB</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="paper" className="block text-sm font-medium text-gray-700">
                    Paper type
                  </label>
                  <select
                    id="paper"
                    className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  >
                    <option>Standard 80 GSM</option>
                    <option>Premium 100 GSM</option>
                    <option>Glossy Photo</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="size" className="block text-sm font-medium text-gray-700">
                    Size
                  </label>
                  <select
                    id="size"
                    className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  >
                    <option>A4</option>
                    <option>A3</option>
                    <option>Letter</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-gray-700">
                    Colour
                  </label>
                  <select
                    id="color"
                    className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  >
                    <option>Black & White</option>
                    <option>Full Colour</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="qty" className="block text-sm font-medium text-gray-700">
                    Quantity
                  </label>
                  <input
                    id="qty"
                    type="number"
                    defaultValue={1}
                    min={1}
                    className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-brand-50 px-6 py-4">
                <span className="text-sm font-medium text-gray-700">Estimated price</span>
                <span className="text-2xl font-bold text-brand-700">Rs. 2.50 / page</span>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-accent-500 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent-500/25 transition hover:bg-accent-600"
              >
                Calculate &amp; Order
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
