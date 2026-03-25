import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const contactInfo = [
  {
    label: 'Email',
    value: 'contato@vitae.com.br',
    text: 'Para propostas, reuniões executivas e diagnósticos iniciais.',
  },
  {
    label: 'Telefone',
    value: '+55 (11) 99999-0000',
    text: 'Atendimento consultivo em horário comercial.',
  },
  {
    label: 'Base',
    value: 'São Paulo, SP · Brasil',
    text: 'Projetos presenciais e remotos para todo o país.',
  },
]

const inputClass =
  'w-full rounded-[1.15rem] border border-red-100 bg-white/90 px-4 py-3.5 text-sm text-stone-800 outline-none transition focus:border-red-300 focus:ring-4 focus:ring-red-100'

function ContactPage() {
  const [formRef, formVisible] = useScrollReveal()
  const [infoRef, infoVisible] = useScrollReveal()
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <div className="page-shell pt-28">
      <section className="section-pad">
        <div className="container-shell">
          <div className="section-heading reveal">
            <span className="eyebrow">Contato</span>
            <h1 className="display-title">
              Vamos conversar sobre o momento do seu negócio em saúde.
            </h1>
            <p>
              Se você busca mais organização, eficiência, crescimento ou clareza de
              gestão, a Vitae pode ajudar a estruturar o próximo passo.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell section-grid">
          <div
            ref={formRef}
            className={`contact-card glass-panel span-7 p-6 transition-all duration-700 md:p-8 ${
              formVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="eyebrow">Briefing inicial</span>
            <h2 className="display-title mt-4 text-4xl font-semibold text-stone-900">
              Conte o cenário atual e o que precisa evoluir.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600">
              Compartilhe seus desafios de operação, crescimento, pessoas, gestão
              ou finanças. A resposta inicial acontece em até 24 horas úteis.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">
                  Nome
                </label>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="voce@instituicao.com.br"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">
                  Mensagem
                </label>
                <textarea
                  name="mensagem"
                  value={form.mensagem}
                  onChange={handleChange}
                  placeholder="Descreva o contexto do seu empreendimento e quais desafios hoje estão travando resultado."
                  className={`${inputClass} min-h-40 resize-none`}
                  required
                />
              </div>
              <button type="submit" className="btn-primary mt-2 w-full sm:w-fit">
                Solicitar consultoria
              </button>
            </form>
          </div>

          <div
            ref={infoRef}
            className={`span-5 grid gap-4 transition-all duration-700 ${
              infoVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            {contactInfo.map((item, index) => (
              <article
                key={item.label}
                className={`contact-card gradient-card soft-panel p-7 reveal delay-${index + 1}`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-red-500">
                  {item.label}
                </p>
                <h3>{item.value}</h3>
                <p>{item.text}</p>
              </article>
            ))}

            <div className="gradient-card rounded-[2rem] border border-red-100 p-7 shadow-[0_22px_55px_rgba(130,18,37,0.1)]">
              <div className="medical-mesh" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-red-500">
                  Atuação
                </p>
                <h3 className="mt-3 display-title text-3xl font-semibold text-stone-900">
                  Consultoria estratégica para hospitais, clínicas e outras operações de saúde.
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Projetos voltados para performance operacional, crescimento,
                  governança, pessoas e eficiência financeira.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
