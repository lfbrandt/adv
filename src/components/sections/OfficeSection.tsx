const practiceModes = [
  { number: "01", label: "Consultoria e Assessoria Jurídica" },
  { number: "02", label: "Atuação Administrativa" },
  { number: "03", label: "Atuação Judicial — Contencioso" },
] as const;

export function OfficeSection() {
  return (
    <section
      id="escritorio"
      className="office-section"
      aria-labelledby="office-title"
    >
      <div className="container office-section__container">
        <p className="office-section__eyebrow">O Escritório</p>

        <div className="office-section__layout">
          <div className="office-section__heading-group">
            <h2 id="office-title" className="office-section__title">
              Advocacia estratégica <span>e humanizada.</span>
            </h2>
            <span className="office-section__accent" aria-hidden="true" />
          </div>

          <div className="office-section__content">
            <div className="office-section__copy">
              <p>
                O escritório Vidolin &amp; Goetzke Advogados Associados atua em
                várias áreas do Direito, de forma consultiva, preventiva,
                administrativa, extrajudicial e judicial, aliando sempre rigor
                técnico à atenção próxima em cada demanda.
              </p>
              <p>
                Mais do que analisar questões isoladas, estruturamos caminhos
                jurídicos claros e objetivos, pautados pela ética, pela
                transparência e pela gestão eficiente dos casos.
              </p>
            </div>

            <ol
              className="office-section__modes"
              aria-label="Formas de atuação"
            >
              {practiceModes.map((mode) => (
                <li key={mode.number}>
                  <span className="office-section__mode-label">
                    {mode.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
