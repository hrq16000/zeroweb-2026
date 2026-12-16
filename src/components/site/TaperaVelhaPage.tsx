import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, ExternalLink, Flame, House, Instagram, MapPin, MessageCircle, Pizza, Sparkles, Star, Trees, Utensils } from "lucide-react";
import { MotionFirstPaint, MotionReveal } from "@/components/motion";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import "./tapera-velha.css";

const ORDER_URL = "https://pizzariataperavelha.saipos.com/home";
const MAPS_URL = "https://share.google/BUPNnLoUWPcgsYWXX";
const LEGACY_URL = "https://taperavelha.startlocal.site/";
const INSTAGRAM_URL = "https://www.instagram.com/pizzariataperavelhaa/";
const RESTAURANT_INSTAGRAM_URL = "https://www.instagram.com/taperavelha10/";
const OWNER_URL = "https://www.instagram.com/natalybatistta/";
const WHATSAPP_URL = "/r/whatsapp/tapera-velha";
const BRAND_LOGO_URL = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797386493/tapera-velha-logo-official.png";

const COMBOS = [
  { name:"Combo Médio", slices:"6 pedaços", oldPrice:"R$ 79,90", price:"R$ 71,91", description:"Pizza média + broto doce + refrigerante 2L.", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/1dc5cf5f640c4f1c9590e7b28b51a9b6.jpeg" },
  { name:"Combo Grande", slices:"8 pedaços", oldPrice:"R$ 89,90", price:"R$ 80,91", description:"Pizza grande + broto doce + refrigerante 2L.", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/31f527e5009d8ed01d660f8cc38a5a81.jpeg" },
  { name:"Combo Big", slices:"12 pedaços", oldPrice:"R$ 99,90", price:"R$ 89,91", description:"Pizza Big + broto doce + refrigerante 2L.", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/1c0ae909ab4e4e99c1e004e4bc5e44ea.jpeg" },
  { name:"Combo Giga", slices:"16 pedaços", oldPrice:"R$ 119,90", price:"R$ 107,91", description:"Pizza Giga + broto doce + refrigerante 2L.", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/495faecdd534e474ae83448771840c95.jpeg" },
] as const;

const PIZZAS = [
  { name:"Individual", slices:"4 fatias", flavors:"2 sabores", price:"R$ 29,90", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/d0e00471ff3664633af208cba67a178f.jpeg" },
  { name:"Média", slices:"6 fatias", flavors:"até 2 sabores", price:"R$ 39,90", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/5929554902301f8457dddbf82c3cf30e.jpeg" },
  { name:"Grande", slices:"8 fatias", flavors:"até 3 sabores", price:"A partir de R$ 69,90", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/b94ebfcee78dfeb5d25fac73336cd05e.jpeg" },
  { name:"Big", slices:"12 fatias", flavors:"até 3 sabores", price:"A partir de R$ 79,90", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/be437b9d30de6d5aa9c3c49f36ece9fc.jpeg" },
  { name:"Giga", slices:"16 fatias", flavors:"até 4 sabores", price:"A partir de R$ 89,90", image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/060f5b1655efd5c21e4ec7660dc3fd9b.jpeg" },
] as const;

const DRINKS = [
  {name:"Coca-Cola Zero 2L",price:"R$ 15,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/d0e4315be538ac50c4a633752e691e29.png"},
  {name:"Coca-Cola 600ml",price:"R$ 8,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/d0e4315be538ac50c4a633752e691e29.png"},
  {name:"Coca-Cola 2L",price:"R$ 15,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/16c1f2793b227b84fb0362644660c063.png"},
  {name:"Pepsi Zero 2L",price:"R$ 12,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/d9969a60b39e47b8673f03b421b286eb.jpeg"},
  {name:"Brahma 330ml",price:"R$ 7,99"},{name:"Suco natural 500ml",price:"R$ 12,00"},
  {name:"Refrigerante Tubaína Cini 2L",price:"R$ 10,00"},
  {name:"Água mineral com gás",price:"R$ 4,50",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/5f56a45f89d5fd2e394fe3903ab789a0.jpeg"},
  {name:"Água mineral sem gás",price:"R$ 4,50",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/05205f50555f9163757683f006f97bf0.jpeg"},
  {name:"Fanta Laranja 2L",price:"R$ 15,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/f5520fa11cfd284ecb8795d5e7835cc2.png"},
  {name:"Fanta Uva 2L",price:"R$ 15,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/50ce87b3fbd60ed05bc9575caad95b33.png"},
  {name:"Coca-Cola lata 355ml",price:"R$ 7,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/9e44181b5250cea9480a3974abf7b464.png"},
  {name:"Coca-Cola Zero lata 350ml",price:"R$ 7,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/dcc3fb97bb88de3a48dbfddbe74fad74.png"},
  {name:"Fanta Uva lata 350ml",price:"R$ 7,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/0340684bbbb581ffcd53e97422cf00a7.png"},
  {name:"Fanta Laranja lata 350ml",price:"R$ 7,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/896d5fdb22f914e37c1b171ac8581d15.png"},
  {name:"Refrigerante Abacaxi Cini 2L",price:"R$ 10,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/601ccb0f0c1fd1f2d5c77e269bd2d280.png"},
  {name:"Refrigerante Guaraná Cini 2L",price:"R$ 10,00",image:"https://static.saipos.com/saipos-estatico/img-items/84530/store_item/375eaa3bb9223f1af2d53263a6e61c36.png"},
] as const;

const FAQS = [
  ["Onde fica a Tapera Velha Pizzaria?","Na Rua Jorge Amado, 290, bairro Veneza, Fazenda Rio Grande — PR, CEP 83825-295."],
  ["Como faço um pedido?","O pedido online é feito pelo cardápio oficial da Tapera Velha na Saipos."],
  ["Quais tamanhos de pizza estão disponíveis?","O cardápio apresenta pizzas individual, média, grande, Big e Giga."],
  ["O que vem nos combos?","Os quatro combos incluem pizza, broto doce e refrigerante de 2 litros; o material promocional informa 10% de desconto."],
  ["Há acréscimo para sabores especiais?","O material promocional informa adicional de R$ 10,00 para sabores especiais e R$ 20,00 para sabores super especiais. Confirme no cardápio."],
  ["A Tapera Velha trabalha com buffet e marmitex?","A fachada enviada também divulga buffet livre e marmitex. Consulte a equipe para confirmar a disponibilidade atual."],
] as const;

function OrderLink({children,className="", "aria-label":ariaLabel}:{children:ReactNode;className?:string;"aria-label"?:string}) {
  return <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel}>{children}</a>;
}

export function TaperaVelhaPage() {
  return <div className="tv-page"><MotionFirstPaint>
    <header className="tv-header">
      <a href="#inicio" className="tv-brand" aria-label="Tapera Velha Pizzaria — início">
        <PortfolioImage src={BRAND_LOGO_URL} alt="Logotipo oficial Tapera Velha Pizzaria" width={58} height={58}/>
        <span className="tv-brand-wordmark"><strong>Tapera Velha</strong><small>Restaurante & Pizzaria · desde 2021</small></span>
      </a>
      <nav className="tv-nav" aria-label="Navegação principal"><a href="#combos">Combos</a><a href="#pizzas">Pizzas</a><a href="#almoco">Almoço</a><a href="#localizacao">Localização</a></nav>
      <OrderLink className="tv-header-order">Pedir agora <ArrowUpRight size={16}/></OrderLink>
    </header>

    <main id="inicio">
      <section className="tv-masthead" aria-label="Identidade Tapera Velha">
        <div className="tv-masthead-brand"><div className="tv-masthead-crest"><Trees size={58}/><House size={44}/></div><PortfolioImage src={BRAND_LOGO_URL} alt="Marca oficial Tapera Velha" width={108} height={108}/><div className="tv-masthead-copy"><strong>Tapera Velha</strong><span>RESTAURANTE & PIZZARIA · DESDE 2021</span><p>Mais que pizza, momentos que ficam.</p></div></div>
        <span className="tv-masthead-caption">Veneza · Fazenda Rio Grande · Paraná</span>
      </section>

      <section className="tv-hero">
        <div className="tv-hero-copy">
          <p className="tv-eyebrow"><span/>Uma casa de sabor no Veneza<span/></p>
          <h1>Mais que pizza.<em>Momentos que ficam.</em></h1>
          <p className="tv-hero-description">Desde 2021, a Tapera Velha reúne restaurante e pizzaria no bairro Veneza: pizza e combos à noite, comida caseira, marmitex e buffet no almoço. Escolha seu momento e peça pelo canal certo.</p>
          <div className="tv-hero-actions">
            <OrderLink className="tv-button tv-button-primary">Abrir cardápio e pedir <ArrowUpRight size={18}/></OrderLink>
            <a href={WHATSAPP_URL} className="tv-button tv-button-outline" target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/>Falar pelo WhatsApp</a>
          </div>
          <div className="tv-hero-facts"><span><Flame size={15}/>Desde 2021</span><span><MapPin size={15}/>Fazenda Rio Grande · PR</span><span><Star size={15}/>4,8/5 · 98 avaliações públicas</span><span><Utensils size={15}/>Almoço e pizzaria</span></div>
        </div>
        <div className="tv-hero-art">
          <div className="tv-poster-frame"><div className="tv-promo-poster"><div className="tv-promo-logo"><PortfolioImage src={BRAND_LOGO_URL} alt="Tapera Velha" width={76} height={76}/></div><p className="tv-promo-eyebrow">Pizzaria · Desde 2021</p><h3>Escolha seu tamanho,<em> seu sabor, sua noite!</em></h3><span className="tv-promo-discount">10% DE DESCONTO NOS COMBOS</span>{COMBOS.map(combo=><div className="tv-promo-combo" key={combo.name}><div><b>{combo.name}</b><small>{combo.slices} · Pizza + broto doce + refri 2L</small></div><strong>{combo.price}</strong></div>)}<p className="tv-promo-footer">Qualidade, sabor e tradição em cada mordida.</p></div></div>
          <div className="tv-emblem-stamp"><PortfolioImage src={BRAND_LOGO_URL} alt="Marca oficial Tapera Velha Pizzaria" width={180} height={180}/></div>
          <span className="tv-art-note">Pizza de verdade,<br/>feita para compartilhar.</span>
        </div>
      </section>

      <section className="tv-proof-strip" aria-label="Tapera Velha em resumo">
        <div><strong>2021</strong><span>Desde então, sabor e tradição</span></div><div><strong>Pizza + almoço</strong><span>Duas frentes em uma casa</span></div><div><strong>10%</strong><span>De desconto nos combos anunciados</span></div><div><strong>Veneza</strong><span>Fazenda Rio Grande · PR</span></div>
      </section>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-section tv-combos" id="combos">
        <div className="tv-section-heading"><div><p className="tv-kicker">A escolha da noite</p><h2>Combos para dividir.<br/><em>Momentos para guardar.</em></h2></div><p className="tv-section-intro">Quatro tamanhos, uma combinação completa: pizza, broto doce e refrigerante de 2 litros. Preços conforme o pôster promocional fornecido; confirme disponibilidade na Saipos.</p></div>
        <div className="tv-combo-grid">{COMBOS.map((combo,index)=><article className="tv-combo-card" key={combo.name}>
          <div className="tv-combo-image"><PortfolioImage src={combo.image} alt={combo.name+" da Tapera Velha"} width={480} height={360} sizes="(min-width:1100px) 24vw,(min-width:700px) 48vw,92vw"/><span className="tv-discount">10% OFF</span></div>
          <div className="tv-combo-body"><span className="tv-combo-number">0{index+1} / {combo.slices}</span><h3>{combo.name}</h3><p>{combo.description}</p><div className="tv-price-line"><del>{combo.oldPrice}</del><strong>{combo.price}</strong></div><OrderLink className="tv-text-link">Escolher este combo <ArrowUpRight size={15}/></OrderLink></div>
        </article>)}</div>
        <div className="tv-combo-footnote"><span className="tv-sweet-note"><Sparkles size={18}/>Broto doce inclusa</span><span><b>Sabores especiais</b> + R$ 10,00</span><span><b>Super especiais</b> + R$ 20,00</span></div>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-section tv-pizzas" id="pizzas">
        <div className="tv-section-heading tv-section-heading-light"><div><p className="tv-kicker">Do seu jeito</p><h2>Escolha seu tamanho.<br/><em>Seu sabor, sua noite.</em></h2></div><OrderLink className="tv-button tv-button-outline">Ver sabores no cardápio <ArrowUpRight size={16}/></OrderLink></div>
        <div className="tv-pizza-grid">{PIZZAS.map((pizza,index)=><article className="tv-pizza-card" key={pizza.name}>
          <div className="tv-pizza-image"><PortfolioImage src={pizza.image} alt={"Pizza "+pizza.name+" da Tapera Velha"} width={420} height={320} sizes="(min-width:1100px) 18vw,(min-width:700px) 30vw,44vw"/></div>
          <div className="tv-pizza-content"><span className="tv-pizza-index">0{index+1}</span><h3>{pizza.name}</h3><p>{pizza.slices} · {pizza.flavors}</p><strong>Consulte sabores e valor</strong></div>
        </article>)}</div>
        <p className="tv-menu-note">Tamanhos e cortes confirmados pelo material promocional. Sabores, adicionais e valores individuais são atualizados no cardápio oficial da Saipos.</p>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-house" id="a-casa">
        <div className="tv-house-image"><PortfolioImage src={COMBOS[2].image} alt="Pizza do cardápio oficial da Tapera Velha" width={900} height={1200} sizes="(min-width:900px) 48vw,100vw"/><span className="tv-photo-caption">Pizza Tapera Velha · Veneza</span></div>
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
          <div className="tv-drink-thumb">{drink.image?<PortfolioImage src={drink.image} alt={drink.name} width={120} height={120} sizes="64px"/>:<span aria-hidden="true">🥤</span>}</div>
          <div className="tv-drink-copy"><strong>{drink.name}</strong><span>{drink.price}</span></div>
          <OrderLink className="tv-drink-order" aria-label={"Ver "+drink.name+" no cardápio"}><ArrowUpRight size={15}/></OrderLink>
        </div>)}</div>
        <p className="tv-menu-note tv-menu-note-dark">Bebidas e tamanhos disponíveis podem variar; confirme as opções no cardápio Saipos.</p>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-lunch" id="almoco">
        <div className="tv-lunch-heading"><div><p className="tv-kicker">Restaurante Tapera Velha</p><h2>Comida caseira<br/><em>no horário do almoço.</em></h2><p>Marmitex, feijoada e buffet: o sabor de casa no bairro Veneza. Valores e opções conforme o site complementar do restaurante.</p></div><div className="tv-lunch-hours"><span>HORÁRIO DE ALMOÇO INFORMADO</span><strong>Seg–Sex · 10h30–14h</strong><strong>Sábado · 11h–14h30</strong><small>Atendimento no local, retirada e delivery.</small></div></div>
        <div className="tv-lunch-grid">{LUNCH_ITEMS.map(item=><article className="tv-lunch-item" key={item.name}><div><strong>{item.name}</strong><small>{item.detail}</small></div><b>{item.price}</b></article>)}</div>
        <div className="tv-lunch-footer"><p>Buffet por quilo e buffet livre: consulte disponibilidade e valor do dia.</p><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="tv-button tv-button-primary"><MessageCircle size={17}/>Pedir almoço pelo WhatsApp</a><a href={LEGACY_URL} target="_blank" rel="noopener noreferrer" className="tv-text-link">Ver site do restaurante <ExternalLink size={14}/></a></div>
      </section></MotionReveal>

      <section className="tv-flavor-banner"><div className="tv-flavor-icon"><Pizza size={30}/></div><div><p className="tv-kicker">A pizza do seu jeito</p><h2>Escolha seus sabores e monte a combinação.</h2><p>O material promocional informa adicional de R$ 10,00 para sabores especiais e R$ 20,00 para sabores super especiais.</p></div><OrderLink className="tv-button tv-button-primary">Ver opções <ArrowUpRight size={16}/></OrderLink></section>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-location" id="localizacao">
        <div className="tv-location-copy"><p className="tv-kicker">Perto de você</p><h2>Estamos no Veneza.<br/><em>Esperamos sua visita.</em></h2>
          <p className="tv-address">Rua Jorge Amado, 290<br/>Jardim Veneza · Fazenda Rio Grande — PR<br/>CEP 83825-295 · Brasil</p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="tv-button tv-button-primary">Abrir localização <MapPin size={17}/></a>
          <div className="tv-social-links"><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={17}/> @pizzariataperavelhaa · Pizzaria</a><a href={RESTAURANT_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={17}/> @taperavelha10 · Restaurante</a><a href={OWNER_URL} target="_blank" rel="noopener noreferrer">Responsável: @natalybatistta</a></div>
        </div>
        <div className="tv-location-card"><PortfolioImage src={BRAND_LOGO_URL} alt="Marca oficial Tapera Velha Restaurante desde 2021" width={180} height={180}/><span className="tv-location-rule"/><strong>Tapera Velha Pizzaria</strong><small>Mais que pizza, momentos que ficam.</small>
          <a href={LEGACY_URL} target="_blank" rel="noopener noreferrer">Site complementar <ExternalLink size={13}/></a><OrderLink className="tv-text-link">Cardápio e pedidos <ArrowUpRight size={15}/></OrderLink>
        </div>
      </section></MotionReveal>

      <MotionReveal variant="up" intensity="BALANCED"><section className="tv-faq" id="perguntas">
        <div className="tv-faq-heading"><p className="tv-kicker">Antes de pedir</p><h2>Dúvidas rápidas,<br/><em>respostas diretas.</em></h2></div>
        <div className="tv-faq-list">{FAQS.map(([question,answer])=><details key={question}><summary>{question}<ArrowDownRight size={17}/></summary><p>{answer}</p></details>)}</div>
      </section></MotionReveal>

      <section className="tv-last-call"><div className="tv-last-emblem"><PortfolioImage src={BRAND_LOGO_URL} alt="Tapera Velha Restaurante" width={180} height={180}/></div>
        <p className="tv-kicker">Sabor e qualidade que marcam</p><h2>Escolha sua pizza.<br/><em>Ou peça seu almoço.</em></h2>
        <p>Pizza, comida caseira e momentos que ficam desde 2021.</p>
        <div className="tv-last-actions"><OrderLink className="tv-button tv-button-primary">Pedir pelo cardápio <ArrowUpRight size={17}/></OrderLink><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="tv-button tv-button-outline"><MessageCircle size={16}/>WhatsApp</a></div>
      </section>
    </main>
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="tv-floating-order" aria-label="Falar com a Tapera Velha pelo WhatsApp"><MessageCircle size={19}/><span>WhatsApp</span></a>
  </MotionFirstPaint></div>;
}
