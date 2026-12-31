import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, MapPin, Store } from "lucide-react";
import { carryCampaign } from "@/lib/site-profissional/segment-portal";
import type { CampaignSearch } from "@/lib/site-config";
import "./editorial-depth.css";

type Props = { search: CampaignSearch };

const READING = [
  { tab: "Atuação", heading: "Encontre a informação que procura", description: "Organize as áreas efetivamente atendidas em páginas próprias, com explicação objetiva, perguntas frequentes e conteúdo revisado pelo escritório.", example: ["Áreas confirmadas", "Informação institucional", "Perguntas frequentes"], caption: "Site para escritório de advocacia com páginas de áreas de atuação." },
  { tab: "Institucional", heading: "Conheça o escritório", description: "Apresente os profissionais, qualificações, registros e canais institucionais autorizados; a identidade visual estabelece o contexto sem recorrer a promessas de sucesso.", example: ["História do escritório", "Profissionais e registros", "Localização e atendimento"], caption: "Site institucional para advogados com apresentação da equipe." },
  { tab: "Contato", heading: "Saiba como iniciar uma conversa", description: "Deixe os caminhos de contato claros e adequados ao atendimento. O formulário institucional não precisa solicitar detalhes de processos, documentos ou dados sensíveis nesta etapa.", example: ["Canal de atendimento", "Orientação inicial objetiva", "Privacidade e finalidade"], caption: "Criação de site jurídico com comunicação institucional e contato contextual." },
] as const;

export function LegalEditorialDepth({ search }: Props) {
  const [active, setActive] = useState(0);
  const chapter = READING[active];
  return (
    <section className="vertical-legal-depth" aria-labelledby="legal-depth-title">
      <div className="vertical-legal-inner">
        <div className="vertical-legal-intro">
          <p className="vd-kicker">Arquivo editorial / 01—03</p>
          <h2 id="legal-depth-title">A autoridade começa na forma de <em>organizar a informação.</em></h2>
          <p>Um site para advogado não é uma promessa de resultado. É uma presença institucional, pensada para informar com clareza, facilitar a leitura no celular e dar contexto ao próximo passo.</p>
          <div className="vertical-legal-chapters" role="group" aria-label="Explore a arquitetura de um site jurídico">
            {READING.map((item, i) => (
              <button type="button" key={item.tab} aria-pressed={active === i} onClick={() => setActive(i)}>
                <span>0{i + 1}</span>{item.tab}<ArrowRight aria-hidden="true" size={18}/>
              </button>
            ))}
          </div>
        </div>
        <div className="vertical-legal-stack" data-chapter={active} aria-live="polite">
          <div className="vertical-legal-sheet" key={chapter.tab}>
            <div className="vertical-legal-sheet-top"><BookOpen aria-hidden="true" size={20}/><span>Estudo de arquitetura editorial</span><span>0{active + 1}/03</span></div>
            <p className="vd-kicker">{chapter.tab}</p>
            <h3>{chapter.heading}</h3>
            <p>{chapter.description}</p>
            <ol>{chapter.example.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ol>
            <small>{chapter.caption}</small>
          </div>
          <p className="vertical-legal-note">Demonstração de estrutura, não é orientação jurídica. Não coleta dados nem envia solicitações.</p>
        </div>
      </div>
      <div className="vertical-legal-guide">
        <h3>O que um site jurídico pode apresentar?</h3>
        <dl>
          <div><dt>Conteúdo encontrável</dt><dd>Páginas com títulos, linguagem objetiva, navegação interna e informações revisadas pelo escritório. O posicionamento nas buscas não é garantido.</dd></div>
          <div><dt>Identidade independente</dt><dd>Tipografia, cores, fotografia autorizada, espaços de leitura e uma experiência responsiva própria para a marca.</dd></div>
          <div><dt>Contato com contexto</dt><dd>Definição do canal institucional e da política de privacidade antes da publicação, sem formulário de consulta jurídica automática.</dd></div>
        </dl>
        <a href={carryCampaign("/portfolio/almeida-torres", search)}>Explore o projeto publicado Almeida Torres <ArrowUpRight size={18} aria-hidden="true"/></a>
      </div>
    </section>
  );
}

const SHOP_WAYS = [
  { tab: "Encontrar", title: "Da busca ao endereço.", context: "Quem procura uma papelaria, mercado ou loja de presentes precisa saber se o negócio atende sua necessidade e como chegar, sem percorrer vários perfis.", details: ["Endereço confirmado e mapa", "Horários revisados", "Serviços e região atendida"], label: "Localização", icon: MapPin },
  { tab: "Escolher", title: "Da vitrine à intenção de compra.", context: "Uma vitrine organizada por categorias permite consultar o que o comércio oferece. Imagens, preços e disponibilidade precisam vir do próprio negócio.", details: ["Categorias de produtos", "Fotos e descrições aprovadas", "Condições de atendimento"], label: "Vitrine", icon: Store },
  { tab: "Consultar", title: "Da dúvida ao atendimento.", context: "O visitante encontra o canal definido pelo comércio. Um pedido assistido pode organizar a intenção de compra; pagamento, estoque e entrega dependem de integração específica.", details: ["Canal comercial confirmado", "Resumo de interesse", "Próximo passo claro"], label: "Atendimento", icon: ArrowRight },
] as const;
const COMMERCE_PROJECTS = [
  { name: "Cris Presentes", place: "Colônia Rio Grande · São José dos Pinhais", category: "Presentes, brinquedos e papelaria", src: "/images/cris-presentes-colonia-rio-grande/social.jpg", href: "/portfolio/cris-presentes-colonia-rio-grande" },
  { name: "PapeLemi", place: "Atendimento no Brasil", category: "Papelaria personalizada", src: "/images/papelemi-personalizados/social.jpg", href: "/portfolio/papelemi-personalizados" },
] as const;

export function CommerceEditorialDepth({ search }: Props) {
  const [active, setActive] = useState(0);
  const way = SHOP_WAYS[active];
  const Icon = way.icon;
  return (
    <section className="vertical-commerce-depth" aria-labelledby="commerce-depth-title">
      <div className="vertical-commerce-inner">
        <div className="vertical-commerce-overline"><span>Comércio de rua / comércio digital</span><span>0WEB • 03 momentos</span></div>
        <h2 id="commerce-depth-title">O movimento começa <span>antes de abrir a porta.</span></h2>
        <p className="vertical-commerce-lead">A experiência digital de uma pequena empresa precisa orientar a pessoa da descoberta à decisão. Um site para comércio local pode reunir localização, vitrine e atendimento sem transformar cada visita em mais uma mensagem perdida.</p>
        <div className="vertical-commerce-workbench">
          <div className="vertical-commerce-board">
            <div className="vertical-commerce-switch" role="group" aria-label="Escolha o momento do cliente no comércio">
              {SHOP_WAYS.map((item, i) => <button type="button" key={item.tab} aria-pressed={active === i} onClick={() => setActive(i)}><span>0{i + 1}</span>{item.tab}</button>)}
            </div>
            <div className="vertical-commerce-copy" aria-live="polite" key={way.tab}>
              <p className="vd-kicker">{way.label} / 0{active + 1}</p>
              <h3>{way.title}</h3>
              <p>{way.context}</p>
            </div>
          </div>
          <div className="vertical-commerce-device" aria-label="Demonstração da estrutura de uma página de comércio" data-stage={active}>
            <div className="vertical-commerce-phone">
              <div className="vertical-commerce-phone-top"><span>Vitrine • exemplo de estrutura</span><Icon size={19} aria-hidden="true"/></div>
              <strong key={way.label}>{way.label}</strong>
              <div className="vertical-commerce-lines">{way.details.map((detail, i) => <div key={detail}><span>0{i + 1}</span>{detail}</div>)}</div>
              <small>Estrutura ilustrativa; nenhum pedido ou dado é enviado.</small>
            </div>
          </div>
        </div>
        <div className="vertical-commerce-proof">
          <div className="vertical-commerce-proof-head"><p className="vd-kicker">Portfólio / aplicações concretas</p><h3>Duas vitrines, duas identidades.</h3><p>Conheça projetos publicados, sem inferir contratação, estoque ou desempenho comercial.</p></div>
          {COMMERCE_PROJECTS.map((project) => <a href={carryCampaign(project.href, search)} className="vertical-commerce-project" key={project.href}>
            <img src={project.src} width={1200} height={630} loading="lazy" decoding="async" alt={"Capa pública do projeto " + project.name}/>
            <div><span>{project.category}</span><h4>{project.name}</h4><p>{project.place}</p><strong>Conhecer projeto <ArrowUpRight size={17} aria-hidden="true"/></strong></div>
          </a>)}
        </div>
        <div className="vertical-commerce-faq">
          <h3>Antes de colocar o comércio na internet</h3>
          <details><summary>Meu comércio precisa de uma loja virtual completa?</summary><p>Não necessariamente. Um site institucional pode apresentar localização, categorias e atendimento. Uma loja transacional exige catálogo, estoque, pagamentos, confirmação de pedido e regras próprias.</p></details>
          <details><summary>Posso divulgar produtos e promoções do bairro?</summary><p>Sim, quando as informações e imagens são fornecidas ou aprovadas pelo comércio. Definimos como atualizar a vitrine e quais canais de atendimento devem aparecer.</p></details>
          <details><summary>Como criar um site para meu comércio na minha cidade?</summary><p>A criação pode começar pelo diagnóstico do segmento e da localidade. O conteúdo da sua página deve representar seu negócio e a área em que ele atende, não uma sede inexistente da 0WEB.</p></details>
          <details><summary>O site garante mais visitas e vendas?</summary><p>Não. A estrutura facilita a descoberta e a compreensão da oferta; resultados dependem de procura, divulgação e operação do negócio e precisam ser medidos.</p></details>
        </div>
      </div>
    </section>
  );
}

export function SegmentExploreNetwork({ search }: Props) {
  const entries = [
    { href: "/sites", index: "01", title: "Por segmento", description: "Compare as nove experiências e escolha a mais próxima do seu negócio." },
    { href: "/cases", index: "02", title: "Aplicações de presença digital", description: "Entenda como catálogos, cardápios, agendas e atendimento são organizados." },
    { href: "/portfolio-em", index: "03", title: "Projetos por cidade e bairro", description: "Explore localidades registradas para os projetos publicados." },
    { href: "/portfolio", index: "04", title: "Portfólio completo", description: "Conheça identidades visuais independentes e experiências publicadas." },
  ];
  return <section className="vertical-network" aria-labelledby="vertical-network-title"><div>
    <p className="vd-kicker">Malha de descoberta 0WEB</p>
    <h2 id="vertical-network-title">Continue explorando pelo caminho que faz sentido.</h2>
    <nav aria-label="Aplicações, localidades e portfólio">{entries.map((entry) => <a href={carryCampaign(entry.href, search)} key={entry.href}><span>{entry.index}</span><div><h3>{entry.title}</h3><p>{entry.description}</p></div><ArrowUpRight aria-hidden="true" size={19}/></a>)}</nav>
  </div></section>;
}
