import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

const services = [
  {
    title: 'Reestruturação operacional',
    description: 'Mapeamos fluxos, gargalos, tempo de atendimento, ocupação e produtividade para reduzir ruído e aumentar eficiência.',
    benefit: 'Operação mais estável e previsível',
  },
  {
    title: 'Planejamento de expansão',
    description: 'Apoiamos abertura de novas unidades, crescimento regional e aumento de capacidade com leitura financeira e operacional.',
    benefit: 'Crescimento sem perder controle',
  },
  {
    title: 'Gestão financeira',
    description: 'Atuamos em custos, margem, contratos, orçamento e indicadores para sustentar decisões com mais segurança.',
    benefit: 'Melhor leitura econômica do negócio',
  },
  {
    title: 'Governança e indicadores',
    description: 'Criamos ritos de gestão, painéis de acompanhamento e prioridades executivas para lideranças mais rápidas e objetivas.',
    benefit: 'Decisão orientada por dados',
  },
  {
    title: 'Desenvolvimento de lideranças',
    description: 'Fortalecemos gestores e equipes para melhorar alinhamento, responsabilidade, comunicação e execução.',
    benefit: 'Times mais maduros e produtivos',
  },
  {
    title: 'Compliance e qualidade',
    description: 'Ajustamos processos para elevar conformidade regulatória, segurança e consistência assistencial.',
    benefit: 'Mais segurança e menos retrabalho',
  },
]

const lenses = [
  'Performance operacional',
  'Crescimento sustentável',
  'Governança executiva',
]

function ServicesPage() {
  return (
    <div className="page-shell pt-28">
      <section className="section-pad">
        <div className="container-shell">
          <div className="split-card glass-panel">
            <div className="reveal">
              <span className="eyebrow">Soluções Vitae</span>
              <h1 className="display-title mt-4 text-5xl font-semibold text-stone-900 md:text-6xl">
                Consultoria para organizar, escalar e fortalecer negócios de saúde.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-stone-600">
                Nossas frentes de atuação foram desenhadas para empreendimentos que
                precisam ganhar eficiência, melhorar gestão e crescer com mais base.
              </p>
              <div className="tag-row">
                {lenses.map((lens) => (
                  <span key={lens} className="tag">
                    {lens}
                  </span>
                ))}
              </div>
            </div>

            <div className="gradient-card soft-panel rounded-[2rem] p-8 reveal delay-2">
              <p className="text-sm font-bold uppercase tracking-[0.26em] text-red-500">
                Como atuamos
              </p>
              <div className="radar-list mt-5">
                <div className="radar-item">
                  <span className="number-pip">01</span>
                  <div>
                    <strong>Diagnóstico do cenário atual</strong>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      Leitura de operação, finanças, pessoas e estrutura de gestão.
                    </p>
                  </div>
                </div>
                <div className="radar-item">
                  <span className="number-pip">02</span>
                  <div>
                    <strong>Priorização de alavancas</strong>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      Definição do que gera mais impacto no curto e médio prazo.
                    </p>
                  </div>
                </div>
                <div className="radar-item">
                  <span className="number-pip">03</span>
                  <div>
                    <strong>Implantação e acompanhamento</strong>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      Execução assistida para consolidar resultado e governança.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            label="Portfólio de soluções"
            title="Frentes práticas para empreendimentos de saúde que querem avançar."
            description="Cada serviço foi pensado para sair da teoria e impactar operação, margem, expansão e liderança."
          />

          <div className="section-grid">
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`feature-card gradient-card soft-panel span-4 reveal delay-${(index % 4) + 1}`}
              >
                <div className="feature-icon">
                  <span className="text-sm font-black text-red-700">{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="highlight-box mt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-red-500">
                    Impacto esperado
                  </p>
                  <p className="mt-2 text-sm leading-6 text-stone-700">{service.benefit}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container-shell">
          <div className="gradient-card rounded-[2.3rem] border border-red-100 px-6 py-10 md:px-10">
            <div className="medical-mesh" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow">Sob medida</span>
                <h2 className="display-title mt-4 text-4xl font-semibold text-stone-900">
                  Nem todo desafio cabe em um escopo padrão.
                </h2>
                <p className="mt-4 text-base leading-8 text-stone-600">
                  Montamos projetos personalizados para redes, hospitais, clínicas e
                  operações que atravessam momentos de reorganização ou expansão.
                </p>
              </div>
              <Link to="/contact" className="btn-primary">
                Solicitar proposta
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
