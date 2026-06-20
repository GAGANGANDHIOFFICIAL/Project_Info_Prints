import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            What we offer
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Fifteen product lines. One checkout.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Everything from a single A4 printout to a thousand-piece corporate kit. Configure once,
            order in seconds.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {services.map((service) => (
            <a
              key={service.name}
              href="#pricing"
              className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-lg"
            >
              <span className="text-3xl">{service.icon}</span>
              <h3 className="mt-3 font-semibold text-gray-900 group-hover:text-brand-700">
                {service.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{service.description}</p>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-800"
          >
            View all services
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
