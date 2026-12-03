import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { recordPortfolioCommercialStage } from "@/lib/portfolio-admin.functions";
import {
  COMMERCIAL_STAGES, COMMERCIAL_LABELS, PUBLICATION_LABELS, INDEX_LABELS, DESTINATION_LABELS,
  demonstrationShare, type CommercialIntelligence, type CommercialStage,
} from "@/lib/portfolio-commercial-intelligence";
import { buildPortfolioShareMessage, isValidPortfolioShareMessage } from "@/lib/portfolio-share";
import { containsPublicContact } from "@/lib/portfolio-public-safety";

const actionClass = "inline-flex min-h-11 items-center justify-center rounded-md border border-border px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
const dt = (value: string | null) => value && Number.isFinite(Date.parse(value))
  ? new Date(value).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "Sem registro";

export function PortfolioCommercialIntelligence({ slug, name, data, shareCopy, reload }: {
  slug: string; name: string; data: CommercialIntelligence; shareCopy: string; reload: () => Promise<void>;
}) {
  const write = useServerFn(recordPortfolioCommercialStage);
  const [stage, setStage] = useState<CommercialStage | "">("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; error: boolean } | null>(null);
  const hasPublicRegistration = data.publication === "registered" || data.publication === "demo_live";
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback({ message: `${label} copiada.`, error: false });
    } catch {
      setFeedback({ message: "Não foi possível acessar a área de transferência.", error: true });
    }
  }
  async function save() {
    if (!stage || !data.canRecord || busy) return;
    if (!window.confirm(`Registrar "${COMMERCIAL_LABELS[stage]}" para ${name}? Confirme somente uma situação comercial real. Isso não altera o site nem cria leads.`)) return;
    setBusy(true);
    setFeedback(null);
    try {
      await write({ data: { slug, stage, expectedEventId: data.commercialEventId } });
      setStage("");
      setFeedback({ message: "Estado comercial registrado no histórico.", error: false });
      await reload();
    } catch {
      setFeedback({ message: "Não foi possível confirmar a gravação. Atualize e tente novamente.", error: true });
    } finally { setBusy(false); }
  }
  function copyPromotion() {
    const approved = buildPortfolioShareMessage(slug, name, shareCopy);
    const commercial = data.commercialStage === "site_active" && data.publication === "registered";
    const safeApproved = commercial && isValidPortfolioShareMessage(slug, approved) && !containsPublicContact(approved);
    void copy(safeApproved ? approved : demonstrationShare(name, data.publicUrl), "Divulgação");
  }
  return (
    <div className="mt-3 space-y-3 border-t border-border pt-3">
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="rounded-md bg-muted px-2 py-1 font-medium">{PUBLICATION_LABELS[data.publication]}</span>
        <span className="rounded-md bg-muted px-2 py-1">{data.commercialStage ? COMMERCIAL_LABELS[data.commercialStage] : "Comercial: sem registro"}</span>
        <span className="rounded-md bg-muted px-2 py-1">{INDEX_LABELS[data.index]}</span>
        <span className="rounded-md bg-muted px-2 py-1">{DESTINATION_LABELS[data.destination]}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={actionClass} onClick={() => void copy(data.publicUrl, "URL")} disabled={!hasPublicRegistration}>Copiar URL</button>
        <button type="button" className={actionClass} onClick={copyPromotion} disabled={!hasPublicRegistration || data.commercialStage === "suspended"}>Copiar divulgação</button>
        {hasPublicRegistration && <a className={actionClass} href={data.publicUrl} target="_blank" rel="noopener noreferrer">Abrir página pública</a>}
      </div>
      <details className="rounded-md border border-border p-3">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Operação 360° · {data.issues.length} pendência(s)</summary>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          {[
            ["URL registrada", data.publicUrl],
            ["Contato comercial", data.contact || "Não cadastrado"],
            ["Confirmação", data.contactConfirmed ? "Evidência de confirmação registrada" : "Não confirmada"],
            ["Origem do contato", data.contactSource || "Sem registro"],
            ["Última atualização do projeto", dt(data.updatedAt)],
            ["Último registro comercial", dt(data.commercialUpdatedAt)],
            ["Monitor de indexação", dt(data.indexedCheckedAt)],
            ["Cobertura registrada", data.indexCoverage || "Sem registro"],
          ].map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="break-words">{value}</dd></div>)}
        </dl>
        <h3 className="mt-4 text-sm font-semibold">Evidências de publicação</h3>
        <ul className="mt-1 space-y-1 text-xs text-muted-foreground">{data.publicationEvidence.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="mt-1 text-xs text-muted-foreground">Registros de configuração, não uma confirmação HTTP em tempo real. Indexação vem do monitor existente e pode ser manual.</p>
        <h3 className="mt-4 text-sm font-semibold">Pendências</h3>
        {data.issues.length ? <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{data.issues.map((issue) => <li className="break-words" key={issue}>{issue}</li>)}</ul> : <p className="text-sm text-muted-foreground">Nenhuma pendência registrada nas fontes consultadas.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link className={actionClass} to="/app/clientes">Clientes</Link>
          <Link className={actionClass} to="/app/funis/numeros">Números comerciais</Link>
          <Link className={actionClass} to="/app/funis/portfolios">Funis</Link>
          <Link className={actionClass} to="/app/leads/por-portfolio">Pedidos e leads</Link>
          <Link className={actionClass} to="/app/indexacao-portfolio">Indexação</Link>
        </div>
        <div className="mt-4 space-y-2 border-t border-border pt-3">
          <label className="block text-sm font-semibold">Registrar situação comercial
            <select className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm" value={stage} disabled={busy || !data.canRecord} onChange={(event) => setStage(event.target.value as CommercialStage | "")}>
              <option value="">Selecione uma situação confirmada</option>
              {COMMERCIAL_STAGES.map((item) => <option key={item} value={item}>{COMMERCIAL_LABELS[item]}</option>)}
            </select>
          </label>
          <p className="text-xs text-muted-foreground">Registro manual e auditável, independente da publicação e dos leads. Não presume contrato nem envia mensagem.</p>
          {!data.canRecord && <p className="text-sm text-muted-foreground">Registro indisponível: histórico inacessível ou vínculo ambíguo.</p>}
          <button type="button" className={actionClass} disabled={!data.canRecord || !stage || busy} onClick={() => void save()}>{busy ? "Gravando…" : "Registrar situação"}</button>
        </div>
      </details>
      {feedback && <p role={feedback.error ? "alert" : "status"} className={feedback.error ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>{feedback.message}</p>}
    </div>
  );
}
