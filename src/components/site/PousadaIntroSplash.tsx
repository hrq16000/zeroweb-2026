import "@/styles/pousada-azul-atlantica-intro.css";

const LOGO = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797292558/pousada-azul-atlantica/logo-lockup.webp";

/** Branded route fallback: appears immediately while the dedicated page chunk resolves. */
export function PousadaIntroSplash({ loading = false }: { loading?: boolean }) {
  return (
    <div
      className={"paa-intro-splash " + (loading ? "paa-intro-splash--loading" : "paa-intro-splash--opening")}
      role="status"
      aria-label="Carregando a apresentação da Pousada Azul Atlântica"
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
