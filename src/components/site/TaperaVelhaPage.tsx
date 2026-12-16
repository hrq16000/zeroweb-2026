import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, ExternalLink, Flame, House, Instagram, MapPin, MessageCircle, Pizza, Sparkles, Trees, Utensils } from "lucide-react";
import { MotionFirstPaint, MotionReveal } from "@/components/motion";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { PortfolioCTAQuiz, type PortfolioQuizConfig } from "@/components/site/BeautyBookingQuiz";
import type { PortfolioComposition } from "@/lib/portfolio-composition";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import "./tapera-velha.css";

const ORDER_URL = "https://pizzariataperavelha.saipos.com/home";
const MAPS_URL = "https://share.google/BUPNnLoUWPcgsYWXX";
const LEGACY_URL = "https://taperavelha.startlocal.site/";
const INSTAGRAM_URL = "https://www.instagram.com/pizzariataperavelhaa/";
const RESTAURANT_INSTAGRAM_URL = "https://www.instagram.com/taperavelha10/";
const OWNER_URL = "https://www.instagram.com/natalybatistta/";
const CLOUDINARY_BASE = "https://res.cloudinary.com/dqnwlodjs/image/upload";
const taperaImageUrl = (publicId: string, version: number, width: number) =>
  `${CLOUDINARY_BASE}/c_limit,w_${width}/f_auto/q_auto/v${version}/${publicId}`;
const taperaImageSrcSet = (publicId: string, version: number, widths: number[]) =>
  widths.map((width) => `${taperaImageUrl(publicId, version, width)} ${width}w`).join(", ");
const BRAND_LOGO_PUBLIC_ID = "tapera-velha-logo-official";
const BRAND_LOGO_VERSION = 1797386493;
const BRAND_LOGO_URL = "https://res.cloudinary.com/dqnwlodjs/image/upload/c_limit,w_666/f_auto/q_auto/v1797386493/tapera-velha-logo-official";
const BRAND_LOGO_SRCSET = taperaImageSrcSet(BRAND_LOGO_PUBLIC_ID, BRAND_LOGO_VERSION, [180, 360, 666]);

const quizConfig: PortfolioQuizConfig = {
  proposalKind: "service",
  services: ["Pizza e combos", "Marmitex simples", "Feijoada", "Buffet por quilo", "Buffet livre"],
  experienceOptions: ["Consumo no local", "Retirada", "Entrega (consultar disponibilidade)", "Quero apenas tirar uma dúvida"],
  periodOptions: ["Pizza à noite", "Almoço durante a semana", "Almoço aos sábados", "Ainda não sei"],
  timingOptions: ["Quero pedir agora", "Hoje", "Próximo dia de atendimento", "Só estou consultando"],
  stepTitles: { service: "O que você deseja pedir?", experience: "Como prefere receber?", period: "Qual linha de atendimento?", timing: "Para quando?", note: "Detalhes do pedido" },
  notePlaceholder: "Informe sabores, tamanho, quantidades, bairro e observações. A equipe confirma disponibilidade, valores e entrega ou retirada.",
};

function TaperaFunnelButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <PortfolioCTAQuiz clientKey="tapera-velha" studioName="Tapera Velha Restaurante & Pizzaria" recipientName="equipe Tapera Velha" theme="gold" mode="proposal" quizConfig={quizConfig} funnelIntent="pedido" ariaLabel="Montar pedido com a Tapera Velha" className={className}>
      {children}
    </PortfolioCTAQuiz>
  );
}

const taperaComposition: PortfolioComposition = {
  slug: "tapera-velha",
  motionIntensity: "IMMERSIVE",
  theme: { ["--tv-cream" as any]:"#f4ead8", ["--tv-red" as any]:"#a9281e", ["--tv-green" as any]:"#284438", ["--tv-ink" as any]:"#1b1915", ["--tv-gold" as any]:"#c9a05a", ["--tv-wood" as any]:"#4b3025" },
  renderCta: ({ children, className }) => <TaperaFunnelButton className={className}>{children}</TaperaFunnelButton>,
  brief: {
    businessPersonality: "Pizzaria e restaurante de bairro, acolhedor, direto e familiar, com duas ocasiões de consumo: pizza e almoço caseiro.",
    creativeConcept: "A mesa da Tapera: um cartaz vivo de pizzaria que se desdobra em capítulos próprios para pizza à noite e almoço durante o dia.",
    visualMetaphor: "Cartaz de rua, papel de cardápio, mesa posta e letreiros de trattoria de bairro.",
    spatialLanguage: "Cenografia em profundidade com cartazes sobrepostos, fotografia flutuante, camadas de papel e planos 3D que se deslocam com o scroll; capítulos próprios para pizza e almoço.",
    heroConcept: "Abertura cinematográfica autoral: masthead de marca, cartaz promocional em perspectiva, fotografia real em primeiro plano, textura de impressão e profundidade 3D; sem split genérico.",
    navigationConcept: "Masthead compacto com navegação por capítulos e hierarquia de menu, sem header corporativo genérico.",
    contentRhythm: "Alternância entre papel claro, verde profundo e vermelho de marca; a narrativa progride de pizzas e combos para almoço, localização e dúvidas.",
    mediaNarrative: "Fotografias reais do cardápio Saipos aparecem como prova de produto em grupos de combos e tamanhos; a capa social é editorial e não substitui as fotos.",
    proofNarrative: "Tempo de operação desde 2021, cardápio promocional fornecido e endereço informado; sem métricas ou avaliações não verificadas.",
    conversionNarrative: "Checkout Saipos preservado para pizza; quiz dedicado para almoço e dúvidas; CTA flutuante compartilhado da infraestrutura 0WEB.",
    motionNarrative: "Cinematic Motion 360°: abertura em camadas, fotografia com parallax, scroll-driven 3D em planos de profundidade, entradas coreografadas, microinterações táteis e fallback acessível para reduced-motion.",
    signatureMoments: ["Abertura cinematográfica com cartaz em perspectiva, fotografia real flutuante e textura de impressão.", "Cena editorial 3D com três planos fotográficos que atravessam o scroll em parallax.", "Capítulos de combos, tamanhos e almoço com movimento próprio, profundidade e composição exclusiva."],
    compositionFingerprint: {
      heroGeometry: "poster-led editorial board with a dominant promotional panel and compact brand masthead",
      headerTreatment: "compressed paper-textured trattoria masthead with a crest, chapter anchors and a direct Saipos action",
      sectionGraph: "brand-masthead > split-poster-hero > 3d-cinematic-scene > combo-wall > pizza-size-rail > house-story > drinks-band > lunch-chapter > local-close > faq",
      contentOrder: ["pizza-combos-first", "sizes-second", "story-and-drinks", "lunch-as-second-business-line", "local-close"],
      gridTopology: "three-plane 3D photographic stage, asymmetrical combo panels and a horizontal pizza-size rail; no generic three-column card grid",
      mediaDistribution: "real menu photography in the floating hero layer, three-plane scroll scene and product chapters; original logo; no stock imagery",
      backgroundRhythm: "cream-paper, deep-green, tomato-red and dark-wood chapters alternate by content role",
      proofPlacement: "tenure, promotional menu and locality in the factual proof strip; no customer-rating claim",
      ctaDistribution: "Saipos checkout for pizza; contextual quiz in lunch chapter; persistent shell CTA",
      navigationPattern: "compact anchor masthead with chapter-specific navigation",
      motionSignature: "cinematic scroll-driven 3D parallax across three photographic planes, film grain, floating product media and tactile depth hovers",
      closingStructure: "locality and FAQ close the story before the shared institutional footer",
    },
  },
};

const COMBOS = [
  { name:"Combo Médio", slices:"6 pedaços", oldPrice:"R$ 79,90", price:"R$ 71,91", description:"Pizza média + broto doce + refrigerante 2L.", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-combo-medio", 1797404569, 560), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-combo-medio", 1797404569, [320, 480, 560]) },
  { name:"Combo Grande", slices:"8 pedaços", oldPrice:"R$ 89,90", price:"R$ 80,91", description:"Pizza grande + broto doce + refrigerante 2L.", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-combo-grande", 1797404573, 560), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-combo-grande", 1797404573, [320, 480, 560]) },
  { name:"Combo Big", slices:"12 pedaços", oldPrice:"R$ 99,90", price:"R$ 89,91", description:"Pizza Big + broto doce + refrigerante 2L.", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-combo-big", 1797404578, 560), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-combo-big", 1797404578, [320, 480, 560]) },
  { name:"Combo Giga", slices:"16 pedaços", oldPrice:"R$ 119,90", price:"R$ 107,91", description:"Pizza Giga + broto doce + refrigerante 2L.", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-combo-giga", 1797404582, 560), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-combo-giga", 1797404582, [320, 480, 560]) },
] as const;

const PIZZAS = [
  { name:"Individual", detail:"Para matar a vontade", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-pizza-individual", 1797404587, 525), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-pizza-individual", 1797404587, [320, 480, 525]) },
  { name:"Média", detail:"6 pedaços", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-pizza-media", 1797404592, 525), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-pizza-media", 1797404592, [320, 480, 525]) },
  { name:"Grande", detail:"8 pedaços", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-pizza-grande", 1797404541, 525), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-pizza-grande", 1797404541, [320, 480, 525]) },
  { name:"Big", detail:"12 pedaços", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-pizza-big", 1797404596, 525), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-pizza-big", 1797404596, [320, 480, 525]) },
  { name:"Giga", detail:"16 pedaços", image: taperaImageUrl("0web/portfolios/tapera-velha/tapera-velha-pizza-giga", 1797404601, 394), srcSet: taperaImageSrcSet("0web/portfolios/tapera-velha/tapera-velha-pizza-giga", 1797404601, [320, 394]) },
] as const;

const DRINKS = [
  {name:"Refrigerantes",detail:"Opções de 2 litros e embalagens individuais"},
  {name:"Sucos",detail:"Consulte as opções disponíveis"},
  {name:"Água mineral",detail:"Com ou sem gás, conforme disponibilidade"},
  {name:"Bebidas para acompanhar",detail:"Consulte o cardápio oficial"},
] as const;

const LUNCH_ITEMS = [
  {name:"Marmitex Simples P",price:"R$ 16,00",detail:"Acompanha 2 opções de carne"},
  {name:"Marmitex Simples M",price:"R$ 20,00",detail:"Acompanha 2 opções de carne"},
  {name:"Marmitex Simples G",price:"R$ 23,00",detail:"Acompanha 2 opções de carne"},
  {name:"Feijoada P",price:"R$ 19,00",detail:"Acompanha 1 opção de carne"},
  {name:"Feijoada M",price:"R$ 23,00",detail:"Acompanha 1 opção de carne"},
  {name:"Feijoada G",price:"R$ 26,00",detail:"Acompanha 1 opção de carne"},
  {name:"Buffet por quilo",price:"Preço por peso",detail:"Monte seu prato e pague pelo que consumir"},
  {name:"Buffet livre",price:"Consulte",detail:"Pratos quentes, saladas e sobremesas"},
] as const;

const FAQS = [
  ["Onde fica a Tapera Velha?","Na Rua Jorge Amado, 290, bairro Veneza, Fazenda Rio Grande — PR, CEP 83825-295."],
  ["Como faço um pedido de pizza?","O pedido de pizza é feito pelo cardápio oficial da Tapera Velha na Saipos."],
  ["Como peço marmitex ou feijoada?","Os pedidos de almoço podem ser encaminhados pelo WhatsApp da Tapera Velha."],
  ["Quais tamanhos de pizza estão disponíveis?","O material promocional apresenta combos Médio, Grande, Big e Giga; o cardápio também indica a opção Individual."],
  ["O que vem nos combos?","Os quatro combos incluem pizza, broto doce e refrigerante de 2 litros, com 10% de desconto no material promocional."],
  ["Há buffet no restaurante?","O site complementar informa buffet por quilo e buffet livre, além de marmitex e feijoada."],
  ["Qual é o horário de almoço?","O site complementar informa segunda a sexta, das 10h30 às 14h, e sábado, das 11h às 14h30."],
  ["Há acréscimo para sabores especiais?","O material promocional informa adicional de R$ 10,00 para sabores especiais e R$ 20,00 para sabores super especiais. Confirme no cardápio."],
] as const;

function OrderLink({children,className="", "aria-label":ariaLabel}:{children:ReactNode;className?:string;"aria-label"?:string}) {
  return <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel}>{children}</a>;
}

export function TaperaVelhaPage() {
  return <PortfolioCompositionRoot composition={taperaComposition}><div className="tv-page tv-page-cinematic"><div className="tv-film-grain" aria-hidden="true"/><div className="tv-scroll-progress" aria-hidden="true"/><MotionFirstPaint>
    <header className="tv-header">
      <a href="#inicio" className="tv-brand" aria-label="Tapera Velha Pizzaria — início">
        <PortfolioImage src={BRAND_LOGO_URL} srcSet={BRAND_LOGO_SRCSET} sizes="58px" alt="Logotipo oficial Tapera Velha Pizzaria" width={58} height={58}/>
        <span className="tv-brand-wordmark"><strong>Tapera Velha</strong><small>Restaurante & Pizzaria · desde 2021</small></span>
      </a>
      <nav className="tv-nav" aria-label="Navegação principal"><a href="#combos">Combos</a><a href="#pizzas">Pizzas</a><a href="#almoco">Almoço</a><a href="#localizacao">Localização</a></nav>
      <OrderLink className="tv-header-order">Pedir agora <ArrowUpRight size={16}/></OrderLink>
    </header>

    <main id="inicio">
      <section className="tv-masthead" aria-label="Identidade Tapera Velha">
        <div className="tv-masthead-brand"><div className="tv-masthead-crest"><Trees size={58}/><House size={44}/></div><PortfolioImage src={BRAND_LOGO_URL} srcSet={BRAND_LOGO_SRCSET} sizes="108px" alt="Marca oficial Tapera Velha" width={108} height={108}/><div className="tv-masthead-copy"><strong>Tapera Velha</strong><span>RESTAURANTE & PIZZARIA · DESDE 2021</span><p>Mais que pizza, momentos que ficam.</p></div></div>
        <span className="tv-masthead-caption">Veneza · Fazenda Rio Grande · Paraná</span>
      </section>

      <section className="tv-hero" data-portfolio-hide-floating>
        <div className="tv-hero-copy">
          <p className="tv-eyebrow"><span/>Uma casa de sabor no Veneza<span/></p>
          <h1>Mais que pizza.<em>Momentos que ficam.</em></h1>
          <p className="tv-hero-description">Desde 2021, a Tapera Velha reúne restaurante e pizzaria no bairro Veneza: pizza e combos à noite, comida caseira, marmitex e buffet no almoço. Escolha seu momento e peça pelo canal certo.</p>
          <div className="tv-hero-actions">
            <OrderLink className="tv-button tv-button-primary">Abrir cardápio e pedir <ArrowUpRight size={18}/></OrderLink>
            <TaperaFunnelButton className="tv-button tv-button-outline"><MessageCircle size={17}/>Falar pelo WhatsApp</TaperaFunnelButton>
          </div>
          <div className="tv-hero-facts"><span><Flame size={15}/>Desde 2021</span><span><MapPin size={15}/>Fazenda Rio Grande · PR</span><span><Utensils size={15}/>Almoço e pizzaria</span></div>
          <div className="tv-scroll-cue"><span aria-hidden="true"/>Role para entrar na história</div>
        </div>
        <div className="tv-hero-art">
          <div className="tv-poster-frame" data-portfolio-hide-floating><div className="tv-promo-poster"><div className="tv-promo-logo"><PortfolioImage src={BRAND_LOGO_URL} srcSet={BRAND_LOGO_SRCSET} sizes="76px" alt="Tapera Velha" width={76} height={76}/></div><p className="tv-promo-eyebrow">Pizzaria · Desde 2021</p><h3>Escolha seu tamanho,<em> seu sabor, sua noite!</em></h3><span className="tv-promo-discount">10% DE DESCONTO NOS COMBOS</span>{COMBOS.map(combo=><div className="tv-promo-combo" key={combo.name}><div><b>{combo.name}</b><small>{combo.slices} · Pizza + broto doce + refri 2L</small></div><strong>{combo.price}</strong></div>)}<p className="tv-promo-footer">Qualidade, sabor e tradição em cada mordida.</p></div></div>
          <figure className="tv-hero-food-layer">
            <PortfolioImage src={PIZZAS[2].image} srcSet={PIZZAS[2].srcSet} priority alt="Pizza grande da Tapera Velha fotografada no cardápio oficial" width={420} height={420} sizes="(min-width:1100px) 18vw,42vw"/>
            <figcaption>Feita para compartilhar</figcaption>
          </figure>
          <div className="tv-emblem-stamp"><PortfolioImage src={BRAND_LOGO_URL} srcSet={BRAND_LOGO_SRCSET} sizes="180px" alt="Marca oficial Tapera Velha Pizzaria" width={180} height={180}/></div>
          <span className="tv-art-note">Pizza de verdade,<br/>feita para compartilhar.</span>
        </div>
      </section>

      <section className="tv-proof-strip" aria-label="Tapera Velha em resumo">
        <div><strong>2021</strong><span>Desde então, sabor e tradição</span></div><div><strong>Pizza + almoço</strong><span>Duas frentes em uma casa</span></div><div><strong>10%</strong><span>De desconto nos combos anunciados</span></div><div><strong>Veneza</strong><span>Fazenda Rio Grande · PR</span></div>
      </section>

      <section className="tv-cinematic-scene" aria-label="Experiência visual dos sabores Tapera Velha">
        <div className="tv-scene-copy">
          <p className="tv-kicker">Uma mesa, muitas histórias</p>
          <h2>O sabor ganha <em>profundidade.</em></h2>
          <p>Da primeira fatia ao último pedaço, a Tapera Velha reúne pizza, conversa e comida de casa. Explore os sabores em uma experiência feita para esta marca e para este lugar.</p>
          <div className="tv-scene-signature"><span>01 / 03</span><b>Veneza · Fazenda Rio Grande</b><small>Restaurante & Pizzaria · Desde 2021</small></div>
        </div>
        <div className="tv-scene-stage" aria-label="Fotografias de produtos do cardápio oficial">
          <div className="tv-scene-orbit tv-scene-orbit-a" aria-hidden="true"/>
          <div className="tv-scene-orbit tv-scene-orbit-b" aria-hidden="true"/>
          <figure className="tv-scene-frame tv-scene-frame-back">
            <PortfolioImage src={PIZZAS[2].image} srcSet={PIZZAS[2].srcSet} alt="Pizza grande da Tapera Velha" width={560} height={720} sizes="(min-width:1100px) 22vw,60vw"/>
            <figcaption>O tamanho certo para a sua mesa</figcaption>
          </figure>
          <figure className="tv-scene-frame tv-scene-frame-main">
            <PortfolioImage src={COMBOS[2].image} srcSet={COMBOS[2].srcSet} alt="Combo Big da Tapera Velha com pizza" width={720} height={900} sizes="(min-width:1100px) 30vw,72vw"/>
            <figcaption>Combo Big · 12 pedaços</figcaption>
          </figure>
          <figure className="tv-scene-frame tv-scene-frame-front">
            <PortfolioImage src={COMBOS[0].image} srcSet={COMBOS[0].srcSet} alt="Combo Médio da Tapera Velha" width={520} height={420} sizes="(min-width:1100px) 20vw,58vw"/>
            <figcaption>Mais que pizza, momentos que ficam</figcaption>
          </figure>
          <span className="tv-scene-index" aria-hidden="true">T V / 2021</span>
        </div>
      </section>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-section tv-combos" id="combos">
        <div className="tv-section-heading"><div><p className="tv-kicker">A escolha da noite</p><h2>Combos para dividir.<br/><em>Momentos para guardar.</em></h2></div><p className="tv-section-intro">Quatro tamanhos, uma combinação completa: pizza, broto doce e refrigerante de 2 litros. Preços conforme o pôster promocional fornecido; confirme disponibilidade na Saipos.</p></div>
        <div className="tv-combo-grid">{COMBOS.map((combo,index)=><article className="tv-combo-card" key={combo.name}>
          <div className="tv-combo-image"><PortfolioImage src={combo.image} srcSet={combo.srcSet} alt={combo.name+" da Tapera Velha"} width={480} height={360} sizes="(min-width:1100px) 24vw,(min-width:461px) 50vw,100vw"/><span className="tv-discount">10% OFF</span></div>
          <div className="tv-combo-body"><span className="tv-combo-number">0{index+1} / {combo.slices}</span><h3>{combo.name}</h3><p>{combo.description}</p><div className="tv-price-line"><del>{combo.oldPrice}</del><strong>{combo.price}</strong></div><OrderLink className="tv-text-link">Escolher este combo <ArrowUpRight size={15}/></OrderLink></div>
        </article>)}</div>
        <div className="tv-combo-footnote"><span className="tv-sweet-note"><Sparkles size={18}/>Broto doce inclusa</span><span><b>Sabores especiais</b> + R$ 10,00</span><span><b>Super especiais</b> + R$ 20,00</span></div>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-section tv-pizzas" id="pizzas">
        <div className="tv-section-heading tv-section-heading-light"><div><p className="tv-kicker">Do seu jeito</p><h2>Escolha seu tamanho.<br/><em>Seu sabor, sua noite.</em></h2></div><OrderLink className="tv-button tv-button-outline">Ver sabores no cardápio <ArrowUpRight size={16}/></OrderLink></div>
        <div className="tv-pizza-grid">{PIZZAS.map((pizza,index)=><article className="tv-pizza-card" key={pizza.name}>
          <div className="tv-pizza-image"><PortfolioImage src={pizza.image} srcSet={pizza.srcSet} alt={"Pizza "+pizza.name+" da Tapera Velha"} width={420} height={320} sizes="(min-width:1100px) 20vw,(min-width:520px) 32vw,48vw"/></div>
          <div className="tv-pizza-content"><span className="tv-pizza-index">0{index+1}</span><h3>{pizza.name}</h3><p>{pizza.detail}</p><strong>Consulte sabores e valor</strong></div>
        </article>)}</div>
        <p className="tv-menu-note">Tamanhos e cortes confirmados pelo material promocional. Sabores, adicionais e valores individuais são atualizados no cardápio oficial da Saipos.</p>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-house" id="a-casa">
        <div className="tv-house-image"><PortfolioImage src={COMBOS[2].image} srcSet={COMBOS[2].srcSet} alt="Pizza do cardápio oficial da Tapera Velha" width={900} height={1200} sizes="(min-width:900px) 48vw,100vw"/><span className="tv-photo-caption">Pizza Tapera Velha · Veneza</span></div>
        <div className="tv-house-copy"><p className="tv-kicker">Uma história que continua</p><h2>Tem lugar que vira parte da sua história.</h2>
          <p>A Tapera Velha está no bairro Veneza, em Fazenda Rio Grande. Uma marca construída desde 2021, com identidade própria, sabor e a vontade de reunir pessoas em volta da mesa.</p>
          <p>Além da pizzaria, o restaurante serve comida caseira no almoço: marmitex, feijoada e buffet por quilo ou livre. Veja as opções e horários na seção de almoço.</p>
          <div className="tv-house-signature"><span>Responsável</span><a href={OWNER_URL} target="_blank" rel="noopener noreferrer">@natalybatistta <ExternalLink size={13}/></a></div>
          <OrderLink className="tv-text-link">Conhecer o cardápio <ArrowUpRight size={15}/></OrderLink>
        </div>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-drinks" id="bebidas">
        <div className="tv-drinks-heading"><div><p className="tv-kicker">Para acompanhar</p><h2>Uma mesa completa pede<br/><em>uma boa companhia.</em></h2></div><p>Refrigerantes, água, suco e outras opções listadas no cardápio online.</p></div>
        <div className="tv-drink-list">{DRINKS.map(drink=><div className="tv-drink-item" key={drink.name}>
          <div className="tv-drink-thumb"><span aria-hidden="true">🥤</span></div>
          <div className="tv-drink-copy"><strong>{drink.name}</strong><span>{drink.detail}</span></div>
          <OrderLink className="tv-drink-order" aria-label={"Ver "+drink.name+" no cardápio"}><ArrowUpRight size={15}/></OrderLink>
        </div>)}</div>
        <p className="tv-menu-note tv-menu-note-dark">Bebidas e tamanhos disponíveis podem variar; confirme as opções no cardápio Saipos.</p>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-lunch" id="almoco">
        <div className="tv-lunch-heading"><div><p className="tv-kicker">Restaurante Tapera Velha</p><h2>Comida caseira<br/><em>no horário do almoço.</em></h2><p>Marmitex, feijoada e buffet: o sabor de casa no bairro Veneza. Valores e opções conforme o site complementar do restaurante.</p></div><div className="tv-lunch-hours"><span>HORÁRIO DE ALMOÇO INFORMADO</span><strong>Seg–Sex · 10h30–14h</strong><strong>Sábado · 11h–14h30</strong><small>Atendimento no local, retirada e delivery.</small></div></div>
        <div className="tv-lunch-grid">{LUNCH_ITEMS.map(item=><article className="tv-lunch-item" key={item.name}><div><strong>{item.name}</strong><small>{item.detail}</small></div><b>{item.price}</b></article>)}</div>
        <div className="tv-lunch-footer"><p>Buffet por quilo e buffet livre: consulte disponibilidade e valor do dia.</p><TaperaFunnelButton className="tv-button tv-button-primary"><MessageCircle size={17}/>Pedir almoço pelo WhatsApp</TaperaFunnelButton><a href={LEGACY_URL} target="_blank" rel="noopener noreferrer" className="tv-text-link">Ver site do restaurante <ExternalLink size={14}/></a></div>
      </section></MotionReveal>

      <section className="tv-flavor-banner"><div className="tv-flavor-icon"><Pizza size={30}/></div><div><p className="tv-kicker">A pizza do seu jeito</p><h2>Escolha seus sabores e monte a combinação.</h2><p>O material promocional informa adicional de R$ 10,00 para sabores especiais e R$ 20,00 para sabores super especiais.</p></div><OrderLink className="tv-button tv-button-primary">Ver opções <ArrowUpRight size={16}/></OrderLink></section>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-location" id="localizacao">
        <div className="tv-location-copy"><p className="tv-kicker">Perto de você</p><h2>Estamos no Veneza.<br/><em>Esperamos sua visita.</em></h2>
          <p className="tv-address">Rua Jorge Amado, 290<br/>Jardim Veneza · Fazenda Rio Grande — PR<br/>CEP 83825-295 · Brasil</p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="tv-button tv-button-primary">Abrir localização <MapPin size={17}/></a>
          <div className="tv-social-links"><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={17}/> @pizzariataperavelhaa · Pizzaria</a><a href={RESTAURANT_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={17}/> @taperavelha10 · Restaurante</a><a href={OWNER_URL} target="_blank" rel="noopener noreferrer">Responsável: @natalybatistta</a></div>
        </div>
        <div className="tv-location-card"><PortfolioImage src={BRAND_LOGO_URL} srcSet={BRAND_LOGO_SRCSET} sizes="190px" alt="Marca oficial Tapera Velha Restaurante desde 2021" width={180} height={180}/><span className="tv-location-rule"/><strong>Tapera Velha Pizzaria</strong><small>Mais que pizza, momentos que ficam.</small>
          <a href={LEGACY_URL} target="_blank" rel="noopener noreferrer">Site complementar <ExternalLink size={13}/></a><OrderLink className="tv-text-link">Cardápio e pedidos <ArrowUpRight size={15}/></OrderLink>
        </div>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-faq" id="perguntas">
        <div className="tv-faq-heading"><p className="tv-kicker">Antes de pedir</p><h2>Dúvidas rápidas,<br/><em>respostas diretas.</em></h2></div>
        <div className="tv-faq-list">{FAQS.map(([question,answer])=><details key={question}><summary>{question}<ArrowDownRight size={17}/></summary><p>{answer}</p></details>)}</div>
      </section></MotionReveal>

      <section className="tv-last-call"><div className="tv-last-emblem"><PortfolioImage src={BRAND_LOGO_URL} srcSet={BRAND_LOGO_SRCSET} sizes="190px" alt="Tapera Velha Restaurante" width={180} height={180}/></div>
        <p className="tv-kicker">Sabor e qualidade que marcam</p><h2>Escolha sua pizza.<br/><em>Ou peça seu almoço.</em></h2>
        <p>Pizza, comida caseira e momentos que ficam desde 2021.</p>
        <div className="tv-last-actions"><OrderLink className="tv-button tv-button-primary">Pedir pelo cardápio <ArrowUpRight size={17}/></OrderLink><TaperaFunnelButton className="tv-button tv-button-outline"><MessageCircle size={16}/>WhatsApp</TaperaFunnelButton></div>
      </section>
    </main>
    </MotionFirstPaint></div></PortfolioCompositionRoot>;
}
