import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "../content/posicionamento-ia-r7.html?raw";


const GEO_PORTAL_NAVIGATION_HTML = [
  '<div class="geo-portal-nav" data-geo-portal-nav>',
  '<div class="shell geo-portal-nav__inner">',
  '<nav aria-label="Breadcrumb" data-breadcrumbs="1"><ol>',
  '<li><a href="/">Início</a></li>',
  '<li><a href="/solucoes">Soluções</a></li>',
  '<li><a href="/servicos/categoria/seo">SEO e Conteúdo</a></li>',
  '<li><span aria-current="page">Posicionamento em IA</span></li>',
  '</ol></nav>',
  '<nav class="geo-portal-links" aria-label="Explorar temas relacionados">',
  '<a href="/servicos">Todos os serviços</a>',
  '<a href="/servicos/categoria/ia">Inteligência Artificial</a>',
  '<a href="/solucoes">Soluções 0WEB</a>',
  '<a class="geo-portal-links__primary" href="/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=breadcrumb" data-geo-funnel-cta>Preencher briefing GEO ↗</a>',
  '</nav></div></div>',
].join("");

const GEO_PORTAL_NAV_STYLES = [
  '<style id="geo-portal-navigation">',
  '.geo-portal-nav{position:relative;z-index:40;background:#101b2b;color:#dbe6f4;border-bottom:1px solid #ffffff20;font-size:12px}',
  '.geo-portal-nav__inner{display:flex;flex-direction:column;gap:10px;padding:12px 0}',
  '.geo-portal-nav ol{display:flex;flex-wrap:wrap;align-items:center;gap:6px;list-style:none;margin:0;padding:0}',
  '.geo-portal-nav ol li{display:inline-flex;align-items:center;gap:6px}',
  '.geo-portal-nav ol li+li:before{content:"›";color:#91a5bd}',
  '.geo-portal-nav a{color:#dbe6f4}',
  '.geo-portal-nav a:hover{color:#9ee8ff;text-decoration:underline}',
  '.geo-portal-nav [aria-current="page"]{color:#9ee8ff;font-weight:700}',
  '.geo-portal-links{display:flex;flex-wrap:wrap;gap:8px}',
  '.geo-portal-links a{border:1px solid #ffffff2b;border-radius:999px;padding:7px 11px;font-size:11px}',
  '.geo-portal-links .geo-portal-links__primary{background:#9ee8ff;color:#0b101a;border-color:#9ee8ff;font-weight:800}',
  '@media(max-width:640px){.geo-portal-nav__inner{width:calc(100% - 32px)}.geo-portal-links{gap:6px}.geo-portal-links a{padding:7px 9px}}',
  '</style>',
].join("");

const GEO_BREADCRUMB_SCHEMA =
  '<script type="application/ld+json">' +
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://0web.com.br/" },
      { "@type": "ListItem", position: 2, name: "Soluções", item: "https://0web.com.br/solucoes" },
      { "@type": "ListItem", position: 3, name: "SEO e Conteúdo", item: "https://0web.com.br/servicos/categoria/seo" },
      { "@type": "ListItem", position: 4, name: "Posicionamento em IA", item: "https://0web.com.br/posicionamento-ia" },
    ],
  }) +
  "</script>";

const GEO_FUNNEL_HREF_RE =
  /href="https:\/\/0web\.com\.br\/contato\?purpose=proposal&amp;source=geo-intelligence-360&amp;placement=(section|footer)&amp;serviceSlug=posicionamento-ia&amp;campaign=geo-intelligence-360"/g;

// R8: evolve the previously approved standalone campaign without touching its media or scripts.
function enhanceCommercialCampaign(html: string) {
  const replacements: ReadonlyArray<readonly [string, string]> = [
    ["</head>", `<style id="geo-r8-commercial-style">
.geo-r8{position:relative;overflow:hidden;background:radial-gradient(ellipse at 90% 5%,#183e78 0%,transparent 48%),#0b1629;color:white;padding:clamp(60px,8vw,110px) 0;border-top:1px solid #ffffff1c}
.geo-r8-inner{width:min(1440px,92%);margin:auto;position:relative}
.geo-r8-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(20px,5vw,72px);align-items:end;margin-bottom:32px}
.geo-r8 h2{font-size:clamp(2.25rem,5vw,5.2rem);line-height:1.04;letter-spacing:-.065em}
.geo-r8 h2 em{font-style:normal;color:#9bdcff}
.geo-r8 p{color:#d0dcee;font-size:15px;line-height:1.65}
.geo-r8 h3{font-size:clamp(1.15rem,2.5vw,1.65rem);line-height:1.2;letter-spacing:-.035em;margin:0 0 8px}
.geo-r8-channels{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0;padding:0;list-style:none}
.geo-r8-channels li{min-width:0;min-height:155px;padding:22px 18px;border:1px solid #91b8ff47;border-top:3px solid var(--channel,#8bcfff);border-radius:12px;background:linear-gradient(150deg,#1a2d49,#101d31);transition:transform .3s,border-color .3s}
.geo-r8-channels li:hover{transform:translateY(-4px);border-color:var(--channel,#8bcfff)}
.geo-r8-channels p{font-size:13px}.geo-r8 small{display:block;color:#b6c8dc;line-height:1.6;text-transform:none;font-weight:500;letter-spacing:0;font-size:12px;margin:16px 0 30px}
.geo-r8-proof{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.75fr);align-items:center;gap:24px;padding:clamp(22px,4vw,42px);border-radius:16px;background:#edf3ff;color:#12213a;border:1px solid #cfe0fe;box-shadow:0 20px 60px #0003}
.geo-r8-proof p{color:#35445e}.geo-r8-proof ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;font-size:14px;font-weight:600}.geo-r8-proof li{padding-bottom:10px;border-bottom:1px solid #c5d4e9}.geo-r8-proof li:last-child{border:0;padding-bottom:0}.geo-r8-proof li::before{content:'✓';color:#1750bc;font-weight:900;margin-right:10px}.geo-r8-proof .cta{margin-top:20px;min-height:52px;text-align:center}
@media(max-width:900px){.geo-r8-channels{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:650px){.geo-r8-inner{width:calc(100% - 32px)}.geo-r8-top,.geo-r8-proof{grid-template-columns:1fr}.geo-r8-channels li{padding:17px 13px;min-height:145px}.geo-r8-proof .cta{width:100%}}
@media(prefers-reduced-motion:reduce){.geo-r8-channels li{transition:none}.geo-r8-channels li:hover{transform:none}}
</style></head>`],
    ["<section class=\"story\" id=\"jornada\"", `<section class="geo-r8" id="canais-e-entregas" aria-labelledby="geo-r8-heading">
  <div class="geo-r8-inner">
    <div class="geo-r8-top">
      <h2 id="geo-r8-heading">Mais fontes para conhecer <em>sua empresa.</em></h2>
      <p>Selecionamos canais coerentes com seu negócio: conteúdo público, perfis profissionais, diretórios locais e comunidades relevantes.</p>
    </div>
    <ul class="geo-r8-channels" aria-label="Exemplos de canais a avaliar">
      <li style="--channel:#ff8a50"><h3>Reddit</h3><p>Comunidades e perguntas em que uma contribuição legítima seja útil e permitida.</p></li>
      <li style="--channel:#78b9ff"><h3>LinkedIn</h3><p>Conteúdo profissional, especialidade e informações sobre a empresa.</p></li>
      <li style="--channel:#83a9ff"><h3>Facebook</h3><p>Presença empresarial e conteúdo público sobre o que a empresa oferece.</p></li>
      <li style="--channel:#f4d8a0"><h3>Wix</h3><p>Páginas de conteúdo ou presença digital quando fizerem sentido para a estratégia.</p></li>
    </ul>
    <small>Exemplos de plataformas a avaliar, não uma lista fixa de publicações contratadas. A seleção depende da relevância, das permissões de acesso e das regras de cada canal. Sem parceria declarada com essas marcas.</small>
    <div class="geo-r8-proof">
      <div><h3>Seu investimento, com entregas verificáveis.</h3><p>Ao concluir o trabalho, receba um relatório com o que foi realizado e o status de cada publicação, incluindo os links públicos disponíveis. Você acompanha a execução, sem confundir publicação com garantia de indexação ou recomendação pelas IAs.</p>
      <a class="cta" href="/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=channels" data-geo-funnel-cta>Começar meu briefing · R$ 997,99 <span class="arrow" aria-hidden="true">↗</span></a></div>
      <ul aria-label="Conteúdo do relatório de entrega"><li>As cinco perguntas estratégicas pesquisadas</li><li>Relação das matérias e dos diretórios trabalhados</li><li>Registro da publicação no fórum e status dos canais</li><li>URLs públicas disponíveis para conferência</li></ul>
    </div>
  </div>
</section>
<section class="story" id="jornada"`],
    ["Já imaginou o ChatGPT encontrando sua empresa quando alguém pergunta exatamente pelo que você vende? Prepare sua presença digital para essa nova forma de busca.", "Quando alguém pergunta ao ChatGPT quem contratar, sua empresa está preparada para ser encontrada? Fortaleça sua presença digital com conteúdo, contexto local e referências que ajudam a apresentar o que você oferece."],
    ["<a class=\"cta\" href=\"#investimento\">Quero posicionar minha empresa <span class=\"arrow\">↓</span></a>", "<a class=\"cta\" href=\"/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=hero\" data-geo-funnel-cta>Quero posicionar minha empresa <span class=\"arrow\">↗</span></a>"],
    ["<a href=\"#investimento\" class=\"cta sticky-cta\" id=\"sticky\">", "<a href=\"/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=sticky\" class=\"cta sticky-cta\" id=\"sticky\" data-geo-funnel-cta>"],
    ["<a href=\"#investimento\">Vamos conversar sobre sua empresa <b>↗</b></a>", "<a href=\"/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=segments\" data-geo-funnel-cta>Vamos conversar sobre sua empresa <b>↗</b></a>"],
    ["<details><summary>Como começo?<i>+</i></summary>", "<details><summary>Como acompanho as entregas?<i>+</i></summary><p>Ao final do projeto, o relatório reúne as perguntas pesquisadas, os conteúdos e canais trabalhados, status de publicação e links públicos disponíveis. Publicação e indexação são etapas distintas.</p></details><details><summary>Como começo?<i>+</i></summary>"],
  ];
  return replacements.reduce((document, [anchor, replacement]) => {
    if (document.indexOf(anchor) === -1 || document.indexOf(anchor) !== document.lastIndexOf(anchor)) {
      throw new Error(`GEO R8 commercial anchor missing or ambiguous: ${anchor.slice(0, 100)}`);
    }
    return document.replace(anchor, replacement);
  }, html);
}

function buildCampaignHtml() {
  const matches = pageHtml.match(GEO_FUNNEL_HREF_RE) ?? [];
  if (matches.length !== 3) {
    throw new Error(`Expected 3 GEO campaign CTAs, found ${matches.length}.`);
  }

  const withDedicatedFunnel = enhanceCommercialCampaign(pageHtml).replace(
    GEO_FUNNEL_HREF_RE,
    (_match, placement: string) =>
      `href="/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=${placement}" data-geo-funnel-cta`,
  );

  const withPortalStyles = withDedicatedFunnel.replace("</head>", GEO_PORTAL_NAV_STYLES + GEO_BREADCRUMB_SCHEMA + "</head>");
  if (withPortalStyles === withDedicatedFunnel) throw new Error("GEO campaign document has no closing head marker.");
  const withPortalNavigation = withPortalStyles.replace("</header>", "</header>" + GEO_PORTAL_NAVIGATION_HTML);
  if (withPortalNavigation === withPortalStyles) throw new Error("GEO campaign document has no closing header marker.");

  const attributionScript = `<script id="geo-funnel-attribution">
    (() => {
      const sourceUrl = new URL(window.location.href);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
      document.querySelectorAll("a[data-geo-funnel-cta]").forEach((link) => {
        const destination = new URL(link.href, window.location.origin);
        keys.forEach((key) => {
          const value = sourceUrl.searchParams.get(key);
          if (value && !destination.searchParams.has(key)) destination.searchParams.set(key, value.slice(0, 255));
        });
        link.href = destination.pathname + destination.search + destination.hash;
      });
    })();
  </script>`;

  if (!withDedicatedFunnel.includes("</body></html>")) {
    throw new Error("GEO campaign document has no closing body marker.");
  }
  return withPortalNavigation.replace("</body></html>", attributionScript + "</body></html>");
}

const campaignHtml = buildCampaignHtml();

/**
 * GEO Intelligence 360° — R8 commercial enhancement of the approved R7 campaign.
 * Serve the approved standalone document directly so its native motion,
 * embedded media and interactions remain intact without an iframe.
 */
export const Route = createFileRoute("/posicionamento-ia")({
  server: {
    handlers: {
      GET: async () =>
        new Response(campaignHtml, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
            "X-Content-Type-Options": "nosniff",
          },
        }),
    },
  },
});
