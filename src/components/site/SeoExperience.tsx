import { useState } from "react";
import "./seo-experience.css";

const signals = [
  { id: "technical", label: "SEO técnico", shorthand: "Base técnica", detail: "Rastreamento, indexação, velocidade e arquitetura. Antes de produzir mais conteúdo, identificamos o que impede os buscadores de ler as páginas.", checks: ["URLs canônicas, sitemap e robots","Experiência mobile e Core Web Vitals","Dados estruturados coerentes"] },
  { id: "local", label: "SEO local", shorthand: "Cidade e região", detail: "Serviços associados à região real de atendimento e Perfil da Empresa no Google consistente. Sem endereços fictícios ou páginas locais vazias.", checks: ["Consistência de nome, área e contato","Páginas úteis para cidades atendidas","Perfil, mapa e avaliações legítimas"] },
  { id: "content", label: "Conteúdo estratégico", shorthand: "Intenção de busca", detail: "Organização editorial por buscas curtas e perguntas específicas, com páginas complementares interligadas e respostas que ajudam de verdade.", checks: ["Mapeamento de termos e perguntas","Conteúdo original e revisado","Links internos que orientam o visitante"] },
  { id: "authority", label: "Autoridade e reputação", shorthand: "Confiança", detail: "Referências públicas, menções pertinentes e conteúdo confiável. Acompanhamos a origem das oportunidades sem prometer posição ou citações.", checks: ["Referências e fontes verificáveis","Menções relevantes sem compra de links","Impressões, cliques e leads mensurados"] },
] as const;

type Signal = (typeof signals)[number]["id"];
const searchExamples = [
  { query: "assistência técnica de notebook", intent: "Busca curta · serviço", title: "Manutenção de notebooks | Empresa Exemplo", snippet: "Serviços, tipos de reparo, região atendida e caminho claro para solicitar avaliação." },
  { query: "quem faz manutenção de notebook em São José dos Pinhais", intent: "Busca longa · serviço + local", title: "Manutenção de notebook em São José dos Pinhais | Empresa Exemplo", snippet: "Informações específicas sobre atendimento local e como funciona o diagnóstico." },
  { query: "meu notebook está esquentando, o que fazer?", intent: "Busca longa · necessidade", title: "Notebook superaquecendo: o que avaliar | Empresa Exemplo", snippet: "Orientação sobre sintomas, quando buscar assistência e próximos passos." },
] as const;

const simFronts = [
  { id: "base", label: "Site rápido e bem estruturado", detail: "Carrega rápido no celular e o Google entende cada página.", weight: 28 },
  { id: "mapa", label: "Google Meu Negócio completo", detail: "Perfil no mapa com categoria, área de atendimento e fotos.", weight: 26 },
  { id: "conteudo", label: "Conteúdo que responde dúvidas", detail: "Páginas por serviço e cidade, do jeito que o cliente pergunta.", weight: 24 },
  { id: "reputacao", label: "Avaliações de clientes reais", detail: "Reputação visível na busca, construída com atendimento de verdade.", weight: 14 },
] as const;
type SimFront = (typeof simFronts)[number]["id"];

const pains = [
  { id: "ninguem", label: "Ninguém me encontra no Google", title: "Comece pela base que o buscador lê", body: "Antes de produzir mais conteúdo, auditamos rastreamento, indexação e estrutura — e criamos páginas para as buscas que realmente geram cliente no seu segmento e na sua cidade." },
  { id: "concorrente", label: "O concorrente aparece antes", title: "Entenda por que ele está na frente", body: "Comparamos estrutura, conteúdo e reputação com quem ocupa as primeiras posições e priorizamos as frentes que fecham essa distância, sem promessa de posição exata." },
  { id: "mapa", label: "Não apareço no mapa", title: "Perfil local consistente e completo", body: "Categoria, área de atendimento, informações e avaliações legítimas no Perfil da Empresa no Google, ligados às páginas locais do seu site." },
  { id: "visita", label: "Tenho visita, mas não vira contato", title: "Da visita ao pedido de orçamento", body: "Revisamos intenção de busca, conteúdo e caminho até o contato: página certa para cada pergunta, com próximo passo claro para quem está pronto para pedir." },
  { id: "anuncio", label: "Dependo só de anúncio pago", title: "Construa a presença que não desliga", body: "SEO constrói ativos que continuam gerando tráfego — conteúdo, autoridade e presença local — enquanto o tráfego pago cobre o curto prazo. Os dois podem andar juntos." },
] as const;
type Pain = (typeof pains)[number]["id"];

export function SeoExperience() {
  const [active, setActive] = useState<Signal>("technical");
  const [example, setExample] = useState(0);
  const [before, setBefore] = useState(false);
  const [segment, setSegment] = useState("marido de aluguel");
  const [city, setCity] = useState("São José dos Pinhais");
  const [sim, setSim] = useState<Record<SimFront, boolean>>({ base: false, mapa: false, conteudo: false, reputacao: false });
  const [compare, setCompare] = useState(50);
  const [pain, setPain] = useState<Pain | null>(null);
  const visibility = 8 + simFronts.reduce((sum, front) => sum + (sim[front.id] ? front.weight : 0), 0);
  const activePain = pains.find((item) => item.id === pain) ?? null;
  const query = `${segment.trim() || "seu serviço"} em ${city.trim() || "sua cidade"}`;
  const point = signals.find(s => s.id === active) ?? signals[0];
  const preview = searchExamples[example];
  return <div className="seo-exp">
    <section className="seo-hero" aria-labelledby="seo-exp-title">
      <div className="seo-shell seo-hero-grid">
        <div>
          <p className="seo-kicker">0WEB / INTELIGÊNCIA DE BUSCA</p>
          <h1 id="seo-exp-title">SEO para ser encontrado.<br/><em>Ser escolhido.</em></h1>
          <p className="seo-lede">SEO técnico, local e estratégico para empresas que precisam transformar buscas relevantes em novas oportunidades. Atendimento online em todo o Brasil.</p>
          <a className="seo-cta" href="#seo-diagnostico">Solicitar diagnóstico de SEO <span aria-hidden="true">↗</span></a>
          <a className="seo-secondary" href="#seo-plano">Ver escopo e plano mensal ↓</a>
          <small>Sem promessa de primeiro lugar. Estratégia, execução e acompanhamento conforme o escopo contratado.</small>
        </div>
        <div className="seo-instrument">
          <div className="seo-instrument-top"><span>MAPA DE DESCOBERTA</span><span>01 — 04 / INTERATIVO</span></div>
          <div className="seo-radar" data-signal={active} aria-hidden="true">
            <svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="172"/><circle cx="200" cy="200" r="125"/><circle cx="200" cy="200" r="78"/><circle cx="200" cy="200" r="30"/><path d="M200 24V376M24 200H376M77 77L323 323M77 323L323 77"/><path className="seo-radar-data" d="M200 28L372 200L200 372L28 200Z"/><circle className="seo-radar-center" cx="200" cy="200" r="7"/></svg>
            <div className="seo-sweep"/>
            {signals.map((item)=><span key={item.id} className={`seo-point seo-point-${item.id} ${active===item.id?"is-active":""}`}/>)}
            <span className="seo-radar-label">{point.shorthand}</span>
          </div>
          <div className="seo-signal-select" aria-label="Frentes de otimização" role="group">{signals.map((s,i)=><button key={s.id} aria-pressed={s.id===active} type="button" onClick={()=>setActive(s.id)}><span>0{i+1}</span>{s.shorthand}</button>)}</div>
          <div className="seo-instrument-caption" aria-live="polite"><strong>{point.label}</strong><p>{point.detail}</p></div>
          <p className="seo-fine">Diagrama conceitual, não é uma medição do seu domínio.</p>
        </div>
      </div>
    </section>
    <section className="seo-example seo-shell" aria-labelledby="seo-example-title">
      <div className="seo-example-copy"><p className="seo-kicker">DA PERGUNTA À PÁGINA</p><h2 id="seo-example-title">A busca muda.<br/>A resposta também.</h2><p>Quem pesquisa pelo serviço, pela cidade ou por um problema encontra necessidades diferentes. Uma estratégia sólida cria conteúdo útil para cada intenção, em vez de repetir palavras-chave.</p>
        <div className="seo-example-tabs" role="group" aria-label="Intenção de busca">{searchExamples.map((item,i)=><button type="button" key={item.query} aria-pressed={example===i} onClick={()=>setExample(i)}>{item.intent}<span aria-hidden="true">→</span></button>)}</div>
      </div>
      <div className="seo-browser" aria-live="polite">
        <div className="seo-browser-bar"><i/><i/><i/><span>PRÉVIA EDITORIAL · EXEMPLO FICTÍCIO</span></div>
        <div className="seo-query">{preview.query}</div>
        <div className="seo-compare-switch" role="group" aria-label="Comparar descrições de busca"><button type="button" aria-pressed={before} onClick={()=>setBefore(true)}>Sem contexto</button><button type="button" aria-pressed={!before} onClick={()=>setBefore(false)}>Com contexto</button></div>
        <div className="seo-search-result" key={`${example}-${before}`}><span>empresa-exemplo.invalid</span><h3>{before?"Página inicial | Empresa Exemplo":preview.title}</h3><p>{before?"Conheça nossa empresa e entre em contato.":preview.snippet}</p><small>{before?"Título genérico, pouca especificidade.":"Conteúdo alinhado à intenção ilustrada."}</small></div>
        <p className="seo-fine">Simulação de conteúdo de resultado. Não reproduz uma busca atual nem prevê a posição no Google.</p>
      </div>
    </section>
    <section className="seo-method" aria-labelledby="seo-method-title"><div className="seo-shell"><p className="seo-kicker">QUATRO FRENTES. UM PLANO.</p><h2 id="seo-method-title">O trabalho por trás de uma presença que cresce.</h2><div className="seo-method-list">{signals.map((s,i)=><article key={s.id} className="seo-method-row"><span className="seo-method-number">0{i+1}</span><div><h3>{s.label}</h3><p>{s.detail}</p></div><ul>{s.checks.map(check=><li key={check}>{check}</li>)}</ul></article>)}</div></div></section>

    <section className="seo-sim seo-shell" aria-labelledby="seo-sim-title">
      <p className="seo-kicker">PÁGINA DE RESULTADOS VIVA · SIMULAÇÃO ILUSTRATIVA</p>
      <h2 id="seo-sim-title">Veja seu negócio subindo na busca</h2>
      <p className="seo-copy">Digite seu segmento e sua cidade e ligue as frentes de trabalho. A página de resultados ao lado reage na hora. É uma simulação ilustrativa — posições reais dependem de concorrência, histórico e execução.</p>
      <div className="seo-sim-grid">
        <div className="seo-sim-controls">
          <label>Seu segmento<input value={segment} onChange={(e) => setSegment(e.target.value)} maxLength={60} autoComplete="off" /></label>
          <label>Sua cidade<input value={city} onChange={(e) => setCity(e.target.value)} maxLength={60} autoComplete="off" /></label>
          <p className="seo-kicker">LIGUE AS FRENTES DE SEO</p>
          {simFronts.map((front) => (
            <button key={front.id} type="button" className="seo-sim-front" aria-pressed={sim[front.id]} onClick={() => setSim((s) => ({ ...s, [front.id]: !s[front.id] }))}>
              <span className="seo-sim-check" aria-hidden="true">{sim[front.id] ? "✓" : "○"}</span>
              <span><strong>{front.label}</strong><small>{front.detail}</small></span>
            </button>
          ))}
        </div>
        <div className="seo-serp" aria-live="polite">
          <div className="seo-serp-bar"><strong>Busca</strong><span className="seo-serp-tag">Simulação</span></div>
          <div className="seo-serp-query">{query}</div>
          <ol className="seo-serp-list">
            {visibility < 45 && <li><strong>Concorrente com presença estruturada</strong>Aparece para o serviço + cidade, com perfil no mapa.</li>}
            {visibility >= 45 && visibility < 75 && <li><strong>Concorrente conhecido da região</strong>Presença forte, mas com lacunas de conteúdo.</li>}
            <li className="is-you"><strong>Sua empresa {visibility >= 75 ? "— no topo da simulação" : visibility >= 45 ? "— subindo na página" : "— no fim da página"}</strong>{visibility >= 45 ? "Encontrada na hora da procura, com página rápida e perfil consistente." : "Sem frentes ligadas, quase ninguém clica aqui embaixo."}</li>
            {visibility >= 75 && <li><strong>Outros resultados da região</strong>Quem também trabalha as frentes continua disputando o clique.</li>}
          </ol>
          <div className="seo-serp-meter">
            <p><strong>Visibilidade estimada na simulação: {visibility}%</strong></p>
            <progress aria-label="Visibilidade estimada na simulação" value={visibility} max={100}>{visibility}%</progress>
            <p className="seo-fine">{visibility <= 8 ? "Sem nenhuma frente ligada, seu negócio fica no fim da página — onde quase ninguém clica." : "Cada frente ligada reforça a outra: base, mapa, conteúdo e reputação trabalhando juntos."} Simulação ilustrativa, não é medição nem promessa de posição.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="seo-compare" aria-labelledby="seo-compare-title"><div className="seo-shell">
      <p className="seo-kicker">ANTES E DEPOIS · COMPARADOR ILUSTRATIVO</p>
      <h2 id="seo-compare-title">O mesmo negócio, duas realidades na busca</h2>
      <p className="seo-copy">Arraste o controle e compare. Não é resultado de nenhum cliente específico — é o desenho do que muda quando as frentes entram.</p>
      <div className="seo-compare-grid">
        <article className="seo-compare-card" style={{ opacity: 1 - compare / 160 }}>
          <h3>Antes</h3><p><strong>Site existe, mas ninguém acha</strong></p>
          <ul><li>Aparece só quem já conhece o nome</li><li>Página lenta no celular, cliente desiste</li><li>Sem perfil no mapa da cidade</li><li>Concorrente leva o clique todo dia</li></ul>
        </article>
        <article className="seo-compare-card" style={{ opacity: 0.45 + compare / 180 }}>
          <h3>Depois</h3><p><strong>Encontrado na hora da procura</strong></p>
          <ul><li>Aparece para o serviço + cidade</li><li>Página rápida, direto ao ponto</li><li>Perfil no mapa com avaliações</li><li>Clique vira conversa qualificada</li></ul>
        </article>
      </div>
      <label className="seo-compare-slider">Arraste para comparar (ilustração) — antes {100 - compare}% · depois {compare}%
        <input type="range" min={0} max={100} value={compare} onChange={(e) => setCompare(Number(e.target.value))} aria-label="Comparar antes e depois na busca" />
      </label>
    </div></section>
    <section className="seo-pain seo-shell" aria-labelledby="seo-pain-title">
      <p className="seo-kicker">QUAL É A SUA DOR?</p>
      <h2 id="seo-pain-title">Toque no problema. A gente aponta o caminho.</h2>
      <div className="seo-pain-grid">
        <div className="seo-pain-options" role="group" aria-label="Sua principal dificuldade na busca">
          {pains.map((item) => (
            <button key={item.id} type="button" aria-pressed={pain === item.id} onClick={() => setPain(item.id)}>{item.label}</button>
          ))}
        </div>
        <div className="seo-pain-result" aria-live="polite">
          {activePain ? (<>
            <h3>{activePain.title}</h3>
            <p>{activePain.body}</p>
            <a href="#seo-diagnostico">Continuar com essa recomendação ↓</a>
          </>) : (<>
            <h3>Escolha uma dor ao lado</h3>
            <p>A recomendação aparece aqui e já deixa o primeiro passo apontado para você continuar logo abaixo, no diagnóstico gratuito.</p>
            <a href="#seo-diagnostico">Ir direto ao diagnóstico ↓</a>
          </>)}
        </div>
      </div>
    </section>
    <section className="seo-shell seo-network" aria-labelledby="seo-network-title"><div><p className="seo-kicker">UMA ESTRATÉGIA CONECTADA</p><h2 id="seo-network-title">Uma página não trabalha sozinha.</h2><p>A busca orgânica precisa de uma estrutura que apresente, esclareça e converta. Conecte uma frente à outra conforme sua necessidade.</p></div><div className="seo-network-links">{[
      ["/servicos/criacao-de-sites","Criação de sites","Estrutura que os buscadores conseguem entender"],
      ["/servicos/landing-pages","Landing pages","Uma jornada para cada intenção"],
      ["/servicos/marketing-digital","Marketing digital","Conteúdo, mídia e aquisição"],
      ["/servicos/trafego-pago","Tráfego pago","Alcance complementar, sem confundir mídia e SEO"],
      ["/posicionamento-ia","GEO e busca com IA","Conteúdo verificável e estruturado"],
      ["/servicos/google-meu-negocio","Google Meu Negócio","Seu perfil no mapa, pronto para quem procura perto"],
      ["/portfolio","Portfólio","Explore projetos reais da 0WEB"],
      ["/site-profissional","Site profissional","Presença pensada para ser encontrada"],
      ["/site-90-por-ano","Site 90 por ano","Comece enxuto e cresça com a busca a seu favor"],
    ].map(([href,label,detail])=><a key={href} href={href}><span>{label}<small>{detail}</small></span><b aria-hidden="true">↗</b></a>)}</div></section>
  </div>;
}
