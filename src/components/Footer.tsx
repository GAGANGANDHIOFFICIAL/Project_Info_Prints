import { footerLinks } from '../data/content'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-gray-200 bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500 text-lg font-bold text-white">
                i
              </span>
              <span className="text-xl font-bold text-white">
                Info<span className="text-accent-400">Prints</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm leading-relaxed">
              India&apos;s highest-rated online printing service. From a single A4 to a
              thousand-piece corporate kit — calibrated colour, transparent pricing, door-to-door
              tracking.
            </p>
            <div className="mt-6 flex gap-4">
              <span className="text-xs font-medium text-gray-500">Pay via</span>
              {['UPI', 'Cards', 'Netbanking', 'Wallets'].map((method) => (
                <span
                  key={method}
                  className="rounded bg-gray-800 px-2 py-1 text-xs font-medium text-gray-300"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white">{category}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          id="track"
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 sm:flex-row"
        >
          <p className="text-sm">
            &copy; 2026 InfoPrints.in &middot; Built in Delhi, shipped pan-India.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="mailto:support@infoprints.in" className="transition hover:text-white">
              support@infoprints.in
            </a>
            <a href="tel:+911234567890" className="transition hover:text-white">
              +91 12345 67890
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
