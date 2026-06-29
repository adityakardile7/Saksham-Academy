import { useState } from 'react'

const NAV_ITEMS = [
  { label: 'Home',    id: 'home' },
  { label: 'Courses', id: 'courses' },
  { label: 'Results', id: 'results' },
  { label: 'Library', id: 'library' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      {/* Top info bar */}
      <div className="bg-brand-dark text-white text-xs py-2 px-7 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-white/60">
          <i className="ti ti-map-pin" /> Balikashram Road, Ahilyanagar – 414001
        </span>
        <span className="flex items-center gap-1.5 text-white/60">
          <i className="ti ti-phone" />
          <strong className="text-yellow-300">+91 70405 54422</strong>
        </span>
        <span className="flex items-center gap-1.5 text-white/60">
          <i className="ti ti-clock" /> Library{' '}
          <strong className="text-yellow-300 ml-1">Open 24 / 7</strong>
        </span>
      </div>

      {/* Sticky navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-7 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/logo.jpeg"
              alt="Saksham Academy logo"
              className="w-11 h-11 rounded-full object-cover border border-gray-200"
            />
            <div>
              <p className="text-sm font-medium text-brand-dark leading-tight">Saksham Academy</p>
              <p className="text-xs text-gray-400">& Library · Ahilyanagar</p>
            </div>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex">
            {NAV_ITEMS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="px-4 h-16 text-sm text-gray-500 hover:text-brand border-b-2 border-transparent hover:border-accent transition-all"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Enroll + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo('contact')}
              className="hidden sm:block bg-brand hover:bg-brand-mid text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Enroll Now
            </button>
            <button
              className="md:hidden text-brand text-xl"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <i className={`ti ${menuOpen ? 'ti-x' : 'ti-menu-2'}`} />
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-7 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-left py-2.5 text-sm text-gray-600 hover:text-brand"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('contact')}
              className="mt-2 bg-brand text-white py-2.5 rounded-lg text-sm font-medium"
            >
              Enroll Now
            </button>
          </div>
        )}
      </nav>
    </>
  )
}
