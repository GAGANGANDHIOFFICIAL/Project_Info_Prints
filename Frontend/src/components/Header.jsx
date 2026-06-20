import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navLinks } from '../data/content'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-brand-900/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500 text-lg font-bold text-white">
            i
          </span>
          <span className="text-xl font-bold tracking-tight text-white">
            Info<span className="text-accent-400">Prints</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-base font-medium text-brand-200 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-base font-medium text-brand-200 transition hover:text-white"
          >
            Login
          </Link>

          <Link
            to="/pricing"
            className="rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-500/25 transition hover:bg-accent-600"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-lg p-2 text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-brand-900 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-brand-200 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="py-2 text-base font-medium text-brand-200 transition hover:text-white"
            >
              Login
            </Link>

            <Link
              to="/pricing"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-accent-500 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-accent-600"
            >
              Get Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}