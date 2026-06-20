import heroImg from '../../assets/landing/hero.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-900 pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-brand-700)_0%,_transparent_50%)] opacity-60" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover the joy of effortless printing with{' '}
            <span className="text-accent-400">InfoPrints</span>.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-200 sm:text-xl">
            From thesis drafts to full colour brochures — upload, configure, and get your prints
            delivered to your doorstep. No store visits. No markups.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-accent-500/30 transition hover:bg-accent-600"
            >
              Get Quote
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-600 bg-brand-800/50 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-brand-800"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-0 text-left text-white md:grid-cols-3">
          <div>
            <h2 className="text-xl font-black">20K+</h2>
            <p className=" text-sm text-blue-300">Orders Delivered</p>
          </div>

          <div>
            <h2 className="text-xl font-black">60+</h2>
            <p className="text-sm text-blue-300">Paper Types</p>
          </div>

          <div>
            <h2 className="text-xl font-black">24-48h</h2>
            <p className="text-sm text-blue-300">Turnaround</p>
          </div>
          </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <img
              src={heroImg}
              alt="Printing Service"
              className="h-[500px] w-full max-w-lg rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
