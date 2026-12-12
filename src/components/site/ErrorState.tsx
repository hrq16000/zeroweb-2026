import { AlertTriangle, Home, RefreshCw, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/site/BrandLogo";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";

export type ErrorStateKind = "403" | "404" | "500";

interface ErrorStateProps {
  kind: ErrorStateKind;
  title?: string;
  description?: string;
  onRetry?: () => void;
  diagnostics?: ReactNode;
}

const defaults: Record<ErrorStateKind, { title: string; description: string; Icon: typeof AlertTriangle }> = {
  "403": {
    title: "Acesso restrito",
    description:
      "Você não tem permissão para acessar esta página. Faça login com uma conta autorizada ou volte para o site.",
    Icon: ShieldAlert,
  },
  "404": {
    title: "Página não encontrada",
    description:
      "O endereço que você acessou não existe ou foi movido. Explore nossos serviços ou volte para a página inicial.",
    Icon: AlertTriangle,
  },
  "500": {
    title: "Algo deu errado por aqui",
    description:
      "Tivemos um problema inesperado ao carregar esta página. Tente novamente em alguns instantes ou inicie um atendimento.",
    Icon: AlertTriangle,
  },
};

const navigation = [
  { href: "/", label: "Início" },
  { href: "/solucoes", label: "Soluções" },
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/sobre", label: "Sobre" },
];

export function ErrorState({ kind, title, description, onRetry, diagnostics }: ErrorStateProps) {
  const d = defaults[kind];
  const Icon = d.Icon;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border/70 bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <a href="/" aria-label="0WEB — página inicial" className="inline-flex shrink-0 items-center">
            <BrandLogo size={34} priority />
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="/contato"
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Contato
          </a>
        </div>
        <nav aria-label="Navegação móvel" className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-5 pb-3 text-xs font-medium md:hidden">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 text-muted-foreground">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main role="main" className="flex flex-1 items-center justify-center px-5 py-14 sm:py-20">
        <div className="w-full max-w-2xl rounded-3xl border border-border bg-card/90 p-7 text-center shadow-elegant backdrop-blur sm:p-11">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Icon className="h-8 w-8 text-primary" aria-hidden />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            0WEB · Erro {kind}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title ?? d.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description ?? d.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <RefreshCw className="h-4 w-4" aria-hidden /> Tentar novamente
              </button>
            ) : null}
            <a
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Home className="h-4 w-4" aria-hidden /> Voltar ao início
            </a>
            <a
              href="/servicos"
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Explorar serviços
            </a>
            <FunnelCTAButton
              intent={{
                purpose: "commercial",
                source: `error_${kind}`,
                pagePath: typeof window === "undefined" ? "/" : window.location.pathname,
                placement: "error-state",
              }}
              label="Iniciar atendimento"
              location={`error_${kind}`}
              className="inline-flex min-h-11 items-center rounded-full border border-primary/30 bg-primary/5 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
            />
          </div>

          {diagnostics ? (
            <details className="mt-8 rounded-xl border border-border bg-muted/30 p-4 text-left text-xs text-muted-foreground">
              <summary className="cursor-pointer font-medium text-foreground">
                Detalhes técnicos (dev)
              </summary>
              <div className="mt-3 space-y-2">{diagnostics}</div>
            </details>
          ) : null}
        </div>
      </main>

      <footer className="border-t border-border/70 bg-muted/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>0WEB · Tecnologia que gera crescimento.</span>
          <nav aria-label="Links de suporte" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/faq" className="hover:text-foreground">Perguntas frequentes</a>
            <a href="/contato" className="hover:text-foreground">Contato</a>
            <a href="/politica-privacidade" className="hover:text-foreground">Privacidade</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
