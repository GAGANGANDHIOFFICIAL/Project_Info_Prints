import { Link } from 'react-router-dom';
import { LandingServices } from '../../data/content'
import { IconBox } from '../IconBox';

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
          <p className="mt-3 text-lg text-gray-600">
            Everything from a single A4 printout to a thousand-piece corporate kit. Configure once,
            order in seconds.
          </p>
        </div>

        <div className="grid mt-6 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {LandingServices.map((service) => (
          <div
            key={service.name}
            className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative">
              <img
                src={service.image}
                alt={service.name}
                className="h-56 w-full object-cover"
              />

              <span className="absolute left-4 top-4 rounded-full bg-brand-900 px-4 py-2 text-sm font-bold text-white">
                {service.badge}
              </span>
            </div>

            <div className="p-5">
            <h3 className="text-2xl font-bold text-gray-900">
              {service.name}
            </h3>

            <p className="mt-2 text-m leading-relaxed text-gray-600">
              {service.description}
            </p>

        <Link
          to="/pricing"
          className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-accent-500 transition hover:text-accent-600"
        >
          Calculate Price
          <span>→</span>
        </Link>
      </div>
    </div>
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
