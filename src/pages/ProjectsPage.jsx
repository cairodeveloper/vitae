import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

const projects = [
  {
    title: 'Hospital Regional Sul',
    category: 'Eficiência hospitalar',
    description: 'Redução de 32% no tempo de espera com revisão de fluxos assistenciais, triagem e coordenação entre equipes.',
    tags: ['Processos', 'Hospitalar', 'Produtividade'],
  },
  {
    title: 'Clínica VidaPlena',
    category: 'Plano de expansão',
    description: 'Estruturação para abertura de três novas unidades com leitura de capacidade, operação e retorno financeiro.',
    tags: ['Expansão', 'Financeiro', 'Clínicas'],
  },
  {
    title: 'Rede Saúde+',
    category: 'Gestão por indicadores',
    description: 'Implantação de dashboards e ritos de acompanhamento para integrar cinco unidades com leitura executiva em tempo real.',
    tags: ['Indicadores', 'Dados', 'Rede'],
  },
  {
    title: 'Instituto MedCare',
    category: 'Liderança e cultura',
    description: 'Programa para formação de gestores clínicos com melhora em alinhamento, execução e retenção de talentos.',
    tags: ['Liderança', 'Pessoas', 'Gestão'],
  },
  {
    title: 'Laboratório BioVita',
    category: 'Compliance e qualidade',
    description: 'Adequação regulatória com eliminação de não conformidades críticas e aumento de previsibilidade operacional.',
    tags: ['Qualidade', 'Regulação', 'Laboratório'],
  },
  {
    title: 'Maternidade Nascer Bem',
    category: 'Redução de custos',
    description: 'Economia anual superior a R$ 1,2M por meio de revisão contratual, padronização de insumos e ajuste de escalas.',
    tags: ['Custos', 'Contratos', 'Maternidade'],
  },
]

const results = [
  { value: '+50', label: 'projetos conduzidos no setor' },
  { value: '+30', label: 'instituições atendidas' },
  { value: '98%', label: 'satisfação dos clientes' },
  { value: '10+', label: 'anos de experiência em saúde' },
]

function ProjectsPage() {
  return (
    <div className="page-shell pt-28">
      <section className="section-pad">
        <div className="container-shell">
          <div className="split-card glass-panel">
            <div className="reveal">
              <span className="eyebrow">Resultados aplicados</span>
              <h1 className="display-title mt-4 text-5xl font-semibold text-stone-900 md:text-6xl">
                Cases de consultoria para negócios de saúde que precisavam performar melhor.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-stone-600">
                Cada projeto nasce de um desafio concreto de operação, crescimento,
                liderança ou eficiência financeira. O foco é sempre resolver o que
                trava o avanço do empreendimento.
              </p>
            </div>

            <div className="stats-grid reveal delay-2">
              {results.map((item) => (
                <div key={item.label} className="stat-panel">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            label="Seleção de projetos"
            title="Exemplos de como a Vitae transforma desafios em tração."
            description="Uma amostra de trabalhos feitos para aumentar produtividade, estruturar crescimento e melhorar gestão em empreendimentos de saúde."
          />

          <div className="section-grid">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className={`timeline-card gradient-card soft-panel span-4 p-8 reveal delay-${(index % 4) + 1}`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-red-500">
                  {project.category}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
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
                <span className="eyebrow">Seu próximo case</span>
                <h2 className="display-title mt-4 text-4xl font-semibold text-stone-900">
                  O próximo avanço operacional ou estratégico pode começar com um bom diagnóstico.
                </h2>
                <p className="mt-4 text-base leading-8 text-stone-600">
                  Vamos entender o momento da sua empresa e desenhar um caminho com
                  prioridades, metas e execução.
                </p>
              </div>
              <Link to="/contact" className="btn-primary">
                Começar projeto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
