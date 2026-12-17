import { useGeoLocation } from "./GeoLocationProvider";
import { searchGeoIntelligenceMunicipalities } from "@/lib/geo-intelligence-location.functions";
import type { GeoIntelligenceMunicipality } from "@/lib/geo-intelligence-location";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  MessageCircle,
  Wheat,
  ArrowUp,
  Copy,
  ChevronDown,
  Check,
  ChevronLeft,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { PortfolioHostCredit } from "@/components/portfolio/PortfolioHostCredit";
import { submitPortfolioQuiz } from "@/lib/dynamic-funnel.functions";
import { getSessionId, getVisitorId } from "@/lib/visitor";
import {
  jkMenu,
  jkCategories,
  jkMoney,
  jkOrder,
  jkSearch,
  jkOrigin,
  normalizeJkCart,
  type JkCart,
} from "@/lib/jk-order";
import { jkFaq, jkRelated, jkShareText } from "@/lib/jk-portfolio-experience";
import { useAdaptiveScrollMotion } from "@/lib/use-adaptive-scroll-motion";
import { motion } from "motion/react";
import "./jk-delicias-gourmet.css";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import type { PortfolioComposition } from "@/lib/portfolio-composition";
export const composition: PortfolioComposition = {
  slug: "jk-delicias-gourmet",
  motionIntensity: "EXPRESSIVE",
  renderCta: ({ children, className, placement }) => (
    <a
      href="#cardapio"
      className={className}
      data-cta-location={placement}
      data-wa-funnel="required"
    >
      {children}
    </a>
  ),
  brief: {
    businessPersonality: "Artesanal, calorosa, direta e apetitosa",
    creativeConcept: "Da fornada à sua mesa",
    visualMetaphor: "Luz de forno, miolo dourado e papel de comanda",
    spatialLanguage: "Vitrine compacta e prateleiras por categoria com comanda lateral",
    heroConcept: "Rosca em close sob um título editorial em dois planos",
    navigationConcept: "Marca, âncoras curtas, busca e cesta",
    contentRhythm: "Fornada → categorias → sabores → comanda → endereço",
    mediaNarrative: "Fotos fornecidas pela JK; letreiramento nas categorias sem foto própria",
    proofNarrative: "Cardápio e identidade fornecidos; sem provas inventadas",
    conversionNarrative: "Cesta, dados mínimos, revisão e handoff exclusivo da JK",
    motionNarrative: "Abertura em contraluz, travelling com perspectiva, díptico do pão em scroll 3D reversível e feedback tátil na comanda; reduced-motion mantém a narrativa estática.",
    signatureMoments: ["Rosca em contraluz com textura de forno", "Díptico do pão em perspectiva 3D e máscara reversível", "Prateleiras com profundidade tátil e comanda persistente"],
    compositionFingerprint: {
      heroGeometry: "oven-light-opening: full-bleed bread photograph with left-aligned two-plane editorial title and deep warm vignette",
      headerTreatment: "cream compact bakery label with cart counter",
      sectionGraph:
        "oven close-up→reversible bread diptych→warm assurance strip→category shelves and receipt→photo-collage→location",
      contentOrder: ["fornada", "busca", "categorias", "sabores", "comanda", "localidade"],
      gridTopology:
        "horizontal category image shelf with compact product rows; sticky receipt on desktop",
      mediaDistribution: "documentary bread close-up, two-photo reveal, category crops, bread detail",
      backgroundRhythm: "warm charcoal→pantry cream→biscuit strip→white shelves→kraft editorial panel",
      proofPlacement: "source-based product menu and physical address",
      ctaDistribution:
        "hero menu anchor, per-product quantities, cart header, receipt, floating cart",
      navigationPattern: "category filtering and accent-insensitive search; cart dialog",
      motionSignature: "scroll-scrubbed 3D bread diptych, camera push-in, flour-grain overlay and tactile quantity feedback",
      closingStructure:
        "secondary supplied bread photo next to local ordering explanation and address",
      roleGraph: [
        "orientation:fornada",
        "selection:category filters",
        "selection:product shelves",
        "decision:receipt",
        "conversion:review dialog",
        "local:address",
      ],
      mediaCadence: ["bread hero", "category photos", "typographic rows", "bread detail"],
      interactionLoci: [
        "search",
        "category filters",
        "quantity controls",
        "cart review",
        "delivery address",
        "explicit handoff",
      ],
      decisionAidPlacement: [
        "price each item",
        "live subtotal",
        "delivery fee pending",
        "review before send",
      ],
      densityRhythm: ["editorial", "compact", "dense but legible", "calm"],
      mobileCompositionStrategy:
        "Vertical oven opening, short non-sticky bread reveal, single-column category shelves, always-reachable cart bar and native review sheet; 3D tilt is reduced on narrow screens",
    },
  },
};

const images = "/images/jk-delicias-gourmet";
const storageKey = "0web:jk-delicias-gourmet:cart:v1";
const photos: Record<string, { file: string; alt: string }> = {
  "Pães caseiros": { file: "pao-caseiro", alt: "Pão caseiro dourado" },
  "Salgados grandes": { file: "salgados-grandes", alt: "Salgados assados dourados" },
  "Mini salgadinhos": { file: "mini-salgados", alt: "Bandeja de mini salgadinhos assados" },
  Chinéque: { file: "chineque", alt: "Chinéques com farofa doce" },
  "Gostinho bom": { file: "gostinho-bom", alt: "Delícias em formato de bolinha" },
};
const address =
  "Avenida Rui Barbosa, 12069, Colônia Rio Grande, São José dos Pinhais – PR, 83025-613";

export type JkHandoffInput = {
  cart: JkCart;
  name: string;
  mode: "retirada" | "entrega";
  address?: { street: string; number: string; district: string; city: string; extra: string };
  payment: string;
  note: string;
  consent: boolean;
  pageUrl?: string;
};
export function JkDeliciasGourmetPage({
  standaloneHandoff,
  assistedHandoff,
  shareText = jkShareText,
  onShare,
  shareControls,
  hostTab,
}: { standaloneHandoff?: (data: JkHandoffInput) => Promise<string>; assistedHandoff?: (data: JkHandoffInput) => Promise<string>; shareText?: string; onShare?: () => void; shareControls?: ReactNode; hostTab?: ReactNode } = {}) {
  const cinematic = useAdaptiveScrollMotion();
  const standalone = !!standaloneHandoff;
  const handoff = standaloneHandoff ?? assistedHandoff;
  const [cart, setCart] = useState<JkCart>({});
  const [loaded, setLoaded] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"retirada" | "entrega" | "">("");
  const [street, setStreet] = useState("");
  const [number, setNumber] = useState("");
  const [district, setDistrict] = useState("");
  const { location: detected } = useGeoLocation();
  const lookup = useServerFn(searchGeoIntelligenceMunicipalities);
  const lookupRef = useRef(lookup);
  const [edit, setEdit] = useState<string | null>(null);
  const [options, setOptions] = useState<GeoIntelligenceMunicipality[]>([]);
  const [lookupFailed, setLookupFailed] = useState(false);
  const suggested = detected ? detected.city + "/" + detected.state : "";
  const query = edit ?? suggested;
  const selected = options.find((item) =>
    (item.city + "/" + item.state).toLowerCase() === query.trim().toLowerCase(),
  );
  const city = query === suggested ? suggested : selected ? selected.city + "/" + selected.state : "";
  useEffect(() => { lookupRef.current = lookup; }, [lookup]);
  useEffect(() => {
    if (mode !== "entrega" || city || query.trim().length < 2) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const matches = await lookupRef.current({ data: { query: query.trim() } });
        if (active) setOptions(matches);
      } catch {
        if (active) setLookupFailed(true);
      }
    }, 280);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [query, city, mode]);
  const [extra, setExtra] = useState("");
  const [payment, setPayment] = useState("Combinar com a loja");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [protocol, setProtocol] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const origin = useRef("");
  const submissionLock = useRef(false);
  const submit = useServerFn(submitPortfolioQuiz);
  const order = jkOrder(cart);

  useEffect(() => {
    try {
      setCart(normalizeJkCart(JSON.parse(localStorage.getItem(storageKey) || "{}")));
    } catch {
      /* storage unavailable */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      /* storage optional */
    }
  }, [cart, loaded]);
  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.scrollTop = 0;
    dialog.current.querySelector<HTMLElement>("#jk-dialog-title")?.focus({ preventScroll: true });
  }, [open, step]);

  useEffect(() => {
    if (!standalone) return;
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [standalone]);

  useEffect(() => {
    if (!open) return;
    const detail = { clientKey: "jk-delicias-gourmet" };
    window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-open", { detail }));
    return () => {
      window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-close", { detail }));
    };
  }, [open]);

  useEffect(() => {
    const node = header.current;
    const shop = node?.closest<HTMLElement>(".jk-shop");
    if (!node || !shop || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => shop.style.setProperty("--jk-header-offset", `${node.offsetHeight}px`));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  async function copyDisclosure() {
    onShare?.();
    try {
      await navigator.clipboard.writeText(shareText);
      setShareStatus("copied");
      return;
    } catch {
      // Some browsers restrict the Clipboard API. Try the legacy user-initiated copy.
      const previous = document.activeElement as HTMLElement | null;
      const field = document.createElement("textarea");
      field.value = shareText;
      field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
      field.setAttribute("readonly", "");
      document.body.appendChild(field);
      field.select();
      try {
        setShareStatus(document.execCommand("copy") ? "copied" : "manual");
      } catch {
        setShareStatus("manual");
      } finally {
        field.remove();
        previous?.focus({ preventScroll: true });
      }
    }
  }

  function quantity(id: string, delta: number) {
    setCart((current) => {
      const next = { ...current };
      const n = Math.max(0, Math.min(999, (next[id] || 0) + delta));
      if (n) next[id] = n;
      else delete next[id];
      return next;
    });
    setConfirmed(false);
    setProtocol("");
  }
  function showCart() {
    if (!order.count) {
      document.getElementById("cardapio")?.scrollIntoView({ behavior: "auto" });
      return;
    }
    opener.current = document.activeElement as HTMLElement;
    const source = new URL(jkOrigin(window.location.href));
    const placement = opener.current?.dataset.ctaLocation;
    if (placement && /^[a-z-]{1,48}$/.test(placement)) source.searchParams.set("cta", placement);
    origin.current = source.toString().slice(0, 500);
    setStep(1);
    setError("");
    setConfirmed(false);
    setOpen(true);
  }
  function closeCart() {
    if (submissionLock.current) return;
    setOpen(false);
    opener.current?.focus();
  }
  function chooseDetails(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (
      !mode ||
      !name.trim() ||
      (mode === "entrega" && ![street, number, district, city].every((s) => s.trim()))
    ) {
      setError(mode === "entrega" && !city ? "Selecione uma cidade com UF na lista de municípios." : "Preencha seu nome, modalidade e os dados necessários para entrega.");
      return;
    }
    setError("");
    setConfirmed(false);
    setStep(3);
  }
  const destination =
    mode === "entrega"
      ? [street.trim() + ", " + number.trim(), district.trim(), city.trim(), extra.trim()]
          .filter(Boolean)
          .join(" · ")
      : address;
  const fulfillment =
    mode === "entrega"
      ? "Solicitar entrega (frete, área e prazo a confirmar)"
      : "Solicitar retirada no local (horário a confirmar)";
  const summary = order.lines.join("\n") + "\nSubtotal dos produtos: " + jkMoney(order.cents);
  const customerNote =
    (mode === "entrega" ? "Endereço de entrega: " + destination : "Retirada: " + destination) +
    (note.trim() ? "\nObservação: " + note.trim() : "");
  async function finish() {
    if (submissionLock.current || !confirmed || !order.count || !mode || step !== 3 || protocol)
      return;
    submissionLock.current = true;
    setBusy(true);
    setError("");
    try {
      if (handoff) {
        const redirect = await handoff({
          cart,
          name: name.trim(),
          mode,
          address: mode === "entrega" ? { street, number, district, city, extra } : undefined,
          payment,
          note: note.trim(),
          consent: confirmed,
          pageUrl: origin.current || jkOrigin(window.location.href),
        });
        window.location.assign(redirect);
        return;
      }
      const result = await submit({
        data: {
          reviewConfirmed: confirmed,
          clientKey: "jk-delicias-gourmet",
          studioName: "JK Delícias Gourmet",
          recipientName: "JK Delícias Gourmet",
          mode: "proposal",
          proposalKind: "service",
          funnelIntent: "pedido",
          contactName: name.trim(),
          pageUrl: origin.current || jkOrigin(window.location.href),
          sessionId: getSessionId(),
          visitorId: getVisitorId(),
          answers: {
            service: summary,
            experience: fulfillment,
            period: payment,
            timing: "Confirmar disponibilidade e previsão com a loja",
            note: customerNote,
          },
          orderContext: {
            order_items: order.lines.join("\n"),
            order_total: jkMoney(order.cents),
            fulfillment,
            customer_note: customerNote,
          },
        },
      });
      if (result.redirectPath && result.redirectPath.startsWith("/r/whatsapp/")) {
        window.location.assign(result.redirectPath);
      } else {
        setProtocol(result.protocol || "registrada");
        setError(
          "A solicitação foi registrada, mas não foi possível abrir o WhatsApp. O pedido ainda não foi confirmado pela JK.",
        );
      }
    } catch {
      setError(
        handoff
          ? "Não foi possível preparar seu pedido. Sua cesta continua aqui. Tente novamente."
          : "Não foi possível registrar sua solicitação. Seu carrinho continua aqui. Tente novamente.",
      );
    } finally {
      setBusy(false);
      submissionLock.current = false;
    }
  }
  const matching = jkMenu.filter(
    (p) =>
      (category === "Todos" || p.category === category) &&
      jkSearch(p.category + " " + p.name).includes(jkSearch(search)),
  );
  const categories = jkCategories.filter((c) => matching.some((p) => p.category === c));
  const renderCta = (label: string, placement: string, secondary = false) => (
    <button
      type="button"
      className={secondary ? "jk-outline" : "jk-primary"}
      onClick={showCart}
      data-cta-location={placement}
      data-wa-funnel="required"
    >
      {label}
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  );
  const controls = (id: string, product: string, inCart = false) => (
    <div className="jk-qty">
      <button
        type="button"
        aria-label={"Remover uma unidade de " + product + (inCart ? " na cesta" : "")}
        onClick={() => quantity(id, -1)}
        disabled={!cart[id]}
      >
        <Minus size={17} />
      </button>
      <span aria-label="Quantidade">{cart[id] || 0}</span>
      <button
        type="button"
        aria-label={"Adicionar " + product + (inCart ? " na cesta" : "")}
        onClick={() => quantity(id, 1)}
        disabled={(cart[id] || 0) >= 999}
      >
        <Plus size={17} />
      </button>
    </div>
  );
  const cartList = () =>
    order.rows.length ? (
      <ul className="jk-order-lines">
        {order.rows.map((p) => (
          <li key={p.id}>
            <div>
              <small>{p.category}</small>
              <strong>{p.name}</strong>
              <span>{jkMoney(p.subtotal)}</span>
            </div>
            {controls(p.id, p.category + " " + p.name, true)}
          </li>
        ))}
      </ul>
    ) : (
      <p className="jk-muted">Sua cesta está vazia. Escolha as delícias que você quer receber.</p>
    );
  return (
    <PortfolioCompositionRoot composition={composition}>
      <div
        className="jk-shop"
        data-cinematic-motion={cinematic ? "active" : "static"}
        data-client-key="jk-delicias-gourmet"
        data-funnel-variant="assisted_order"
      >
        <header ref={header} className="jk-header-shell">
          <div className="jk-header jk-wrap">
            <a href="#inicio" aria-label="JK Delícias Gourmet — início" className="jk-brand">
              <img
                src="/images/jk-delicias-gourmet/logo.webp"
                loading="lazy"
                decoding="async"
                width={64}
                height={64}
                alt="JK Delícias Gourmet"
              />
              <span>
                JK <strong>Delícias Gourmet</strong>
                <small>Colônia Rio Grande · SJP</small>
              </span>
            </a>
            <nav aria-label="Navegação JK">
              <a href="#cardapio">Cardápio</a>
              <a href="#localizacao">Localização</a>
              <a href="#faq">Perguntas frequentes</a>
            </nav>
            <button
              className="jk-cart-header"
              onClick={showCart}
              data-cta-location="header"
              data-wa-funnel="required"
            >
              <ShoppingBag size={21} />
              <span>Cesta ({order.count})</span>
            </button>
          </div>
        </header>
        <main id="inicio">
          <section className="jk-oven" aria-labelledby="jk-oven-title">
            <motion.div
              className="jk-oven-photo"
              whileHover={cinematic ? { scale: 1.015, rotateZ: -0.4 } : undefined}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
            >
              <img src={images + "/pao-rosca.webp"} alt="Rosca dourada com sementes, fotografada pela JK"
                fetchPriority="high" loading="eager" decoding="async" width={750} height={1000} />
            </motion.div>
            {hostTab}
            <div className="jk-wrap jk-oven-copy">
              <p className="jk-oven-label"><Wheat size={19} aria-hidden="true" /> JK Delícias Gourmet</p>
              <h1 id="jk-oven-title">Da fornada<br /><em>à sua mesa.</em></h1>
              <p className="jk-oven-intro">Pães caseiros, salgados e doces da Colônia Rio Grande.
                Escolha os sabores do seu pedido.</p>
              <div className="jk-hero-actions">
                <a
                  className="jk-primary"
                  href="#cardapio"
                  data-cta-location="hero"
                  data-wa-funnel="required"
                >
                  Montar meu pedido <ArrowRight size={20} />
                </a>
                {shareControls ?? (
                  <button className="jk-outline jk-share" type="button" onClick={copyDisclosure}>
                    {shareStatus === "copied" ? (
                      <Check size={18} aria-hidden="true" />
                    ) : (
                      <Copy size={18} aria-hidden="true" />
                    )}
                    Copiar divulgação
                  </button>
                )}
              </div>
              {!shareControls && (
                <span className="jk-share-status" role="status">
                  {shareStatus === "copied"
                    ? "Divulgação copiada! Pronta para colar e compartilhar."
                    : shareStatus === "manual"
                      ? "Selecione e copie o texto abaixo."
                      : ""}
                </span>
              )}
              {!shareControls && shareStatus === "manual" && (
                <textarea
                  className="jk-share-fallback"
                  aria-label="Texto de divulgação"
                  readOnly
                  value={shareText}
                  onFocus={(e) => e.target.select()}
                />
              )}
            </div>
          </section>
          <section className="jk-bread-story" aria-labelledby="jk-bread-title">
            <div className="jk-bread-stage jk-wrap">
              <div className="jk-bread-copy">
                <p className="jk-kicker">Pães da casa</p>
                <h2 id="jk-bread-title">Do tradicional<br /><em>ao recheado.</em></h2>
                <p>Caseiro tradicional, recheado de pizza ou recheado de frango. Qual vai à sua mesa?</p>
                <a href="#cardapio" className="jk-bread-link" onClick={() => { setCategory("Pães caseiros"); setSearch(""); }}>
                  Escolher meu pão <ArrowRight size={17} aria-hidden="true" />
                </a>
                <div className="jk-bread-progress" aria-hidden="true"><i /></div>
              </div>
              <figure className="jk-bread-frame">
                <div className="jk-bread-shot">
                  <img src={images + "/pao-caseiro.webp"} alt="Pão caseiro inteiro sobre a tábua"
                    width={480} height={640} loading="lazy" decoding="async" />
                </div>
                <div className="jk-bread-shot jk-bread-cut">
                  <img src={images + "/pao-recheado.webp"} alt="Detalhe dos pães recheados da JK"
                    width={611} height={640} loading="lazy" decoding="async" />
                </div>
                <figcaption>Fotografias da JK Delícias Gourmet</figcaption>
              </figure>
            </div>
          </section>
          <section className="jk-strip">
            <div className="jk-wrap">
              <span>♥ Preparado com carinho</span>
              <span>Pedidos direto para a JK</span>
              <span>Retirada ou entrega a combinar</span>
            </div>
          </section>
          <section id="cardapio" className="jk-wrap jk-menu">
            <noscript><p>O cardápio e os preços estão disponíveis abaixo. Para montar a cesta e revisar o pedido pelo WhatsApp, ative o JavaScript. <a href="#localizacao">Ver endereço para retirada</a>.</p></noscript>
            <div className="jk-menu-title">
              <div>
                <p className="jk-kicker">ESCOLHA O QUE ESTÁ COM VONTADE</p>
                <h2>Nosso cardápio</h2>
                <p>
                  Todos os sabores e valores por unidade. Adicione à cesta quantas delícias quiser.
                </p>
              </div>
              <label className="jk-search">
                <Search size={20} />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar no cardápio..."
                  aria-label="Buscar no cardápio"
                />
              </label>
            </div>
            <nav className="jk-categories" aria-label="Categorias do cardápio">
              {["Todos", ...jkCategories].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </nav>
            <div className="jk-menu-layout">
              <div className="jk-shelves">
                {!categories.length && (
                  <div className="jk-empty">
                    <p>Nenhum item encontrado.</p>
                    <button
                      className="jk-outline"
                      onClick={() => {
                        setSearch("");
                        setCategory("Todos");
                      }}
                    >
                      Ver cardápio completo
                    </button>
                  </div>
                )}
                {categories.map((c) => (
                  <section key={c} className="jk-shelf">
                    <div className="jk-shelf-picture">
                      {photos[c] ? (
                        <img
                          src={images + "/" + photos[c].file + ".webp"}
                          alt={photos[c].alt}
                          loading="lazy"
                          decoding="async"
                          width={480}
                          height={640}
                        />
                      ) : (
                        <div className="jk-menu-letterpress" aria-hidden="true">JK</div>
                      )}
                      <div className="jk-shelf-label">
                        <h3>{c}</h3>
                        <span>
                          A partir de{" "}
                          {jkMoney(
                            Math.min(...jkMenu.filter((p) => p.category === c).map((p) => p.cents)),
                          )}
                        </span>
                      </div>
                    </div>
                    <div className="jk-products">
                      {matching
                        .filter((p) => p.category === c)
                        .map((p) => (
                          <article className="jk-product" key={p.id} data-selected={!!cart[p.id]}>
                            <div>
                              <h4>{p.name}</h4>
                              <strong>
                                {jkMoney(p.cents)} <small>/ un.</small>
                              </strong>
                            </div>
                            {controls(p.id, p.category + " " + p.name)}
                          </article>
                        ))}
                    </div>
                  </section>
                ))}
              </div>
              <aside className="jk-ticket" aria-label="Sua cesta">
                <p className="jk-kicker">A SUA COMANDA</p>
                <h2>
                  <ShoppingBag size={26} /> Minha cesta
                </h2>
                {cartList()}
                <div className="jk-total">
                  <span>Subtotal</span>
                  <strong>{jkMoney(order.cents)}</strong>
                </div>
                <p className="jk-muted">Entrega, prazo e disponibilidade confirmados pela JK.</p>
                {order.count ? (
                  renderCta("Revisar pedido", "cart-desktop")
                ) : (
                  <p className="jk-muted">Adicione itens para continuar.</p>
                )}
              </aside>
            </div>
          </section>
          <section className="jk-wrap jk-more" aria-label="Fotos da JK">
            <img
              src={images + "/pao-recheado.webp"}
              alt="Pães recheados com queijo, foto fornecida pela JK"
              loading="lazy"
              decoding="async"
              width={640}
              height={640}
            />
            <div>
              <p className="jk-kicker">GOSTINHO DE QUERO MAIS</p>
              <h2>Seu próximo lanche começa aqui.</h2>
              <p>
                Monte sua cesta, escolha como quer receber e envie tudo de uma vez. A JK confirma o
                pedido com você pelo WhatsApp.
              </p>
              <a className="jk-outline" href="#cardapio">
                Escolher delícias <ArrowRight size={18} />
              </a>
            </div>
          </section>
          <section id="localizacao" className="jk-wrap jk-location">
            <MapPin size={28} />
            <div>
              <p className="jk-kicker">ENCONTRE A JK</p>
              <h2>Colônia Rio Grande</h2>
              <p>{address}, Brasil.</p>
              <p>
                Combine a retirada, área de entrega, disponibilidade e horário diretamente no
                pedido.
              </p>
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address)
                }
                target="_blank"
                rel="noreferrer"
              >
                Abrir localização no mapa ↗
              </a>
            </div>
          </section>
          <section id="faq" className="jk-wrap jk-faq" aria-labelledby="jk-faq-heading">
            <p className="jk-kicker">ANTES DE FAZER SEU PEDIDO</p>
            <h2 id="jk-faq-heading">Perguntas frequentes</h2>
            <p className="jk-section-intro">
              Saiba como funciona a cesta, a entrega e a finalização com a JK.
            </p>
            <div className="jk-faq-list">
              {jkFaq.map(({ question, answer }) => (
                <details className="jk-faq-item" key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          {standalone && (
            <section
              id="explore"
              className="jk-wrap jk-explore"
              aria-labelledby="jk-explore-heading"
            >
              <p className="jk-kicker">EXPLORE TAMBÉM</p>
              <h2 id="jk-explore-heading">Negócios e serviços em São José dos Pinhais</h2>
              <p className="jk-section-intro">
                Descubra outros prestadores e pequenos comércios publicados na 0WEB, priorizando
                bairro, cidade e afinidade de serviços quando esses dados estão disponíveis.
              </p>
              <nav aria-label="Projetos relacionados">
                <ul className="jk-related-grid">
                  {jkRelated.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={"https://0web.com.br/portfolio/" + item.slug}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="jk-related-reason">{item.reason}</span>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <small>{item.location}</small>
                        <span className="jk-related-link">
                          Conhecer <ArrowRight size={16} aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                className="jk-explore-all"
                href="https://0web.com.br/portfolio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver mais negócios na 0WEB <ArrowRight size={17} aria-hidden="true" />
              </a>
            </section>
          )}
        </main>
        {standalone && showTop && (
          <button
            className="jk-back-top"
            type="button"
            aria-label="Voltar ao topo"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ArrowUp size={21} aria-hidden="true" />
            <span>Topo</span>
          </button>
        )}
        <div className="jk-floater" aria-live="polite">
          <button
            className="jk-primary"
            onClick={showCart}
            data-funnel-cta="portfolio"
            data-funnel-client="jk-delicias-gourmet"
            data-cta-location="floating-cart"
            data-wa-funnel="required"
          >
            <MessageCircle size={22} aria-hidden="true" />
            <span>
              {order.count ? order.count + " itens · " + jkMoney(order.cents) : "Pedir pelo WhatsApp"}
            </span>
            <strong>
              {order.count ? "Ver cesta" : "Cardápio"} <ArrowRight size={17} />
            </strong>
          </button>
        </div>
        <dialog
          ref={dialog}
          className="jk-dialog"
          aria-labelledby="jk-dialog-title"
          onCancel={(e) => {
            e.preventDefault();
            closeCart();
          }}
          onClose={() => {
            setOpen(false);
            opener.current?.focus();
          }}
        >
          <div className="jk-dialog-head">
            <div>
              <p className="jk-kicker">PEDIDO JK · ETAPA {step} DE 3</p>
              <h2 id="jk-dialog-title" tabIndex={-1}>
                {step === 1
                  ? "Confira sua cesta"
                  : step === 2
                    ? "Como deseja receber?"
                    : "Revise e envie"}
              </h2>
            </div>
            <button
              className="jk-close"
              onClick={closeCart}
              disabled={busy}
              aria-label="Fechar pedido"
            >
              <X size={24} />
            </button>
          </div>
          <div className="jk-steps" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className={n <= step ? "active" : ""} />
            ))}
          </div>
          <div className="jk-dialog-body">
            {step === 1 && (
              <>
                {cartList()}
                <div className="jk-total">
                  <span>Subtotal dos produtos</span>
                  <strong>{jkMoney(order.cents)}</strong>
                </div>
                <p className="jk-muted">Nenhum pagamento será cobrado pelo site.</p>
                <button
                  className="jk-primary jk-full"
                  disabled={!order.count}
                  onClick={() => {
                    setStep(2);
                    setError("");
                  }}
                >
                  Continuar <ArrowRight size={18} />
                </button>
                <button className="jk-text-button" onClick={closeCart}>
                  Continuar escolhendo
                </button>
              </>
            )}
            {step === 2 && (
              <form onSubmit={chooseDetails} className="jk-form">
                <label>
                  Seu nome{" "}
                  <input
                    autoComplete="given-name"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Como podemos chamar você?"
                  />
                </label>
                <fieldset>
                  <legend>Como deseja receber?</legend>
                  <label className="jk-radio">
                    <input
                      type="radio"
                      name="jk-mode"
                      required
                      checked={mode === "retirada"}
                      onChange={() => setMode("retirada")}
                    />{" "}
                    Retirar no local
                  </label>
                  <label className="jk-radio">
                    <input
                      type="radio"
                      name="jk-mode"
                      required
                      checked={mode === "entrega"}
                      onChange={() => setMode("entrega")}
                    />{" "}
                    Consultar entrega
                  </label>
                </fieldset>
                {mode === "retirada" && (
                  <p className="jk-info">Retirada solicitada em {address}.</p>
                )}
                {mode === "entrega" && (
                  <div className="jk-address">
                    <label>
                      Rua / avenida
                      <input
                        required
                        maxLength={140}
                        autoComplete="address-line1"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                      />
                    </label>
                    <label>
                      Número
                      <input
                        required
                        maxLength={30}
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                      />
                    </label>
                    <label>
                      Bairro
                      <input
                        required
                        maxLength={90}
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                      />
                    </label>
                    <label>
                      Cidade / UF
                      <input
                        required
                        maxLength={90}
                        autoComplete="off"
                        list="jk-delivery-cities"
                        placeholder="Digite e selecione a cidade/UF"
                        value={query}
                        onChange={(e) => {
                          setEdit(e.target.value);
                          setLookupFailed(false);
                        }}
                      />
                      <datalist id="jk-delivery-cities">
                        {options.map((item) => (
                          <option key={item.id} value={item.city + "/" + item.state} />
                        ))}
                      </datalist>
                      {lookupFailed && !city && (
                        <small role="alert">Consulta indisponível. Edite a cidade para tentar novamente.</small>
                      )}
                    </label>
                    <label className="wide">
                      Complemento ou referência (opcional)
                      <input
                        maxLength={180}
                        autoComplete="address-line2"
                        value={extra}
                        onChange={(e) => setExtra(e.target.value)}
                      />
                    </label>
                    <p className="jk-info wide">
                      A JK confirma se entrega no seu endereço, valor do frete e previsão antes do
                      pagamento.
                    </p>
                  </div>
                )}
                <label>
                  Preferência de pagamento
                  <select value={payment} onChange={(e) => setPayment(e.target.value)}>
                    {[
                      "Combinar com a loja",
                      "Prefiro Pix (confirmar)",
                      "Prefiro dinheiro (confirmar)",
                      "Prefiro cartão (confirmar)",
                    ].map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Observações (opcional)
                  <textarea
                    maxLength={500}
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Algum detalhe do pedido?"
                  />
                </label>
                {error && (
                  <p role="alert" className="jk-error">
                    {error}
                  </p>
                )}
                <button type="submit" className="jk-primary jk-full">
                  Revisar pedido <ArrowRight size={18} />
                </button>
                <button type="button" className="jk-text-button" onClick={() => setStep(1)}>
                  <ChevronLeft size={16} /> Voltar à cesta
                </button>
              </form>
            )}
            {step === 3 && (
              <div className="jk-form">
                <ul className="jk-order-lines">
                  {order.rows.map((p) => (
                    <li key={p.id}>
                      <div>
                        <small>{p.category}</small>
                        <strong>
                          {p.qty}× {p.name}
                        </strong>
                      </div>
                      <strong>{jkMoney(p.subtotal)}</strong>
                    </li>
                  ))}
                </ul>
                <div className="jk-total">
                  <span>Subtotal dos produtos</span>
                  <strong>{jkMoney(order.cents)}</strong>
                </div>
                <div className="jk-info">
                  <strong>{name}</strong>
                  <p>{fulfillment}</p>
                  <p>{destination}</p>
                  <p>Pagamento: {payment}</p>
                  {note.trim() && <p>Observação: {note}</p>}
                </div>
                <p className="jk-muted">
                  Confira os itens e o endereço. Os preços são do cardápio informado; frete,
                  disponibilidade, prazo e pagamento final serão confirmados pela JK. Esta
                  solicitação não é uma compra confirmada.
                </p>
                <label className="jk-radio jk-consent">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    disabled={busy || !!protocol}
                  />{" "}
                  {handoff
                    ? "Revisei a solicitação e autorizo encaminhar os dados do pedido à JK pelo WhatsApp."
                    : "Revisei a solicitação e autorizo o registro e o envio dos dados do pedido à JK pelo WhatsApp."}
                </label>
                {error && (
                  <p role="alert" className="jk-error">
                    {error} {protocol && "Protocolo: " + protocol}
                  </p>
                )}
                <button
                  className="jk-primary jk-full"
                  disabled={!confirmed || busy || !!protocol}
                  onClick={finish}
                  data-cta-location="checkout-review"
                  data-wa-funnel="required"
                >
                  {busy
                    ? handoff
                      ? "Preparando…"
                      : "Registrando…"
                    : protocol
                      ? "Solicitação registrada"
                      : "Enviar pedido pelo WhatsApp"}{" "}
                  <ArrowRight size={18} />
                </button>
                <button
                  className="jk-text-button"
                  disabled={busy || !!protocol}
                  onClick={() => {
                    setStep(2);
                    setConfirmed(false);
                    setError("");
                  }}
                >
                  <ChevronLeft size={16} /> Editar dados
                </button>
              </div>
            )}
          </div>
        </dialog>
        <PortfolioHostCredit />
      </div>
    </PortfolioCompositionRoot>
  );
}
