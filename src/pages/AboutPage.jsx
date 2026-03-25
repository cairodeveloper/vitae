import SectionTitle from '../components/SectionTitle'
import useScrollReveal from '../hooks/useScrollReveal'

const principles = [
  {
    title: 'Missão',
    text: 'Ajudar empreendimentos de saúde a crescer com mais eficiência, clareza de gestão e sustentabilidade operacional.',
  },
  {
    title: 'Visão',
    text: 'Ser referência em consultoria estratégica para organizações de saúde que querem evoluir com consistência.',
  },
  {
    title: 'Valores',
    text: 'Ética, precisão, proximidade, visão de dono e foco em resultado mensurável.',
  },
]

function AboutPage() {
  const [storyRef, storyVisible] = useScrollReveal()
  const [valuesRef, valuesVisible] = useScrollReveal()

  return (
    <div className="page-shell pt-28">
      <section className="section-pad">
        <div className="container-shell">
          <div className="section-heading reveal">
            <span className="eyebrow">Sobre a Vitae</span>
            <h1 className="display-title">
              Consultoria para quem empreende e opera na área da saúde.
            </h1>
            <p>
              A Vitae nasceu para apoiar empresas de saúde em momentos de expansão,
              reorganização e ganho de performance. Atuamos com leitura executiva,
              operacional e humana para transformar desafio em plano de ação.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div
          ref={storyRef}
          className={`container-shell transition-all duration-700 ${
            storyVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="split-card glass-panel">
            <div>
              <SectionTitle
                label="História"
                title="Vivência em saúde, gestão e crescimento de operações."
                description="Nossa trajetória foi construída ao lado de hospitais, clínicas, laboratórios e negócios que precisavam organizar melhor sua evolução."
                align="left"
              />
            </div>
            <div className="radar-list">
              <div className="radar-item">
                <span className="number-pip">01</span>
                <div>
                  <strong>Leitura de negócio</strong>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    Entendemos receitas, custos, fluxo operacional e os pontos que
                    mais afetam desempenho.
                  </p>
                </div>
              </div>
              <div className="radar-item">
                <span className="number-pip">02</span>
                <div>
                  <strong>Priorização executiva</strong>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    Cortamos dispersão para concentrar energia no que gera avanço.
                  </p>
                </div>
              </div>
              <div className="radar-item">
                <span className="number-pip">03</span>
                <div>
                  <strong>Implantação com acompanhamento</strong>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    Não ficamos só na recomendação: ajudamos a transformar plano em execução.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div
          ref={valuesRef}
          className={`container-shell transition-all duration-700 ${
            valuesVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <SectionTitle
            label="Princípios"
            title="A base da nossa atuação consultiva."
            description="Toda recomendação precisa fazer sentido para a rotina, para os números e para a sustentabilidade do negócio."
          />

          <div className="section-grid">
            {principles.map((item, index) => (
              <article
                key={item.title}
                className="insight-card gradient-card soft-panel span-4 p-8"
              >
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-red-500">
                  0{index + 1}
                </p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
