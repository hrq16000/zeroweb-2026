import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle, CheckCircle2, Download, RefreshCcw, Search } from "lucide-react";
import {
  importPortfolioAdminProjects,
  listPortfolioAdminProjects,
} from "@/lib/portfolio-admin.functions";
import { PortfolioCommercialIntelligence } from "@/components/admin/PortfolioCommercialIntelligence";
import {
  COMMERCIAL_LABELS, PUBLICATION_LABELS, INDEX_LABELS, DESTINATION_LABELS,
  commercialIndicators, intelligenceMatches, type CommercialIntelligence, type IntelligenceSources,
} from "@/lib/portfolio-commercial-intelligence";
import type { MergedProject } from "@/lib/portfolio-admin";
import { PortfolioFunnelPanel } from "@/components/admin/PortfolioFunnelPanel";
import { PortfolioCityConversionPanel } from "@/components/admin/PortfolioCityConversionPanel";
import { PortfolioDestinationPanel } from "@/components/admin/PortfolioDestinationPanel";
import { DestinationProposalsPanel } from "@/components/admin/DestinationProposalsPanel";

import {
  getVisualQuality,
  VISUAL_BADGE_STYLE,
  visualQuality,
} from "@/lib/portfolio-visual-quality";
import {
  EXPERIENCE_BADGE_STYLE,
  EXPERIENCE_LABEL,
  getExperienceLevel,
} from "@/lib/portfolio-experience";

export const Route = createFileRoute("/_authenticated/app/portfolio/")({
  head: () => ({ meta: [{ title: "Projetos e operação comercial · 0WEB Painel" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: PortfolioAdminList,
});

type Row = MergedProject & { intelligence: CommercialIntelligence; driftFromSeed: string[]; projectKind?: "registry" | "managed" };

const STATUS_STYLE: Record<string, string> = {
  COMPLETE: "bg-primary/10 text-primary",
  PARTIAL: "bg-muted text-foreground",
  LEGACY: "bg-destructive/10 text-destructive",
};


function PortfolioAdminList() {
  const load = useServerFn(listPortfolioAdminProjects);
  const runImport = useServerFn(importPortfolioAdminProjects);

  const [rows, setRows] = useState<Row[]>([]);
  const [summary, setSummary] = useState<Record<string, number> | null>(null);
  const [query, setQuery] = useState("");
  const [sources, setSources] = useState<IntelligenceSources | null>(null);
  const [ops, setOps] = useState({ commercial: "all", publication: "all", index: "all", destination: "all", contact: "all" });
  const indicators = useMemo(() => commercialIndicators(rows.map((row) => row.intelligence)), [rows]);
  const [status, setStatus] = useState("all");
  const [visual, setVisual] = useState("all");
  const [cover, setCover] = useState("all");
  const [experience, setExperience] = useState("all");
  const [region, setRegion] = useState("all");
  const [branch, setBranch] = useState("all");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await load();
      setRows(res.projects as Row[]);
      setSources(res.intelligenceSources);
      setSummary(res.summary as unknown as Record<string, number>);
    } catch (e) {
      setRows([]);
      setSummary(null);
      setSources(null);
      setError(e instanceof Error ? e.message : "Falha ao carregar projetos");
    } finally {
      setLoading(false);
    }
  }, [load]);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  const norm = (v: string) =>
    v
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const regionOptions = useMemo(
    () =>
      Array.from(
        new Set(
          rows
            .map((r) => [r.city, r.state].filter(Boolean).join(" — ").trim())
            .filter((v) => v.length > 0),
        ),
      ).sort((a, b) => a.localeCompare(b, "pt-BR")),
    [rows],
  );

  const branchOptions = useMemo(
    () =>
      Array.from(new Set(rows.map((r) => (r.segment ?? "").trim()).filter(Boolean))).sort((a, b) =>
        a.localeCompare(b, "pt-BR"),
      ),
    [rows],
  );

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (!intelligenceMatches(r.intelligence, ops)) return false;
        if (status !== "all" && r.conformance.status !== status) return false;
        if (visual !== "all") {
          const vq = getVisualQuality(r.slug);
          if (visual === "P0P1") {
            if (!vq || vq.severities.P0 + vq.severities.P1 === 0) return false;
          } else if ((vq?.visual ?? "NEEDS_UPGRADE") !== visual) return false;
        }
        if (cover !== "all") {
          const vq = getVisualQuality(r.slug);
          if ((vq?.coverReview ?? "UNREVIEWED") !== cover) return false;
        }
        if (experience !== "all" && getExperienceLevel(r.slug) !== experience) return false;
        if (region !== "all" && [r.city, r.state].filter(Boolean).join(" — ").trim() !== region)
          return false;
        if (branch !== "all" && (r.segment ?? "").trim() !== branch) return false;
        if (!query.trim()) return true;
        const q = norm(query);
        return [r.slug, r.displayName, r.segment, r.city, r.state]
          .filter(Boolean)
          .some((field) => norm(String(field)).includes(q));
      }),
    [rows, query, status, visual, cover, experience, region, branch, ops],
  );

  const onImport = async () => {
    setMessage(null);
    setError(null);
    try {
      const res = await runImport();
      setMessage(
        `Importação concluída: ${res.created.length} novo(s), ${res.skipped.length} já existente(s), ${res.drift.length} com divergência em relação aos registries.`,
      );
      await fetchData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha ao importar");
    }
  };

  return (
    <div className="max-w-6xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Projetos do portfólio</h1>
          <p className="mt-1 max-w-[70ch] text-sm text-muted-foreground">
            Administração dos {loading ? "…" : rows.length} projetos de <code>/portfolio/:slug</code>. Estrutura
            (slug, componente, rota) vem dos registries versionados; conteúdo, SEO, assets e publicação
            são editáveis aqui. Dados comerciais e contatos ficam restritos à administração.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/app/portfolio-capas"
            className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold"
          >
            Capas pendentes
          </Link>
          <Link
            to="/app/portfolio-motion"
            className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-semibold"
          >
            Movimento
          </Link>
          <Link
            to="/app/portfolio/novo"
            search={{ slug: undefined }}
            className="min-h-11 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Novo projeto
          </Link>
        </div>

      </div>


      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            aria-label="Buscar projeto"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, slug, cidade…"
            className="min-h-11 w-full max-w-72 rounded-md border border-input bg-background pl-9 pr-3 text-sm"
          />
        </div>
        <select
          aria-label="Filtrar por região"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="min-h-11 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Todas as regiões</option>
          {regionOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <select
          aria-label="Filtrar por ramo"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="min-h-11 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Todos os ramos</option>
          {branchOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <select
          aria-label="Filtrar por conformidade"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="min-h-11 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Todas as conformidades</option>
          <option value="COMPLETE">COMPLETE</option>
          <option value="PARTIAL">PARTIAL</option>
          <option value="LEGACY">LEGACY</option>
        </select>
        <select
          aria-label="Filtrar por qualidade visual"
          value={visual}
          onChange={(e) => setVisual(e.target.value)}
          className="min-h-11 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Todas as qualidades</option>
          <option value="PREMIUM">PREMIUM</option>
          <option value="STANDARD">STANDARD</option>
          <option value="NEEDS_UPGRADE">NEEDS_UPGRADE</option>
          <option value="P0P1">Com issue P0/P1</option>
        </select>
        <select
          aria-label="Filtrar por revisão de capa"
          value={cover}
          onChange={(e) => setCover(e.target.value)}
          className="min-h-11 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Todas as capas</option>
          <option value="APPROVED">Capa aprovada</option>
          <option value="NEEDS_REVIEW">Capa em revisão</option>
          <option value="UNREVIEWED">Capa não revisada</option>
          <option value="REJECTED">Capa rejeitada</option>
        </select>
        <select
          aria-label="Filtrar por experiência"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="min-h-11 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Todas as experiências</option>
          <option value="PREMIUM">IMMERSIVE</option>
          <option value="SIGNATURE">SIGNATURE</option>
          <option value="BASELINE">BASIC</option>
          <option value="STATIC">STATIC</option>
        </select>
        <button
          type="button"
          onClick={() => void fetchData()}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium"
        >
          <RefreshCcw className="h-4 w-4" aria-hidden="true" /> Atualizar
        </button>
        <button
          type="button"
          onClick={() => void onImport()}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Importar registries
        </button>
        <Link
          to="/app/portfolio/originalidade"
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium"
        >
          Originalidade
        </Link>
      </div>

      <section className="mt-6 space-y-3 rounded-xl border border-border bg-card p-4" aria-labelledby="commercial-360">
        <h2 id="commercial-360" className="font-display text-xl font-semibold">Operação comercial 360°</h2>
        <p className="text-sm text-muted-foreground">Dados reais da lista inteira. Publicação técnica não equivale a contratação. Nenhuma situação comercial é inferida dos leads.</p>
        {!loading && sources && <>
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {[
              ["Publicação registrada", indicators.publicationRegistered],
              ["Contato não confirmado", sources.revisions ? indicators.contactUnconfirmed : "Indisponível"],
              ["Sem redirecionamento", indicators.noRedirect],
              ["Apresentações pendentes", sources.commercial ? indicators.pendingPresentation : "Indisponível"],
              ["Comercial sem registro", sources.commercial ? indicators.unknownCommercial : "Indisponível"],
              ["Sites comerciais ativos", sources.commercial ? indicators.activeCommercial : "Indisponível"],
            ].map(([label, value]) => <div key={label} className="min-w-0 rounded-md border border-border p-3">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 break-words text-lg font-semibold tabular-nums">{value}</dd>
            </div>)}
          </dl>
          {(!sources.commercial || !sources.indexing || !sources.revisions) && <p role="alert" className="rounded-md border border-border p-3 text-sm">Fonte indisponível: {[
            !sources.commercial && "histórico comercial",
            !sources.indexing && "monitor de indexação",
            !sources.revisions && "revisões de contato",
          ].filter(Boolean).join(", ")}. Dados ausentes não são confirmação; atualize para tentar novamente.</p>}
        </>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["commercial", "Situação comercial", { unknown: "Sem registro", ...COMMERCIAL_LABELS }],
            ["publication", "Publicação", PUBLICATION_LABELS],
            ["index", "Indexação", INDEX_LABELS],
            ["destination", "Destino do funil", DESTINATION_LABELS],
            ["contact", "Contato", { confirmed: "Confirmado", unconfirmed: "Sem confirmação" }],
          ] as const).map(([key, label, options]) => <label key={key} className="min-w-0 text-sm font-medium">{label}
            <select className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm" value={ops[key]} onChange={(event) => setOps((prev) => ({ ...prev, [key]: event.target.value }))}>
              <option value="all">Todos</option>
              {Object.entries(options).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
            </select>
          </label>)}
        </div>
        <p role="status" className="text-sm text-muted-foreground">{loading ? "Carregando…" : `${filtered.length} de ${rows.length} projetos nos filtros`}</p>
      </section>
      {summary && (
        <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-6">
          {[
            ["Projetos", summary.total],
            ["COMPLETE", summary.complete],
            ["PARTIAL", summary.partial],
            ["LEGACY", summary.legacy],
            ["Importados", summary.imported],
            ["Ocultos", summary.hidden ?? 0],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-lg border border-border bg-card p-4">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <section aria-labelledby="vq-title" className="mt-6 rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="vq-title" className="font-display text-lg font-semibold">
            Qualidade visual
          </h2>
          <p className="text-xs text-muted-foreground">
            Camada separada da conformidade técnica · score médio {visualQuality.summary.averageScore} ·
            auditoria de {new Date(visualQuality.generatedAt).toLocaleDateString("pt-BR")}
          </p>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["PREMIUM", visualQuality.summary.visual.PREMIUM],
            ["STANDARD", visualQuality.summary.visual.STANDARD],
            ["NEEDS_UPGRADE", visualQuality.summary.visual.NEEDS_UPGRADE],
            ["Issues P0+P1", visualQuality.summary.issues.P0 + visualQuality.summary.issues.P1],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-lg border border-border p-3">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">
          COMPLETE + NEEDS_UPGRADE é um estado válido: tecnicamente correto, visualmente abaixo do
          padrão. Só issues P0 bloqueiam o gate.
        </p>
      </section>

      <PortfolioFunnelPanel title="Desempenho por projeto" />
      <DestinationProposalsPanel />
      <PortfolioDestinationPanel />
      <PortfolioCityConversionPanel />


      {message && (
        <p className="mt-4 rounded-md border border-border bg-muted/40 p-3 text-sm">{message}</p>
      )}
      {error && (
        <p role="alert" className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">
          {error}
        </p>
      )}
      {loading && <p className="mt-6 text-sm text-muted-foreground">Carregando projetos…</p>}

      <div className="mt-6 space-y-2">
        {!loading && filtered.map((p) => (
          <article key={p.slug} className="min-w-0 rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="break-words font-medium">{p.displayName}</h2>
                <Link
                  to={p.projectKind === "managed" ? "/app/portfolio/novo" : "/app/portfolio/$slug"}
                  params={p.projectKind === "managed" ? undefined : { slug: p.slug }}
                  search={p.projectKind === "managed" ? { slug: p.slug } : undefined}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline"
                >Gerenciar projeto</Link>
                <p className="mt-1 text-xs text-muted-foreground">
                  /portfolio/{p.slug} · {p.segment || "sem segmento"} · {[p.city, p.state].filter(Boolean).join(" — ") || "sem localização"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {p.driftFromSeed.length > 0 && (
                  <span className="inline-flex items-center gap-1 rounded bg-muted px-2 py-1 text-[11px]">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    {p.driftFromSeed.length} campo(s) editado(s)
                  </span>
                )}
                {!p.referenceVisible && <span className="rounded bg-muted px-2 py-1 text-[11px] font-semibold text-muted-foreground">Oculto da vitrine</span>}
                <span className={`rounded px-2 py-1 text-[11px] font-semibold ${STATUS_STYLE[p.conformance.status]}`}>
                  {p.conformance.status}
                </span>
                {(() => {
                  const level = getExperienceLevel(p.slug);
                  if (!level) return null;
                  return (
                    <span
                      className={`rounded px-2 py-1 text-[11px] font-semibold ${EXPERIENCE_BADGE_STYLE[level]}`}
                      title="Nível de experiência (check:experience-standard)"
                    >
                      {EXPERIENCE_LABEL[level]}
                    </span>
                  );
                })()}
                {(() => {
                  const vq = getVisualQuality(p.slug);
                  if (!vq) return null;
                  return (
                    <span
                      className={`rounded px-2 py-1 text-[11px] font-semibold ${VISUAL_BADGE_STYLE[vq.visual]}`}
                      title={`Score visual ${vq.score}/100`}
                    >
                      {vq.visual} {vq.score}
                    </span>
                  );
                })()}
                <span className="inline-flex items-center gap-1 rounded bg-muted px-2 py-1 text-[11px]">
                  {p.published ? (
                    <CheckCircle2 className="h-3 w-3 text-primary" aria-hidden="true" />
                  ) : null}
                  {p.lifecycleStatus}
                </span>
              </div>
            </div>
            {p.conformance.issues.length > 0 && (
              <p className="mt-2 text-xs text-muted-foreground">{p.conformance.issues.join(", ")}</p>
            )}
            <PortfolioCommercialIntelligence key={p.intelligence.commercialEventId ?? "unrecorded"} slug={p.slug} name={p.displayName} data={p.intelligence} shareCopy={p.shareCopy} reload={fetchData} />
          </article>
        ))}
        {!loading && !error && filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            Nenhum projeto encontrado com os filtros atuais.
          </div>
        )}
      </div>
    </div>
  );
}
