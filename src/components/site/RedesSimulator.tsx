// Simulador simples — recomenda plano de Gestão de Redes Sociais
import { useMemo, useState } from "react";
import { Sparkles, Target, Hash, Users } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";

import { SOCIAL_MEDIA_OFFERS, socialOfferPrice } from "@/lib/social-media-offers";

const NICHOS = [
  "Alimentação / Restaurante",
  "Estética / Beleza",
  "Clínica / Saúde",
  "Advocacia / Contabilidade",
  "Imobiliária / Construção",
  "E-commerce / Loja",
  "Educação / Cursos",
  "Serviços locais (autoescola, oficina, etc.)",
  "Outro",
];

type Objetivo = "alcance" | "engajamento" | "vendas" | "autoridade";

const OBJETIVOS: { id: Objetivo; t: string; d: string }[] = [
  { id: "alcance", t: "Alcance", d: "Ser visto por mais pessoas" },
  { id: "engajamento", t: "Engajamento", d: "Mais curtidas, comentários e DMs" },
  { id: "vendas", t: "Vendas", d: "Gerar pedidos e contatos comerciais" },
  { id: "autoridade", t: "Autoridade", d: "Ser referência no segmento" },
];

type Scope = "artes-4" | "artes-8" | "conteudo" | "reestruturacao" | "gestao";

function recomenda(scope: Scope, canais: number) {
  const offer = SOCIAL_MEDIA_OFFERS.find((p) => p.id === scope) ?? SOCIAL_MEDIA_OFFERS[0];
  return {
    offer,
    razao: offer.mode === "fixed"
      ? "Somente criação de artes estáticas; você fornece materiais e publica. O pacote não se multiplica pelo número de canais."
      : `Escopo, entregáveis e preço final definidos em proposta para ${canais} canal(is), quando aplicável.`,
  };
}

export function RedesSimulator() {
  const [nicho, setNicho] = useState(NICHOS[0]);
  const [canais, setCanais] = useState(1);
  const [scope, setScope] = useState<Scope>("artes-4");
  const [objetivo, setObjetivo] = useState<Objetivo>("engajamento");
  const [calculou, setCalculou] = useState(false);

  const resultado = useMemo(() => recomenda(scope, canais), [scope, canais]);

  const handleSubmit = () => {
    setCalculou(true);
    trackEvent("simulador_redes", { nicho, canais, objetivo, plano: resultado.offer.id });
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 lg:p-10 shadow-elegant">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="w-3.5 h-3.5" /> Descubra seu plano em 30 segundos
          </p>
          <h3 className="mt-3 text-2xl sm:text-3xl font-bold">
            Qual plano faz <span className="text-gradient">mais sentido</span> pra você?
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Escolha o tipo de serviço, o nicho, os canais e o objetivo. A recomendação não substitui proposta para gestão ou reestruturação.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="redes-simulator-escopo" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Serviço desejado</label>
              <select id="redes-simulator-escopo" value={scope} onChange={(e) => { setScope(e.target.value as Scope); setCalculou(false); }} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium">
                {SOCIAL_MEDIA_OFFERS.map((p) => <option key={p.id} value={p.id}>{p.name} — {socialOfferPrice(p)}</option>)}
              </select>
            </div>
            {/* Nicho */}
            <div>
              <label htmlFor="redes-simulator-nicho" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Hash className="w-3.5 h-3.5" /> Seu nicho
              </label>
              <select
                id="redes-simulator-nicho"
                value={nicho}
                onChange={(e) => { setNicho(e.target.value); setCalculou(false); }}
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary outline-none"
              >
                {NICHOS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* Canais */}
            <div>
              <label htmlFor="redes-simulator-canais" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> Quantas redes quer ativar</span>
                <span className="text-primary font-bold text-base">{canais}</span>
              </label>
              <input
                id="redes-simulator-canais"
                type="range"
                min={1}
                max={4}
                step={1}
                value={canais}
                onChange={(e) => { setCanais(Number(e.target.value)); setCalculou(false); }}
                className="mt-3 w-full accent-fuchsia-500"
              />
              <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
                <span>1 rede</span><span>2</span><span>3</span><span>4 redes</span>
              </div>
            </div>

            {/* Objetivo */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Target className="w-3.5 h-3.5" /> Principal objetivo
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {OBJETIVOS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => { setObjetivo(o.id); setCalculou(false); }}
                    className={[
                      "rounded-xl border p-3 text-left transition",
                      objetivo === o.id
                        ? "border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/30 ring-2 ring-fuchsia-400"
                        : "border-border hover:border-fuchsia-300",
                    ].join(" ")}
                  >
                    <p className="text-sm font-semibold">{o.t}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{o.d}</p>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-bold py-3.5 hover:scale-[1.02] transition shadow-glow-primary"
            >
              Ver plano recomendado
            </button>
          </div>
        </div>

        {/* Resultado */}
        <div
          className={[
            "rounded-2xl p-6 lg:p-8 transition",
            calculou
              ? "bg-gradient-to-br from-slate-950 to-fuchsia-950 text-white ring-2 ring-fuchsia-400"
              : "bg-muted/30 border border-dashed border-border",
          ].join(" ")}
        >
          {!calculou ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground">
              <Sparkles className="w-10 h-10 mb-3 opacity-50" />
              <p className="text-sm">Responda ao lado para ver seu plano ideal aqui.</p>
            </div>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
                Recomendado para o seu caso
              </p>
              <h4 className="mt-2 text-3xl font-display font-black">{resultado.offer.name}</h4>
              <p className="mt-1 text-xl font-bold text-fuchsia-300">{socialOfferPrice(resultado.offer)}</p>
              <p className="mt-4 text-sm text-white/85 leading-relaxed">{resultado.razao}</p>

              <div className="mt-5 rounded-xl bg-white/5 border border-white/10 p-4 text-xs text-white/70 space-y-1">
                <p><strong className="text-white">Nicho:</strong> {nicho}</p>
                <p><strong className="text-white">Canais:</strong> {canais}</p>
                <p><strong className="text-white">Objetivo:</strong> {OBJETIVOS.find((o) => o.id === objetivo)?.t}</p>
              </div>

              <FunnelCTAButton
                intent={{ purpose: "proposal", source: "redes_simulator", pagePath: typeof window === "undefined" ? "/servicos/gestao-redes-sociais" : window.location.pathname, placement: "section", serviceSlug: "gestao-redes-sociais" }}
                pageType="service"
                serviceSlug="gestao-redes-sociais"
                context={{ "Serviço selecionado": resultado.offer.name, "Investimento": socialOfferPrice(resultado.offer), "Nicho": nicho, "Canais": String(canais), "Objetivo": objetivo }}
                label="Solicitar atendimento"
                location="redes_simulator"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fuchsia-400 text-slate-900 font-bold px-5 py-3 hover:scale-[1.02] transition"
              />
              <p className="mt-3 text-center text-[11px] text-white/60">
                Escopo confirmado antes da contratação
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
