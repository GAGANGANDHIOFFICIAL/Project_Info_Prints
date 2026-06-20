import { promises } from '../data/content'

export default function Promises() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Why InfoPrints
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Built on six promises.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            These aren&apos;t slogans — they&apos;re operational commitments baked into our pricing,
            our SLAs, and our tooling.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md"
            >
              <span className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-bold tracking-wider text-brand-700">
                {item.tag}
              </span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
