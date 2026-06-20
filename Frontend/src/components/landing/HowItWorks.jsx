import { steps } from '../../data/content'

export default function HowItWorks() {
  return (
    <section className="bg-brand-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-400">
            How it works
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            From upload to doorstep.
          </h2>
          <p className="mt-4 text-lg text-brand-200">
            We&apos;ve stripped every unnecessary step out of the ordering flow. What used to take
            three phone calls and a Photoshop tutorial now takes under two minutes.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative rounded-2xl border border-brand-700 bg-brand-800/50 p-8">
              <span className="font-display text-5xl font-bold text-brand-700">Step {item.step}</span>
              <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-brand-200">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
