import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/blog', label: 'المدونة' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-bold transition ${
      isActive
        ? 'bg-accent/10 text-accent ring-1 ring-accent/30'
        : 'text-stone-300 hover:bg-white/5 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <img
            src="/logo.png"
            alt="شعار عدسة"
            className="h-10 w-10 rounded-xl object-contain sm:h-11 sm:w-11"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold text-white sm:text-xl">عدسة</span>
            <span className="text-[10px] font-semibold tracking-wide text-stone-400 sm:text-xs">
              عالم التصوير الفوتوغرافي
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-stone-200 transition hover:border-accent/60 hover:text-accent md:hidden"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-panel px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="التنقل الرئيسي للجوال">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-bold transition ${
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-stone-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
