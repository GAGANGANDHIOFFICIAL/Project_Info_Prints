export default function Cta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-400">
              Ready to start?
            </p>
            <h2 className="font-display mx-auto mt-3 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
              Your first print job is on us — 31% off, code{' '}
              <span className="text-accent-400">FIRST31</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-200">
              Upload any file, see a real quote in under a minute, and decide on your terms. No sales
              calls. No follow-up emails.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-accent-500/30 transition hover:bg-accent-600"
              >
                Calculate Price
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-500 bg-brand-800/50 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-brand-800"
              >
                Talk to us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
