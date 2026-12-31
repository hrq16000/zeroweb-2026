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

export function SeoExperience() {
  const [active, setActive] = useState<Signal>("technical");
  const [example, setExample] = useState(0);
  const [before, setBefore] = useState(false);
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
    <section className="seo-shell seo-network" aria-labelledby="seo-network-title"><div><p className="seo-kicker">UMA ESTRATÉGIA CONECTADA</p><h2 id="seo-network-title">Uma página não trabalha sozinha.</h2><p>A busca orgânica precisa de uma estrutura que apresente, esclareça e converta. Conecte uma frente à outra conforme sua necessidade.</p></div><div className="seo-network-links">{[
      ["/servicos/criacao-de-sites","Criação de sites","Estrutura que os buscadores conseguem entender"],
      ["/servicos/landing-pages","Landing pages","Uma jornada para cada intenção"],
      ["/servicos/marketing-digital","Marketing digital","Conteúdo, mídia e aquisição"],
      ["/servicos/trafego-pago","Tráfego pago","Alcance complementar, sem confundir mídia e SEO"],
      ["/posicionamento-ia","GEO e busca com IA","Conteúdo verificável e estruturado"],
      ["/portfolio","Portfólio","Explore projetos reais da 0WEB"],
    ].map(([href,label,detail])=><a key={href} href={href}><span>{label}<small>{detail}</small></span><b aria-hidden="true">↗</b></a>)}</div></section>
  </div>;
}
