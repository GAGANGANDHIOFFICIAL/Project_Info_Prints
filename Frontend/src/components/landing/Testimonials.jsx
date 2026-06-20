import { testimonials } from '../../data/content'

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Customer stories
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            From 19,000+ happy customers.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
            >
              <p className="flex-1 text-lg leading-relaxed text-gray-700">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                  {item.initials}
                </div>
                <div>
                  <cite className="not-italic font-semibold text-gray-900">{item.name}</cite>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
