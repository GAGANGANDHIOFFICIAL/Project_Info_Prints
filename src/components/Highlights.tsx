import { highlights } from '../data/content'

export default function Highlights() {
  return (
    <section className="relative -mt-12 pb-16 sm:-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-3xl">{item.icon}</span>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-brand-700">
                  {item.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
