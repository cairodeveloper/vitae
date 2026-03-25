import { Link } from 'react-router-dom'
import nurseImg from '../assets/nurse.avif'
import SectionTitle from '../components/SectionTitle'

const priorities = [
  {
    title: 'Expansão com base financeira sólida',
    text: 'Estruturamos crescimento para clínicas, hospitais e operações de saúde sem perder margem, previsibilidade e capacidade de entrega.',
  },
  {
    title: 'Eficiência operacional assistencial',
    text: 'Atuamos nos gargalos que travam agenda, fluxo, faturamento, ocupação e desempenho das equipes.',
  },
  {
    title: 'Governança para decisões mais rápidas',
    text: 'Criamos leituras gerenciais, prioridades e ritos de acompanhamento para a liderança agir com mais segurança.',
  },
]

const indicators = [
  { value: '+32%', label: 'ganho médio em eficiência operacional' },
  { value: '+18%', label: 'aumento recorrente de produtividade' },
  { value: '24h', label: 'tempo médio de retorno inicial' },
]

const pillars = [
  {
    title: 'Operação',
    text: 'Fluxos clínicos e administrativos mais enxutos, previsíveis e sustentáveis.',
  },
  {
    title: 'Crescimento',
    text: 'Planejamento de expansão, performance comercial e leitura financeira do negócio.',
  },
  {
    title: 'Pessoas e gestão',
    text: 'Lideranças mais preparadas, metas mais claras e cultura orientada a resultado.',
  },
]

const signals = [
  'Diagnóstico executivo da operação e dos números',
  'Priorização de gargalos críticos com impacto real',
  'Plano de ação para performance, crescimento e governança',
]

function HomePage() {
  return (
    <div className="page-shell pt-28">
      <section className="section-pad">
        <div className="container-shell hero-grid">
          <div className="reveal">
            <span className="eyebrow">Consultoria em saúde</span>
            <div className="section-heading">
              <h1 className="display-title">
                Crescimento, eficiência e gestão para empreendimentos da área da saúde.
              </h1>
              <p>
                A Vitae ajuda hospitais, clínicas, laboratórios e operações de saúde
                a crescer com mais organização, melhor performance operacional e
                decisões estratégicas mais claras. O foco é negócio, resultado e
                sustentabilidade da operação.
              </p>
            </div>

            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">
                Solicitar diagnóstico
              </Link>
              <Link to="/projects" className="btn-secondary">
                Ver cases e resultados
              </Link>
            </div>

            <div className="metric-strip reveal delay-1">
              {indicators.map((item) => (
                <div key={item.label} className="metric-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal delay-2">
            <div className="gradient-card glass-panel relative rounded-[2.2rem] p-4 md:p-6">
              <div className="medical-mesh" />
              <div className="floating-orb right-8 top-8 h-16 w-16 bg-red-200/80" />
              <div className="floating-orb bottom-10 left-8 h-10 w-10 bg-rose-300/80" />
              <div className="relative overflow-hidden rounded-[1.8rem]">
                <img
                  src={nurseImg}
                  alt="Profissional de saúde representando excelência e gestão"
                  className="h-[560px] w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2d0e13] via-[#2d0e13]/65 to-transparent p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.32em] text-red-100/80">
                    Performance com clareza
                  </p>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-red-50/90">
                    Consultoria para transformar operação, liderança e crescimento em
                    vantagem competitiva no setor de saúde.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            label="Onde atuamos"
            title="A Vitae entra nos pontos que mais movem um empreendimento de saúde."
            description="Nossa atuação combina leitura financeira, operação, governança e desenvolvimento da liderança para gerar resultado consistente."
          />

          <div className="section-grid">
            {priorities.map((item, index) => (
              <article
                key={item.title}
                className={`feature-card gradient-card soft-panel span-4 reveal delay-${index + 1}`}
              >
                <div className="feature-icon">
                  <span className="text-sm font-black">{index + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="split-card glass-panel">
            <div className="reveal">
              <span className="eyebrow">Método Vitae</span>
              <h2 className="display-title mt-4 text-4xl font-semibold text-stone-900 md:text-5xl">
                Diagnóstico, priorização e execução com foco em resultado real.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-stone-600">
                Nosso trabalho começa na leitura do cenário, passa por definição de
                prioridades e avança para um plano claro de implantação com
                acompanhamento executivo.
              </p>
              <div className="tag-row">
                <span className="tag">Hospitais</span>
                <span className="tag">Clínicas</span>
                <span className="tag">Laboratórios</span>
              </div>
            </div>

            <div className="radar-list reveal delay-2">
              {signals.map((signal, index) => (
                <div key={signal} className="radar-item">
                  <span className="number-pip">0{index + 1}</span>
                  <div>
                    <strong>{signal}</strong>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      Estruturação prática para sair do improviso e acelerar
                      desempenho com governança.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            label="Pilares"
            title="Três frentes que sustentam a evolução de um negócio em saúde."
            description="Modernidade visual, sim, mas com a mensagem certa: estratégia, operação e pessoas."
          />

          <div className="section-grid">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className={`insight-card soft-panel span-4 p-8 reveal delay-${index + 1}`}
              >
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-red-500">
                  Pilar {index + 1}
                </p>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="gradient-card relative overflow-hidden rounded-[2.4rem] border border-red-100 px-6 py-10 shadow-[0_28px_70px_rgba(130,18,37,0.12)] md:px-12">
            <div className="medical-mesh" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="eyebrow">Próximo passo</span>
                <h2 className="display-title mt-4 text-4xl font-semibold text-stone-900 md:text-5xl">
                  Sua operação pode crescer mais com menos ruído, menos desperdício e mais direção.
                </h2>
                <p className="mt-5 text-base leading-8 text-stone-600">
                  Conte o momento do seu empreendimento e a Vitae monta uma leitura
                  estratégica para acelerar a próxima fase.
                </p>
              </div>
              <Link to="/contact" className="btn-primary">
                Falar com a Vitae
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
