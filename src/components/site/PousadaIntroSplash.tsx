import "@/styles/pousada-azul-atlantica-intro.css";

const HERO = "/images/pousada-azul-atlantica/hero.webp";
const LOGO = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797292558/pousada-azul-atlantica/logo-lockup.webp";

/**
 * The opening layer is decorative and transparent: it never covers the LCP photo.
 * If the lazy page suspends during hydration, the loading state keeps the real
 * hero photograph and its first-screen message visible instead of showing a blank.
 */
export function PousadaIntroSplash({ loading = false }: { loading?: boolean }) {
  if (loading) {
    return (
      <section
        className="paa-intro-splash paa-intro-splash--loading"
        aria-label="Apresentação da Pousada Azul Atlântica"
        aria-busy="true"
        data-paa-intro-state="loading"
      >
        <div className="paa-intro-splash__fallback">
          <div className="paa-intro-splash__fallback-copy">
            <p className="paa-intro-splash__fallback-kicker">PRAIA DO MORRO · GUARAPARI — ES</p>
            <h1>Seu descanso começa <em>a poucos passos do mar.</em></h1>
            <p className="paa-intro-splash__fallback-description">
              Na Praia do Morro, a Pousada Azul Atlântica combina hospedagem prática,
              café da manhã incluso e uma proposta acolhedora para casais, famílias
              e quem viaja com seu pet.
            </p>
            <p className="paa-intro-splash__fallback-trust">
              Cerca de 200 m da praia <span /> Café da manhã incluso <span /> Pet friendly
            </p>
          </div>
          <div className="paa-intro-splash__fallback-visual">
            <img
              src={HERO}
              alt="Vista real da orla da Praia do Morro, em Guarapari"
              width="520"
              height="693"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="paa-intro-splash__fallback-stamp">
              <span>AZUL</span>
              <strong>ATLÂNTICA</strong>
              <small>GUARAPARI · ES</small>
            </div>
            <div className="paa-intro-splash__fallback-depth">
              <span>LOCALIZAÇÃO PRIVILEGIADA</span>
              <strong>200 m</strong>
              <small>da Praia do Morro</small>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      className="paa-intro-splash paa-intro-splash--opening"
      aria-hidden="true"
      data-paa-intro-state="opening"
    >
      <div className="paa-intro-splash__brand">
        <div
          className="paa-intro-splash__logo"
          aria-hidden="true"
          style={{ backgroundImage: `url("${LOGO}")` }}
        />
        <span>GUARAPARI · ESPÍRITO SANTO</span>
      </div>
    </div>
  );
}
