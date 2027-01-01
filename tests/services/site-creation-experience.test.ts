import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const route = readFileSync("src/routes/servicos.$slug.tsx", "utf8");
const view = readFileSync("src/components/site/SiteCreationExperience.tsx", "utf8");
const css = readFileSync("src/components/site/site-creation-experience.css", "utf8");

test("fidelidade A editorial é exclusiva da criação de sites; demais serviços preservam compra direta", () => {
  expect(route).toContain('const isSiteCreation = slug === "criacao-de-sites";');
  expect(route).toContain("{isSiteCreation && <SiteCreationShowcase />}");
  expect(route).toContain("title={data.h1}");
  expect(route).toContain("<SiteCreationExperience title={data.h1} />");
  expect(route).toContain(") : isProduct ? (");
  expect(route).not.toContain('"contratar-site"');
  expect(route).toContain('const showDirectOffer = params.slug !== "criacao-de-sites";');
  expect(route).toContain('showDirectOffer && typeof loaderData.price === "number"');
  expect(route).toContain("<ServicePurchasePanel");
  expect(route).toContain("<ProductActionGate");
  expect(route).toContain("<ServiceKnowledge serviceSlug={slug}");
  expect(route).toContain("const url = absUrl(");
  expect(view).not.toMatch(/wa\.me|api\.whatsapp|tel:|<form|<iframe/);
  expect(view).not.toContain('className="sce-offer"');
  expect(view).not.toContain('Contrato avulso · escopo fechado');
  expect(view).not.toContain('href="#contratar-site"');
  expect(view).toContain('href="#sce-necessidade"');
});

test("experiência A inteira: recomendador, famílias, vitrine, comparador, assinaturas, editorial, FAQ e CTA final", () => {
  for (const marker of [
    "Seu negócio, <em>aceso</em> na cidade inteira.",
    "O que seu negócio precisa",
    "Quatro famílias.",
    "Não acredite.",
    "Ser encontrado é",
    "UMA PARCERIA SIMPLES",
    "Cada segmento pede uma",
    "O gramado responde à mão",
    "O aparelho abre na sua frente",
    "Do amanhecer à chegada",
    "Entenda antes de",
    "Vamos acender",
    "Preciso contratar tudo de uma vez?",
  ]) expect(view).toContain(marker);
  for (const slug of ["jkl-decor", "barbearia-do-guizao", "old-school-bakecheri", "pousada-azul-atlantica", "gosto-de-verao", "alarmam"]) {
    expect(view).toContain(`slug: "${slug}"`);
  }
  expect(view).toContain('href="/site-profissional"');
  expect(view).toContain('href="/site-90-por-ano"');
  expect(view).toContain("Modalidades distintas:");
  expect(view).toContain('h1 id="sce-title" className="sce-manifesto"');
  expect(view).toContain('device === "phone" ? "-390.webp" : "-640.webp"');
  expect(view).toContain("new IntersectionObserver");
  expect(view).toContain("document.hidden || motion.matches");
});

test("usa mídia real existente, sem autoplay nem alegações fabricadas", () => {
  for (const slug of ["jkl-decor", "old-school-bakecheri", "pousada-azul-atlantica", "barbearia-do-guizao"]) {
    expect(existsSync(`public/images/site-profissional/editorial/${slug}-390.webp`)).toBe(true);
    expect(existsSync(`public/images/site-profissional/editorial/${slug}-640.webp`)).toBe(true);
    expect(existsSync(`public/images/site-profissional/editorial/${slug}-1060.webp`)).toBe(true);
  }
  expect(existsSync("public/images/site-profissional/galeria/pousada-navegacao.webm")).toBe(true);
  expect(view).toContain('preload="none"');
  expect(view).not.toContain("autoPlay");
  expect(view).toContain("Exemplo ilustrativo · simulação");
  expect(view).toContain("simulações de direção, não sites de clientes");
});

test("teclado, foco e movimento reduzido preservados", () => {
  expect(view).toContain("aria-pressed={need.key === n.key}");
  expect(view).toContain('id="sce-reveal"');
  expect(view).toContain('id="sce-phone-range"');
  expect(view).toContain('id="sce-stay-range"');
  expect(css).toContain("prefers-reduced-motion:reduce");
  expect(css).toContain(":focus-visible");
  expect(css).toContain("--sce-ink:#04101d");
  expect(css).toContain("--sce-paper:#f4efe4");
});

test("descrição integral do catálogo permanece disponível aos demais detalhes de serviço", () => {
  expect(route).toContain('<p className="text-base text-muted-foreground leading-relaxed">{data.description}</p>');
  expect(view).not.toContain("{description}");
  expect(route).toContain("isProduct && !isSiteCreation");
});

test("R3 tem funil institucional dedicado e SSR fallback sem WhatsApp ou contato solto",()=>{
 const funnel=readFileSync("src/components/site/SiteCreationFunnel.tsx","utf8");
 expect(view).toContain("<SiteCreationFunnel />");
 expect(view).toContain('entry="recomendador" need={need.key}');
 expect(route).toContain('SiteCreationFunnelCTA entry="footer"');
 expect(funnel).toContain('href="#sce-funil"');
 expect(funnel).toContain('href="/api/public/criacao-de-sites"');
 expect(funnel).toContain("GeoIntelligenceLocationField");
 expect(funnel).toContain("submitSiteCreationLead");
 expect(funnel).not.toMatch(/wa\.me|mailto:|\/contato\?/);
});

test("R3 ficha nativa mantém navegação e abertura independente da prévia",()=>{
 expect(view).toContain("<dialog ref={projectDialog}");
 expect(view).toContain("dialog.showModal()");
 expect(view).toContain("focus({ preventScroll: true })");
 expect(view).toContain('target="_blank" rel="noopener noreferrer"');
 expect(view).toContain("Prévia ao vivo · nova aba");
 expect(view).toContain("aria-haspopup=\"dialog\"");
 expect(view).not.toContain("<iframe");
});

test("R3 capas, comparador e teia editorial possuem fonte real e fallback honesto",()=>{
  for(const f of ["presenca-basica-desktop.svg","presenca-basica-mobile.svg","guia-presenca.svg","guia-busca-local.svg","guia-modalidades.svg","gosto-de-verao-390.webp","gosto-de-verao-640.webp","gosto-de-verao-1060.webp"]) expect(existsSync("public/images/site-profissional/editorial/"+f)).toBe(true);
  expect(view).toContain("simulação de um perfil básico, não um antes histórico");
  expect(view).toContain("sce-cmp-divider");
  expect(view).toContain('className="sce-container sce-network"');
  expect(view).toContain("stage.dataset.sceMotionReady");
  expect(view).toContain('media.addEventListener("change", setup)');
  expect(css).toContain("prefers-reduced-motion:no-preference");
});

test("R3 tem seis capturas móveis verdadeiras e preserva posição do visitante",()=>{
 expect(existsSync("public/images/site-profissional/editorial/alarmam-390.webp")).toBe(true);
 expect(existsSync("public/images/site-profissional/editorial/alarmam-640.webp")).toBe(true);
 expect(existsSync("public/images/site-profissional/editorial/alarmam-1060.webp")).toBe(true);
 expect(view).toContain('image: "alarmam"');
 expect(view).toContain("projectReturn.current={x:window.scrollX,y:window.scrollY}");
 expect(view).toContain('behavior:"instant"');
});


test("R4 não renderiza títulos vazios e limita o tratamento editorial às rotas aprovadas", () => {
  for (const key of ["problems", "benefits", "process", "faq"]) expect(route).toContain(`{data.${key}.length > 0 && <section`);
  expect(route).toContain("service-editorial-anchor");
  expect(route).toContain('"service-editorial-tail service-editorial-creation"');
  expect(route).toContain('"service-editorial-tail service-editorial-seo"');
  const tail=readFileSync("src/components/site/service-editorial-refinement.css","utf8");
  expect(tail).toContain("scroll-margin-top");
  const annual=readFileSync("src/routes/site-90-por-ano.tsx","utf8");
  expect(annual).toContain("const SiteQuiz = lazy(loadSiteQuiz)");
  expect(annual).toContain("onPointerEnter={prepareSiteQuiz}");
  expect(annual).toContain("onFocus={prepareSiteQuiz}");
  expect(annual).toContain('offer="site-90-por-ano"');
  const quiz=readFileSync("src/lib/site-profissional/Quiz.tsx","utf8");
  expect(quiz).toContain("Sua amostra gratuita · R$ 90/ano");
});

test("R4.2 assinaturas usam interação real, trilha determinística e mídia conceitual",()=>{
 expect(view).toContain("Math.imul(seed, 1664525)");
 expect(view).toContain("cutPath(previous ?? point, point");
 expect(view).toContain("if (!visible || document.hidden || motion.matches)");
 expect(view).toContain("time - last >= 50");
 expect(view).toContain("Cortar faixa");
 expect(view).toContain("Gramado restaurado.");
 expect(view).toContain("pointercancel");
 expect(view).toContain("translate3d(");
 expect(css).toContain("transform-style:preserve-3d");
 expect(view).toContain('src="/images/pousada-azul-atlantica/hero.webp"');
 expect(existsSync("public/images/pousada-azul-atlantica/hero.webp")).toBe(true);
 expect(view).toContain("iluminação conceitual simulada");
 expect(css).toContain("filter:brightness");
});
