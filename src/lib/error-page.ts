export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex,nofollow" />
    <meta name="theme-color" content="#07152f" />
    <title>Instabilidade temporária · 0WEB</title>
    <style>
      :root { color-scheme: dark; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #07152f; color: #f7f9ff; }
      * { box-sizing: border-box; }
      body { min-height: 100vh; margin: 0; display: flex; flex-direction: column; background: radial-gradient(ellipse at 50% 10%, rgba(0,102,255,.22), transparent 48%), linear-gradient(145deg, #07152f, #0b1d3d 58%, #07152f); }
      a { color: inherit; text-decoration: none; }
      .site-header { width: 100%; border-bottom: 1px solid rgba(255,255,255,.12); background: rgba(7,21,47,.78); }
      .header-inner, .footer-inner { width: min(100% - 40px, 1120px); margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
      .header-inner { min-height: 76px; }
      .brand { display: inline-flex; align-items: center; gap: 9px; font-size: 25px; font-weight: 800; letter-spacing: -.06em; }
      .brand-mark { color: #63a4ff; }
      nav { display: flex; align-items: center; flex-wrap: wrap; gap: 22px; color: #c6d4ec; font-size: 13px; font-weight: 600; }
      nav a:hover, .footer a:hover { color: #fff; }
      main { flex: 1; display: grid; place-items: center; padding: 64px 20px; }
      .panel { width: min(100%, 660px); padding: clamp(28px, 6vw, 56px); border: 1px solid rgba(255,255,255,.14); border-radius: 28px; background: rgba(13,31,62,.84); box-shadow: 0 28px 90px rgba(0,0,0,.28); text-align: center; }
      .eyebrow { margin: 0 0 14px; color: #7eb4ff; font-size: 11px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase; }
      h1 { margin: 0; font-size: clamp(30px, 5vw, 46px); line-height: 1.08; letter-spacing: -.045em; }
      .message { max-width: 480px; margin: 18px auto 0; color: #c6d4ec; font-size: 16px; line-height: 1.7; }
      .actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-top: 30px; }
      .actions a, .actions button { min-height: 46px; display: inline-flex; align-items: center; justify-content: center; padding: 12px 19px; border: 1px solid rgba(255,255,255,.22); border-radius: 999px; background: transparent; color: #f7f9ff; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
      .actions .primary { border-color: #2678ff; background: #1769ed; }
      .actions a:hover, .actions button:hover { filter: brightness(1.12); }
      .footer { border-top: 1px solid rgba(255,255,255,.12); color: #aebfda; font-size: 12px; }
      .footer-inner { min-height: 68px; }
      @media (max-width: 640px) {
        .header-inner { min-height: 68px; }
        nav { gap: 12px; font-size: 12px; }
        .header-inner nav { display: none; }
        .footer-inner { align-items: flex-start; flex-direction: column; justify-content: center; padding: 18px 0; }
      }
    </style>
  </head>
  <body>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="/" aria-label="0WEB — página inicial"><span class="brand-mark">0</span>WEB</a>
        <nav aria-label="Navegação principal">
          <a href="/">Início</a>
          <a href="/solucoes">Soluções</a>
          <a href="/portfolio">Portfólio</a>
          <a href="/contato">Contato</a>
        </nav>
      </div>
    </header>
    <main>
      <section class="panel" role="alert" aria-labelledby="error-title">
        <p class="eyebrow">0WEB · Recuperação do sistema · Erro 500</p>
        <h1 id="error-title">Estamos ajustando algo por aqui.</h1>
        <p class="message">Ocorreu uma instabilidade temporária ao carregar esta página. Tente novamente ou continue navegando pelo portal.</p>
        <div class="actions">
          <button class="primary" type="button" onclick="location.reload()">Tentar novamente</button>
          <a href="/">Ir para o início</a>
          <a href="/contato">Falar com a 0WEB</a>
        </div>
      </section>
    </main>
    <footer class="footer">
      <div class="footer-inner">
        <span>0WEB · Tecnologia que gera crescimento.</span>
        <nav aria-label="Links de suporte">
          <a href="/faq">Perguntas frequentes</a>
          <a href="/politica-privacidade">Privacidade</a>
        </nav>
      </div>
    </footer>
  </body>
</html>`;
}
