import { useMemo, useState } from "react";
import "./loja-virtual-experience.css";

/**
 * Experiência personalizada de /servicos/loja-virtual (teia R3, 31/12/2026).
 * Prateleira viva: montar por frentes, vitrine/carrinho simulado rotulado,
 * ficha de produto, frentes completas, teia de links e FAQ do protótipo.
 * Nenhum pedido/pagamento real acontece aqui — a contratação e o cadastro
 * reais ficam no painel logo abaixo (#loja-contratar), preservados da página.
 */

const FRONTS = [
  { id: "catalogo", label: "Catálogo", detail: "Produtos com foto, ficha e categorias na prateleira." },
  { id: "pagamento", label: "Pagamento Pix / cartão", detail: "Formas de pagamento claras no fechamento." },
  { id: "frete", label: "Frete", detail: "Cálculo de entrega somado ao pedido." },
  { id: "cupom", label: "Cupom", detail: "Campo de cupom com desconto aplicado." },
  { id: "recuperacao", label: "Recuperação", detail: "Lembrete para quem deixou o carrinho para trás." },
] as const;
type FrontId = (typeof FRONTS)[number]["id"];

const PRODUCTS = [
  { id: "p1", name: "Produto exemplo A", category: "Categoria ilustrativa", price: 129.9, note: "Foto, variações e estoque reais entram na sua loja." },
  { id: "p2", name: "Produto exemplo B", category: "Categoria ilustrativa", price: 89.9, note: "Ficha completa: descrição, prazo de envio e garantia." },
  { id: "p3", name: "Produto exemplo C", category: "Categoria ilustrativa", price: 199.9, note: "Organizado para o visitante encontrar rápido o que procura." },
  { id: "p4", name: "Produto exemplo D", category: "Categoria ilustrativa", price: 59.9, note: "Preço e condições apresentados antes do fechamento." },
] as const;

const FULL_FRONTS = [
  { title: "Catálogo que vende", body: "Produtos com foto, descrição, variações e categorias, organizados para o visitante encontrar rápido o que procura." },
  { title: "Pagamento sem atrito", body: "Pix e cartão no fechamento, com o caminho de compra curto e claro do carrinho à confirmação." },
  { title: "Frete calculado", body: "Entrega com valor e prazo apresentados antes da conclusão, sem surpresa no fim do pedido." },
  { title: "Cupom e campanha", body: "Cupons de desconto para campanhas, datas especiais e primeira compra, aplicados direto no carrinho." },
  { title: "Recuperação de carrinho", body: "Lembrete para quem montou o carrinho e saiu, trazendo o visitante de volta para concluir." },
  { title: "ERP e operação", body: "Pedidos, estoque e financeiro conversando com a loja, para a operação não virar planilha paralela." },
] as const;

const NETWORK = [
  ["/servicos/catalogo-digital", "Catálogo Digital", "Vitrine de produtos para apresentar e compartilhar, mesmo antes da loja completa."],
  ["/servicos/landing-pages", "Landing Pages", "Página focada em uma oferta ou campanha, levando direto para a compra."],
  ["/servicos/trafego-pago", "Tráfego Pago", "Anúncios para trazer visitante qualificado até a prateleira."],
  ["/servicos/criacao-de-sites", "Criação de Sites", "O site institucional que apresenta a marca ao lado da loja."],
  ["/servicos/seo", "SEO", "Produtos e categorias encontrados quando o cliente procura."],
  ["/portfolio", "Portfólio", "Trabalhos já no ar para você conhecer o padrão de entrega."],
  ["/site-profissional", "Site Profissional", "Presença profissional completa para o seu negócio."],
  ["/site-90-por-ano", "Site 90 por ano", "Uma forma enxuta de começar a presença online."],
] as const;

const FAQ_EXTRA = [
  { q: "A loja já vem com pagamento e frete configurados?", a: "A configuração faz parte do escopo contratado: meios de pagamento, cálculo de frete e as frentes escolhidas são ajustados para o seu segmento, seus produtos e sua operação — inclusive a ligação com o ERP, quando contratada." },
  { q: "Posso começar vendendo poucos produtos?", a: "Sim. A prateleira pode começar enxuta e crescer: catálogo, categorias e campanhas evoluem conforme a operação, sem precisar reconstruir a loja." },
  { q: "O que acontece quando o cliente abandona o carrinho?", a: "Com a frente de recuperação ativa, quem montou o carrinho e saiu recebe um lembrete para voltar e concluir — como no exemplo simulado desta página." },
  { q: "A loja conversa com meu estoque e financeiro?", a: "Quando a integração está no escopo, pedidos, estoque e financeiro conversam com a loja para a operação não virar planilha paralela. Confirme as integrações no diagnóstico." },
] as const;

const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function LojaVirtualExperience({ title, description }: { title: string; description: string }) {
  const [fronts, setFronts] = useState<Record<FrontId, boolean>>({
    catalogo: true, pagamento: true, frete: true, cupom: true, recuperacao: true,
  });
  const [cart, setCart] = useState<string[]>([]);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [selected, setSelected] = useState<(typeof PRODUCTS)[number] | null>(null);

  const subtotal = useMemo(
    () => cart.reduce((sum, id) => sum + (PRODUCTS.find((p) => p.id === id)?.price ?? 0), 0),
    [cart],
  );
  const freight = fronts.frete && subtotal > 0 ? 19.9 : 0;
  const discount = fronts.cupom && couponApplied ? subtotal * 0.1 : 0;
  const total = Math.max(0, subtotal + freight - discount);

  const toggleFront = (id: FrontId) => setFronts((f) => ({ ...f, [id]: !f[id] }));
  const addToCart = (id: string) => setCart((c) => (c.includes(id) ? c : [...c, id]));

  return (
    <div className="loja-exp">
      <section className="loja-hero" aria-labelledby="loja-exp-title">
        <div className="loja-shell">
          <p className="loja-kicker">0WEB · SERVIÇO · E-COMMERCE</p>
          <h1 id="loja-exp-title">{title}</h1>
          <p className="loja-lede">{description}</p>
          <p className="loja-lede loja-lede-strong">
            E-commerce completo, pagamentos, frete e ERP — uma vitrine que monta na frente do
            visitante: catálogo organizado, Pix e cartão, cálculo de frete, cupom e recuperação de
            carrinho trabalhando juntos para a venda não parar no meio do caminho.
          </p>
          <div className="loja-hero-actions">
            <a className="loja-cta" href="#loja-montar">Montar a prévia da loja <span aria-hidden="true">↓</span></a>
            <a className="loja-secondary" href="#loja-contratar">Pedir a minha loja ↗</a>
          </div>
          <ul className="loja-chips" aria-label="Frentes da loja">
            <li>Catálogo completo</li>
            <li>Pix e cartão</li>
            <li>Frete calculado</li>
            <li>ERP integrado</li>
          </ul>
        </div>
      </section>

      <section className="loja-shell loja-builder" id="loja-montar" aria-labelledby="loja-builder-title">
        <p className="loja-kicker">PRATELEIRA VIVA · SIMULAÇÃO ROTULADA</p>
        <h2 id="loja-builder-title">Monte a loja por frentes — e veja a vitrine reagir</h2>
        <p className="loja-copy">
          Ligue e desligue cada frente. A prateleira ao lado é uma simulação: produtos e valores
          são ilustrativos, só para você sentir como a loja se comporta antes de existir.
        </p>
        <div className="loja-builder-grid">
          <div className="loja-fronts">
            <h3>Frentes da sua loja</h3>
            <p>Toque para ligar ou desligar. A prévia muda na hora.</p>
            {FRONTS.map((front) => (
              <button
                key={front.id}
                type="button"
                aria-pressed={fronts[front.id]}
                onClick={() => toggleFront(front.id)}
                className="loja-front"
              >
                <span className="loja-front-check" aria-hidden="true">{fronts[front.id] ? "✓" : "○"}</span>
                <span><strong>{front.label}</strong><small>{front.detail}</small></span>
              </button>
            ))}
            <p className="loja-fine">
              Na loja de verdade, cada frente é configurada para o seu segmento, seus produtos e
              sua operação — inclusive a ligação com o ERP.
            </p>
          </div>

          <div className="loja-store" aria-live="polite">
            <div className="loja-store-bar">
              <strong>Sua Loja</strong>
              <span className="loja-sim-tag">Simulação</span>
              <span className="loja-cart-count">Carrinho ({cart.length})</span>
            </div>
            {fronts.recuperacao && cart.length > 0 && (
              <p className="loja-recovery">
                Você deixou itens no carrinho — que tal concluir a compra?{" "}
                <small>(exemplo de recuperação)</small>
              </p>
            )}
            <h3 className="loja-shelf-title">Prateleira</h3>
            {fronts.catalogo ? (
              <>
                <p className="loja-fine">Toque em um produto para ver a ficha.</p>
                <div className="loja-shelf">
                  {PRODUCTS.map((product) => (
                    <article key={product.id} className="loja-product">
                      <button type="button" className="loja-product-main" onClick={() => setSelected(product)}>
                        <span className="loja-product-art" aria-hidden="true">{product.name.slice(-1)}</span>
                        <strong>{product.name}</strong>
                        <small>{product.category}</small>
                        <span className="loja-product-price">{money(product.price)} <em>ilustrativo</em></span>
                      </button>
                      <button
                        type="button"
                        className="loja-add"
                        onClick={() => addToCart(product.id)}
                        disabled={cart.includes(product.id)}
                      >
                        {cart.includes(product.id) ? "No carrinho ✓" : "Adicionar ao carrinho"}
                      </button>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <p className="loja-empty">
                Prateleira vazia: sem a frente de catálogo, o visitante não encontra o que comprar.
                Ligue <strong>Catálogo</strong> para a vitrine aparecer.
              </p>
            )}

            {selected && (
              <div className="loja-sheet" role="dialog" aria-label={`Ficha de ${selected.name}`}>
                <div>
                  <p className="loja-kicker">FICHA DE PRODUTO SIMULADA</p>
                  <h4>{selected.name}</h4>
                  <p>{selected.note} Na sua loja, entram foto real, variações, estoque e prazo de envio.</p>
                  <p className="loja-product-price">{money(selected.price)} <em>ilustrativo</em></p>
                </div>
                <div className="loja-sheet-actions">
                  <button type="button" className="loja-add" onClick={() => addToCart(selected.id)}>
                    Adicionar ao carrinho
                  </button>
                  <button type="button" className="loja-close" onClick={() => setSelected(null)}>Fechar</button>
                </div>
              </div>
            )}

            <div className="loja-checkout">
              <h3>Fechamento do pedido <small>(simulado)</small></h3>
              {cart.length === 0 ? (
                <p>Carrinho vazio — adicione um produto da prateleira para ver os totais reagirem.</p>
              ) : (
                <ul className="loja-cart-items">
                  {cart.map((id) => {
                    const product = PRODUCTS.find((p) => p.id === id);
                    return product ? (
                      <li key={id}>
                        <span>{product.name}</span>
                        <span>{money(product.price)}</span>
                        <button type="button" onClick={() => setCart((c) => c.filter((x) => x !== id))}>
                          Remover
                        </button>
                      </li>
                    ) : null;
                  })}
                </ul>
              )}
              {fronts.pagamento ? (
                <ul className="loja-pay" aria-label="Formas de pagamento ilustrativas">
                  <li>Pix</li><li>Cartão</li><li>Boleto</li>
                </ul>
              ) : (
                <p className="loja-empty">Sem a frente de pagamento, o visitante monta o carrinho e não consegue concluir.</p>
              )}
              {fronts.frete && <p className="loja-fine">Entrega padrão — frete ilustrativo somado abaixo.</p>}
              {fronts.cupom && (
                <form
                  className="loja-coupon"
                  onSubmit={(e) => { e.preventDefault(); setCouponApplied(coupon.trim().toUpperCase() === "BEMVINDO10"); }}
                >
                  <label>
                    Cupom (experimente BEMVINDO10)
                    <input value={coupon} onChange={(e) => setCoupon(e.target.value)} autoComplete="off" />
                  </label>
                  <button type="submit">Aplicar</button>
                  {couponApplied && <span role="status">Cupom aplicado na simulação.</span>}
                </form>
              )}
              <dl className="loja-totals">
                <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
                <div><dt>Frete (ilustrativo)</dt><dd>{money(freight)}</dd></div>
                <div><dt>Cupom BEMVINDO10 (−10%)</dt><dd>−{money(discount)}</dd></div>
                <div className="loja-total"><dt>Total simulado</dt><dd>{money(total)}</dd></div>
              </dl>
              <p className="loja-fine">Isto é uma prévia interativa: nenhum pedido é feito e nenhum pagamento acontece aqui.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="loja-full" aria-labelledby="loja-full-title">
        <div className="loja-shell">
          <p className="loja-kicker">O QUE ENTRA NA LOJA COMPLETA</p>
          <h2 id="loja-full-title">Cada frente resolve um ponto onde a venda costuma travar</h2>
          <p className="loja-copy">Da descoberta do produto até o pós-compra, as frentes trabalham juntas — e o escopo contratado define quais entram na sua operação.</p>
          <div className="loja-full-grid">
            {FULL_FRONTS.map((front, i) => (
              <article key={front.title}>
                <span aria-hidden="true">0{i + 1}</span>
                <h3>{front.title}</h3>
                <p>{front.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="loja-shell loja-network" aria-labelledby="loja-network-title">
        <div>
          <p className="loja-kicker">A LOJA NÃO ANDA SOZINHA</p>
          <h2 id="loja-network-title">Outras frentes da 0WEB que conversam com a sua loja virtual</h2>
          <p className="loja-copy">Catálogo, campanha, busca e site institucional puxam a mesma prateleira: quem chega por um caminho encontra a loja pronta no outro.</p>
        </div>
        <div className="loja-network-links">
          {NETWORK.map(([href, label, detail]) => (
            <a key={href} href={href}>
              <span>{label}<small>{detail}</small></span>
              <b aria-hidden="true">→</b>
            </a>
          ))}
        </div>
      </section>

      <section className="loja-shell loja-faq" aria-labelledby="loja-faq-title">
        <p className="loja-kicker">ANTES DE MONTAR A PRATELEIRA</p>
        <h2 id="loja-faq-title">Perguntas de quem vai vender online</h2>
        <div className="loja-faq-list">
          {FAQ_EXTRA.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <p className="loja-fine">Prévia interativa: produtos, valores e carrinho desta página são simulados.</p>
      </section>
    </div>
  );
}
