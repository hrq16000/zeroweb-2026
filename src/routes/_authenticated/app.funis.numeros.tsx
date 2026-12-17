import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle, RefreshCw, Save } from "lucide-react";
import { DestinationProposalsPanel } from "@/components/admin/DestinationProposalsPanel";
import { listPortfolioFunnels, type PortfolioFunnelAdminRow } from "@/lib/portfolio-funnel-admin.functions";
import {
  listDestinationRevisions,
  type DestinationRevision,
} from "@/lib/portfolio-destination-proposals.functions";
import {
  listClientSettings,
  upsertClientSettings,
  listClientSettingsHistory,
  type ClientSettings,
  type SettingsHistoryRow,
} from "@/lib/portfolio-client-settings.functions";

export const Route = createFileRoute("/_authenticated/app/funis/numeros")({
  head: () => ({
    meta: [
      { title: "Números dos funis · 0WEB Painel" },
      { name: "description", content: "Destinatário real de cada funil de cliente, com histórico e alertas." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: FunnelNumbersPage,
  errorComponent: ({ error }) => <div className="p-6 text-sm text-destructive">Erro: {(error instanceof Error ? error.message : String(error))}</div>,
  notFoundComponent: () => <div className="p-6">Não encontrado.</div>,
});

function FunnelNumbersPage() {
  const load = useServerFn(listClientSettings);
  const loadCanonical = useServerFn(listPortfolioFunnels);
  const save = useServerFn(upsertClientSettings);
  const loadHistory = useServerFn(listClientSettingsHistory);
  const loadRevisions = useServerFn(listDestinationRevisions);

  const [rows, setRows] = useState<ClientSettings[]>([]);
  const [canonicalRows, setCanonicalRows] = useState<PortfolioFunnelAdminRow[]>([]);
  const [history, setHistory] = useState<SettingsHistoryRow[]>([]);
  const [revisions, setRevisions] = useState<DestinationRevision[]>([]);
  const [clientKey, setClientKey] = useState("");
  const [recipient, setRecipient] = useState("");
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [list, hist, revisionResult, canonical] = await Promise.all([
        load(),
        loadHistory({ data: { limit: 80 } }),
        loadRevisions({ data: { limit: 100 } }),
        loadCanonical(),
      ]);
      setCanonicalRows(canonical);
      setRows(list.rows);
      setHistory(hist.rows.filter((h) => h.field === "funnel_recipient" || h.field === "funnel_enabled"));
      setRevisions(revisionResult.rows);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [load, loadHistory, loadRevisions, loadCanonical]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setError(null);
    try {
      await save({
        data: {
          client_key: clientKey.trim(),
          funnel_recipient: recipient.replace(/\D/g, ""),
          funnel_enabled: enabled,
        },
      });
      setStatus(`Registro de ${clientKey} salvo. Nos projetos versionados, este cadastro não altera o destino canônico; projetos Managed seguem o contrato de publicação existente.`);
      setRecipient("");
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const legacyRows = new Map(rows.map((row) => [row.client_key, row]));

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Números dos funis</h1>
          <p className="mt-1 max-w-[70ch] text-sm text-muted-foreground">
            Cada cliente tem um destinatário próprio. Veja o número comercial completo efetivamente resolvido pelo funil.
            Na página pública, o CTA continua passando pela triagem; não há atalho direto. O histórico permanece preservado.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" /> Atualizar
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">
          {error}
        </p>
      )}
      {status && <p className="mt-4 rounded-md border border-border bg-muted/40 p-3 text-sm">{status}</p>}

      <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
        Nos portfólios versionados, o formulário abaixo mantém apenas o registro legado, sem alterar o número canônico. Projetos Managed preservam o cadastro operacional existente. Sem número, o funil permanece lead-only.
      </p>

      <form onSubmit={submit} className="mt-6 grid gap-4 rounded-lg border border-border p-4 md:grid-cols-3">
        <label className="block text-sm">
          <span className="text-muted-foreground">clientKey</span>
          <input
            value={clientKey}
            onChange={(e) => setClientKey(e.target.value)}
            required
            className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-3"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted-foreground">Número do funil (somente dígitos, com DDI/DDD)</span>
          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            inputMode="numeric"
            className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-3"
          />
        </label>
        <label className="flex items-center gap-2 self-end text-sm">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="h-4 w-4" />
          Funil ativo
        </label>
        <div className="md:col-span-3">
          <button
            type="submit"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            <Save className="h-4 w-4" aria-hidden="true" /> Salvar configurações
          </button>
        </div>
      </form>

      <DestinationProposalsPanel onApproved={() => void refresh()} />

      <section className="mt-8 overflow-x-auto">
        <h2 className="text-sm font-semibold">Destinos comerciais efetivos por cliente</h2>
        {loading && <p className="mt-2 text-sm text-muted-foreground">Carregando…</p>}
        <table className="mt-3 w-full min-w-[640px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="py-2">Cliente</th>
              <th className="py-2">Destinatário</th>
              <th className="py-2">Status</th>
              <th className="py-2">Cadastro atualizado</th>
            </tr>
          </thead>
          <tbody>
            {canonicalRows.map((r) => {
              const legacy = legacyRows.get(r.clientKey);
              return (
                <tr key={r.slug} className="border-t border-border">
                  <td className="py-2 font-medium">{r.title}<br /><span className="text-xs text-muted-foreground">{r.clientKey}</span></td>
                  <td className="py-2 tabular-nums">{r.destinationNumber ?? "—"}</td>
                  <td className="py-2">{r.destinationStatus === "information_only" ? "Demonstração · sem captação" : r.destinationStatus === "configured" ? "destino cadastrado" : "lead-only"}</td>
                  <td className="py-2">{legacy ? new Date(legacy.updated_at).toLocaleString("pt-BR") : "—"}</td>
                </tr>
              );
            })}
            {rows.filter((r) => !canonicalRows.some((c) => c.clientKey === r.client_key)).map((r) => (
              <tr key={r.client_key} className="border-t border-border">
                <td className="py-2 font-medium">{r.client_key}</td>
                <td className="py-2 tabular-nums">{r.funnel_recipient_commercial || "—"}</td>
                <td className="py-2">{r.managed_recipient_active ? "Managed · destino cadastrado" : "cadastro não versionado · sem destino ativo comprovado"}</td>
                <td className="py-2">{new Date(r.updated_at).toLocaleString("pt-BR")}</td>
              </tr>
            ))}
            {!loading && canonicalRows.length === 0 && rows.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 text-muted-foreground">
                  Nenhum portfólio encontrado no cadastro canônico.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold">Validações canônicas</h2>
        <div className="mt-3 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground"><tr><th className="px-3 py-2">Data</th><th className="px-3 py-2">Projeto</th><th className="px-3 py-2">Decisão</th><th className="px-3 py-2">Destino</th><th className="px-3 py-2">Fonte</th><th className="px-3 py-2">Evidência</th></tr></thead>
            <tbody>{revisions.map((revision) => <tr key={revision.id} className="border-t border-border"><td className="whitespace-nowrap px-3 py-2">{new Date(revision.confirmedAt).toLocaleString("pt-BR")}</td><td className="px-3 py-2 font-medium">{revision.clientKey}</td><td className="px-3 py-2">{revision.newStatus} · {revision.validationResult}</td><td className="px-3 py-2">{revision.destinationMasked ?? "—"}</td><td className="px-3 py-2">{revision.provenanceSource}</td><td className="max-w-md px-3 py-2 text-muted-foreground">{revision.evidence}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold">Histórico</h2>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          {history.map((h) => (
            <li key={h.id}>
              {new Date(h.created_at).toLocaleString("pt-BR")} · {h.client_key} · {h.field}: {h.old_value || "—"} →{" "}
              {h.new_value || "—"}
            </li>
          ))}
          {history.length === 0 && <li>Sem alterações registradas.</li>}
        </ul>
      </section>
    </div>
  );
}
