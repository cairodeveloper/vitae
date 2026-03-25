import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Início' },
  { to: '/services', label: 'Soluções' },
  { to: '/projects', label: 'Resultados' },
  { to: '/about', label: 'Vitae' },
  { to: '/contact', label: 'Contato' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 md:px-6 ${
          scrolled
            ? 'border-red-200/80 bg-white/88 shadow-[0_18px_45px_rgba(117,17,29,0.14)] backdrop-blur-xl'
            : 'border-white/60 bg-white/72 shadow-[0_10px_30px_rgba(117,17,29,0.08)] backdrop-blur-lg'
        }`}
      >
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-700 via-red-600 to-red-400 text-sm font-black text-white shadow-[0_12px_22px_rgba(200,29,50,0.26)]">
            V
          </span>
          <div>
            <p className="display-title text-2xl font-semibold leading-none text-stone-900">
              Vitae
            </p>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-stone-500">
              Health Consulting
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map(({ to, label }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-red-600 text-white shadow-[0_10px_24px_rgba(200,29,50,0.24)]'
                    : 'text-stone-700 hover:bg-red-50 hover:text-red-700'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="rounded-full border border-red-100 bg-red-50 px-4 py-2 text-right">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.24em] text-red-500">
              Resposta rápida
            </p>
            <p className="text-sm font-semibold text-stone-900">Em até 24h úteis</p>
          </div>
          <Link to="/contact" className="btn-primary">
            Agendar diagnóstico
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-red-100 bg-white text-stone-900 shadow-sm lg:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          <span className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition ${open ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition ${open ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="container-shell mt-3 rounded-[2rem] border border-red-100 bg-white/95 p-4 shadow-[0_22px_60px_rgba(117,17,29,0.16)] backdrop-blur-xl lg:hidden">
          <div className="grid gap-2">
            {links.map(({ to, label }) => {
              const active = pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50/60 text-stone-700 hover:bg-red-100 hover:text-red-700'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </div>
          <Link to="/contact" className="btn-primary mt-4 w-full">
            Agendar diagnóstico
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
