import "@/styles/pousada-azul-atlantica-intro.css";

const LOGO = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797292558/pousada-azul-atlantica/logo-lockup.webp";
const HERO = "/images/pousada-azul-atlantica/hero.webp";

/** Rich route fallback and short branded opening; keeps useful content visible before the page chunk resolves. */
export function PousadaIntroSplash({ loading = false }: { loading?: boolean }) {
  // The route preloads the Pousada page; do not mount the legacy fixed intro layer.
  if (!loading) return null;
  return (
    <div
      className="paa-intro-splash paa-intro-splash--loading"
      role={loading ? "status" : "presentation"}
      aria-label={loading ? "Carregando a apresentação da Pousada Azul Atlântica" : undefined}
    >
      <div className="paa-intro-splash__scene" aria-hidden="true">
        <img className="paa-intro-splash__ocean" src={HERO} alt="" fetchPriority="high" decoding="async" />
        <span className="paa-intro-splash__horizon" />
        <span className="paa-intro-splash__light" />
        <span className="paa-intro-splash__wave paa-intro-splash__wave--one" />
        <span className="paa-intro-splash__wave paa-intro-splash__wave--two" />
      </div>
      <div className="paa-intro-splash__content">
        <div className="paa-intro-splash__brand">
          <img className="paa-intro-splash__logo" src={LOGO} alt="Pousada Azul Atlântica" width="220" height="118" />
          <span>GUARAPARI · ESPÍRITO SANTO</span>
        </div>
        <div className="paa-intro-splash__copy">
          <p>POUSADA AZUL ATLÂNTICA · PRAIA DO MORRO</p>
          <h1>Seu descanso começa <em>a poucos passos do mar.</em></h1>
          <span>Hospedagem acolhedora, café da manhã incluso e Guarapari ao seu alcance.</span>
        </div>
        <div className="paa-intro-splash__signature"><i /> MAR · CONFORTO · GUARAPARI</div>
      </div>
    </div>
  );
}
