import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";

export function mountFonte(root: HTMLElement, getVisitorLocation: () => { city: string; state: string } | null) {
  const events = new AbortController();
  const { signal } = events;
  const id = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>("#" + name)!;
  const wrap = root.querySelector<HTMLElement>(".reveal")!;
  const pin = wrap.querySelector<HTMLElement>(".sticky")!;
  const frame = id("frame");
  const range = id<HTMLInputElement>("compare");
  const stages = Array.from(root.querySelectorAll<HTMLElement>("[data-fonte-stage]"));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const dialog = id<HTMLDialogElement>("quote");
  const form = id<HTMLFormElement>("form");
  const review = id("review");
  const city = id<HTMLSelectElement>("city");
  const message = id<HTMLTextAreaElement>("message");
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
      frame.style.setProperty("--reveal-progress", String(p));
    }
    frame.style.setProperty("--cut", range.value + "%");
    frame.style.setProperty("--cut-progress", String(Number(range.value) / 100));
    if (manual || reduced.matches) frame.style.setProperty("--reveal-progress", String(1 - Number(range.value) / 100));
    // One existing RAF drives the independent depth layers; no new listeners.
    for (const stage of stages) {
      const rect = stage.getBoundingClientRect();
      const p = reduced.matches ? 0 : Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / (innerHeight / 2 + rect.height / 2)));
      stage.style.setProperty("--travel", (p * -12).toFixed(2) + "px");
      stage.style.setProperty("--angle", (p * 5).toFixed(2) + "deg");
      stage.style.setProperty("--index-drift", (p * 18).toFixed(2) + "px");
      stage.style.setProperty("--matte-drift", (p * -16).toFixed(2) + "px");
    }
    range.setAttribute("aria-valuetext", (100 - Number(range.value)) + " por cento da fachada renovada");
  }

  function later() {
    if (!raf) raf = requestAnimationFrame(paint);
  }

  range.addEventListener("input", () => { manual = true; paint(); }, { signal });
  id("resume").addEventListener("click", () => { manual = false; later(); }, { signal });
  for (const event of ["scroll", "resize"]) addEventListener(event, later, { passive: true, signal });
  reduced.addEventListener("change", later, { signal });
  later();

  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-quote]")) {
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => {
      opener = button;
      if (!dialog.open) { dialog.showModal(); window.dispatchEvent(new Event("0web:portfolio-funnel-open")); }
      id("qh").focus();
    }, { signal });
  }
  id("close").addEventListener("click", () => dialog.close(), { signal });
  dialog.addEventListener("close", () => { window.dispatchEvent(new Event("0web:portfolio-funnel-close")); opener?.focus({ preventScroll: true }); opener=undefined; }, { signal });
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
    const messageFrame = portfolioMessageFrame(window.location.href);
    message.value = [
      "*PEDIDO DE ORÇAMENTO DE PINTURA*", "", "Olá, Lucas! Tudo bem?",
      "Vim pela página de pintura e restauração.", ...messageFrame.opening, ...portfolioVisitorOrigin(getVisitorLocation()), "", "📍 Cidade do imóvel: " + city.value,
      "📐 Área: " + area, "🎨 Escopo: " + scope, "🧱 Estado das paredes: " + walls, "",
      "Podem confirmar as condições, o valor e o prazo para o meu imóvel?",
    ].join("\n") + messageFrame.footer;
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
