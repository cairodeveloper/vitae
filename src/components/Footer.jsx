import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/', label: 'Início' },
  { to: '/services', label: 'Soluções' },
  { to: '/projects', label: 'Resultados' },
  { to: '/about', label: 'Sobre a Vitae' },
  { to: '/contact', label: 'Contato' },
]

function Footer() {
  return (
    <footer className="px-3 pb-3 pt-16 md:px-6">
      <div className="container-shell overflow-hidden rounded-[2.25rem] border border-red-100/80 bg-[linear-gradient(135deg,#3c0f16,#66131f_45%,#7e1824_100%)] text-white shadow-[0_25px_70px_rgba(60,15,22,0.28)]">
        <div className="medical-mesh opacity-30" />
        <div className="relative grid gap-10 px-6 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:px-10 md:py-14">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-black">
                V
              </span>
              <div>
                <p className="display-title text-3xl leading-none">Vitae</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.32em] text-red-100/80">
                  Consulting for health growth
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-red-50/78">
              Consultoria estratégica para empreendimentos da área da saúde com
              foco em eficiência operacional, crescimento, governança e pessoas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-red-50">
                Hospitais
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-red-50">
                Clínicas
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-red-50">
                Laboratórios
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-red-100/80">
              Navegação
            </p>
            <div className="mt-5 grid gap-2">
              {quickLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-2xl px-4 py-3 text-sm text-red-50/85 transition hover:bg-white/10 hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-red-100/80">
              Contato
            </p>
            <div className="mt-5 grid gap-4 text-sm text-red-50/80">
              <div className="rounded-[1.4rem] border border-white/12 bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-100/75">
                  Email
                </p>
                <p className="mt-2 text-base font-semibold text-white">contato@vitae.com.br</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/12 bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-100/75">
                  Telefone
                </p>
                <p className="mt-2 text-base font-semibold text-white">+55 (11) 99999-0000</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/12 bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-100/75">
                  Base
                </p>
                <p className="mt-2 text-base font-semibold text-white">São Paulo, SP · Brasil</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 px-6 py-5 text-center text-xs font-medium tracking-[0.16em] text-red-100/70 uppercase md:px-10">
          Vitae Consultoria em Saúde · Estratégia para crescer com consistência
        </div>
      </div>
    </footer>
  )
}

export default Footer
