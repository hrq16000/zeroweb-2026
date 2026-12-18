const canonical = "https://0web.com.br/portfolio/fonte-construcoes-pintura";
const target = "https://wa.me/5548998458006";

export function mountFonte(root: HTMLElement) {
  const events = new AbortController();
  const { signal } = events;
  const id = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>("#" + name)!;
  const wrap = root.querySelector<HTMLElement>(".reveal")!;
  const pin = wrap.querySelector<HTMLElement>(".sticky")!;
  const frame = id("frame");
  const range = id<HTMLInputElement>("compare");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const dialog = id<HTMLDialogElement>("quote");
  const form = id<HTMLFormElement>("form");
  const review = id("review");
  const city = id<HTMLSelectElement>("city");
  const message = id<HTMLTextAreaElement>("message");
  const link = id<HTMLAnchorElement>("wa");
  let manual = false;
  let raf = 0;
  let opener: HTMLButtonElement | undefined;

  function paint() {
    raf = 0;
    if (!manual && !reduced.matches) {
      const p = Math.max(0, Math.min(1, -wrap.getBoundingClientRect().top / Math.max(1, wrap.offsetHeight - pin.offsetHeight)));
      range.value = String(Math.round(86 - 72 * p));
      frame.style.setProperty("--scale", String(1.015 + 0.045 * p));
      frame.style.setProperty("--drift", String(-p * 7) + "px");
    }
    frame.style.setProperty("--cut", range.value + "%");
    range.setAttribute("aria-valuetext", (100 - Number(range.value)) + " por cento da fachada renovada");
  }

  function later() {
    if (!raf) raf = requestAnimationFrame(paint);
  }

  function linkMessage() {
    link.href = target + "?text=" + encodeURIComponent(message.value);
  }

  range.addEventListener("input", () => { manual = true; paint(); }, { signal });
  id("resume").addEventListener("click", () => { manual = false; later(); }, { signal });
  for (const event of ["scroll", "resize"]) addEventListener(event, later, { passive: true, signal });
  reduced.addEventListener("change", later, { signal });
  later();
  message.addEventListener("input", linkMessage, { signal });

  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-quote]")) {
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => {
      opener = button;
      if (!dialog.open) dialog.showModal();
      id("qh").focus();
    }, { signal });
  }
  id("close").addEventListener("click", () => dialog.close(), { signal });
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }), { signal });
  try {
    const saved = localStorage.getItem("fonte-city");
    if (saved && Array.from(city.options).some((option) => option.value === saved)) city.value = saved;
  } catch { /* Storage is optional. */ }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try { localStorage.setItem("fonte-city", city.value); } catch { /* Optional. */ }
    const area = id<HTMLSelectElement>("area").value;
    const scope = id<HTMLSelectElement>("where").value;
    const walls = id<HTMLSelectElement>("wall").value;
    const eligible = area === "Até 100 m²" && scope === "Parte interna e externa" && city.value !== "Outra cidade";
    id("note").textContent = eligible
      ? "O pedido se encaixa no tamanho e na cobertura anunciados. Valor e prazo dependem da confirmação da Fonte."
      : "Peça avaliação individual: os dados não permitem aplicar a condição anunciada automaticamente.";
    message.value = [
      "*PEDIDO DE ORÇAMENTO DE PINTURA*", "", "Olá, Lucas! Tudo bem?",
      "Vim pela página de pintura e restauração.", "🔗 Página: " + canonical,
      "✨ A página é linda, parabéns!", "", "📍 Cidade do imóvel: " + city.value,
      "📐 Área: " + area, "🎨 Escopo: " + scope, "🧱 Estado das paredes: " + walls, "",
      "Podem confirmar as condições, o valor e o prazo para o meu imóvel?", "",
      "Site criado pela 0WEB. Tenha sua página com domínio próprio, design exclusivo e um funil para receber pedidos, agendamentos ou orçamentos.",
      "Conheça: https://0web.com.br/servicos/criacao-de-sites",
    ].join("\n");
    linkMessage();
    id("status").textContent = "";
    form.hidden = true;
    review.hidden = false;
    id("rt").focus();
  }, { signal });

  id("edit").addEventListener("click", () => {
    review.hidden = true;
    form.hidden = false;
    city.focus();
  }, { signal });
  id("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      id("status").textContent = "Pedido copiado. Nada foi enviado.";
    } catch {
      message.select();
      id("status").textContent = "Texto selecionado; use Copiar no seu dispositivo.";
    }
  }, { signal });
  return () => {
    events.abort();
    if (raf) cancelAnimationFrame(raf);
  };
}
