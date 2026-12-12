import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Megaphone,
  MapPin,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { MotionReveal } from "@/components/motion";
import {
  HomeAgencyDrift,
  HomeAgencyPointerGlow,
  HomeAgencyProcessLine,
  HomeAgencyRail,
  HomeAgencyScene3D,
} from "@/components/site/HomeAgencyMotion";

const pillars = [
  { label: "Site profissional", detail: "Apresenta o que sua empresa faz.", icon: Globe },
  { label: "Conteúdo e redes", detail: "Mantém sua marca presente.", icon: Megaphone },
  { label: "Google e campanhas", detail: "Ajuda clientes a encontrar você.", icon: Search },
  { label: "Atendimento e automação", detail: "Organiza o próximo contato.", icon: Workflow },
] as const;

const pillarIcons = pillars.map((pillar) => pillar.icon);
const railWords = pillars.map((pillar) => pillar.label);

const needs = [
  {
    number: "01",
    title: "Ter um site profissional",
    description:
      "Apresente seus serviços, diferenciais e formas de contato com clareza em qualquer tela.",
    linkLabel: "Ver serviços",
    href: "/servicos",
    icon: Globe,
  },
  {
    number: "02",
    title: "Divulgar nas redes sociais",
    description: "Mantenha sua marca presente com conteúdo planejado e comunicação consistente.",
    linkLabel: "Conhecer gestão",
    href: "/servicos/gestao-redes-sociais",
    icon: Megaphone,
  },
  {
    number: "03",
    title: "Ser encontrado no Google",
    description: "Fortaleça a presença local e facilite a descoberta da sua empresa nas buscas.",
    linkLabel: "Ver presença local",
    href: "/servicos/google-meu-negocio",
    icon: MapPin,
  },
  {
    number: "04",
    title: "Atrair e organizar contatos",
    description: "Conecte campanhas, formulários e automações para encaminhar cada oportunidade.",
    linkLabel: "Explorar soluções",
    href: "/solucoes",
    icon: Workflow,
  },
] as const;

const steps = [
  {
    number: "01",
    title: "Entendemos o momento do negócio",
    description: "Objetivo, público e prioridade vêm antes da escolha de qualquer ferramenta.",
  },
  {
    number: "02",
    title: "Definimos um caminho possível",
    description:
      "Combinamos apenas as soluções que fazem sentido agora — sem empurrar um pacote completo.",
  },
  {
    number: "03",
    title: "Publicamos e evoluímos",
    description: "Colocamos a solução em funcionamento e refinamos conforme as necessidades mudam.",
  },
] as const;

export function HomeAgencyHero() {
  return (
    <section
      id="inicio"
      aria-labelledby="home-agency-title"
      className="relative isolate overflow-hidden border-b border-border bg-background pb-20 pt-28 lg:pb-28 lg:pt-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-primary/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <HomeAgencyPointerGlow />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:items-center lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Do Zero ao Digital · Agência digital integrada
          </p>

          <h1
            id="home-agency-title"
            className="mt-6 max-w-4xl text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl"
          >
            Seu negócio merece <span className="text-gradient">mais do que estar na internet.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A 0WEB conecta sites, redes sociais, presença no Google, campanhas e automações para
            pequenas empresas, MEIs e negócios locais fortalecerem sua presença digital e
            facilitarem novos contatos.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <FunnelCTAButton
              intent={{
                purpose: "commercial",
                source: "home_agencia_hero",
                pagePath: "/",
                placement: "hero",
              }}
              label="Quero fortalecer meu negócio"
              location="home_agencia_hero"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-glow-primary transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
            <Link
              to="/portfolio"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Ver projetos publicados
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>Pequenas empresas</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/60" />
            <span>MEIs</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/60" />
            <span>Negócios locais</span>
          </div>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground/80">
            <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
            Você pode começar com uma solução e ampliar depois.
          </p>
        </div>

        <HomeAgencyScene3D icons={pillarIcons}>
          <div className="ha-card border border-border bg-card shadow-elegant">
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Ecossistema 0WEB
                </p>
                <h2 className="mt-2 max-w-sm text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                  Tudo conectado ao objetivo do seu negócio.
                </h2>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Workflow className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <div className="ha-3d grid grid-cols-2 gap-3 p-4 sm:gap-4 sm:p-6">
              {pillars.map(({ label, detail, icon: Icon }) => (
                <div
                  key={label}
                  className="ha-lift-1 min-w-0 rounded-2xl border border-border bg-background p-3 sm:p-4"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-foreground sm:text-base">
                    {label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="ha-lift-2 mx-4 mb-4 flex items-center gap-3 rounded-2xl border border-primary/20 bg-card p-4 sm:mx-6 sm:mb-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-foreground">Do primeiro clique ao contato</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Uma jornada coerente, com cada solução cumprindo seu papel.
                </p>
              </div>
            </div>
          </div>
        </HomeAgencyScene3D>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <HomeAgencyRail words={railWords} />
      </div>
    </section>
  );
}


const diagnosticOptions = [
  { label: "Qual é seu segmento?", values: ["Comércio", "Serviços", "Alimentação", "Beleza e bem-estar", "Outro segmento"] },
  { label: "Qual é sua prioridade?", values: ["Criar ou melhorar meu site", "Divulgar nas redes", "Aparecer no Google", "Organizar contatos e vendas"] },
  { label: "Qual resultado você busca?", values: ["Mais visibilidade", "Mais pedidos de orçamento", "Mais vendas", "Melhor organização"] },
] as const;

const diagnosticRecommendations = [
  { title: "Site profissional e presença digital", description: "Comece por uma página clara, adaptada ao celular, com informações e caminhos de contato.", href: "/presenca-web-essencial" },
  { title: "Gestão de redes sociais", description: "Organize a comunicação da sua marca com planejamento de conteúdo e presença consistente.", href: "/servicos/gestao-redes-sociais" },
  { title: "Presença local no Google", description: "Fortaleça a descoberta do negócio por pessoas que pesquisam seus serviços.", href: "/servicos/google-meu-negocio" },
  { title: "Campanhas e automação de atendimento", description: "Conecte divulgação, formulários e encaminhamento de oportunidades.", href: "/solucoes" },
] as const;

function HomeDigitalDiagnosis() {
  const [segment, setSegment] = useState("");
  const [priority, setPriority] = useState("");
  const [goal, setGoal] = useState("");
  const answers = [segment, priority, goal];
  const setters = [setSegment, setPriority, setGoal];
  const complete = answers.every(Boolean);
  const recommendation = diagnosticRecommendations[diagnosticOptions[1].values.findIndex((value) => value === priority)];
  return (
    <section id="diagnostico-digital" aria-labelledby="home-diagnosis-title" className="rounded-3xl border border-border bg-card p-5 sm:p-8 lg:col-span-2 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Seu próximo passo</p>
          <h2 id="home-diagnosis-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Descubra por onde começar no digital</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">Responda três perguntas e receba uma sugestão inicial de solução. Sem compromisso e sem informar dados pessoais nesta etapa.</p>
          <p className="mt-5 text-sm font-semibold text-foreground" aria-live="polite">{answers.filter(Boolean).length} de 3 respostas</p>
          <div aria-live="polite" className="mt-4 rounded-2xl border border-border bg-background p-4">
            {complete && recommendation ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Caminho sugerido</p>
                <h3 className="mt-2 text-lg font-bold">{recommendation.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{recommendation.description}</p>
                <Link to={recommendation.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring">Conhecer solução <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
              </>
            ) : <p className="text-sm text-muted-foreground">Sua recomendação aparece quando as três respostas estiverem selecionadas.</p>}
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          {diagnosticOptions.map(({ label, values }, index) => (
            <div key={label}>
              <label htmlFor={`home-diagnosis-${index}`} className="mb-2 block text-sm font-semibold">{index + 1}. {label}</label>
              <select id={`home-diagnosis-${index}`} value={answers[index]} onChange={(event) => setters[index](event.target.value)} className="min-h-12 w-full rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="">Selecione uma opção</option>
                {values.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>
          ))}
          <FunnelCTAButton
            intent={{ purpose: "diagnosis", source: "home_digital_diagnosis", pagePath: "/", placement: "section" }}
            context={complete && recommendation ? { segmento: segment, prioridade: priority, objetivo: goal, recomendacao: recommendation.title } : undefined}
            location="home_digital_diagnosis"
            label={complete ? "Conversar sobre minha recomendação" : "Iniciar diagnóstico com a 0WEB"}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>
      </div>
    </section>
  );
}

export function HomeAgencySolutions() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="home-agency-needs-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:px-8">
        <div className="max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Comece pela necessidade
          </p>
          <h2
            id="home-agency-needs-title"
            className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            O que seu negócio precisa resolver agora?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Não é preciso contratar tudo de uma vez. Escolha o próximo passo e amplie sua presença
            digital conforme o negócio evolui.
          </p>
          <Link
            to="/solucoes"
            className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            Conhecer soluções sob medida
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-border">
          {needs.map(({ number, title, description, linkLabel, href, icon: Icon }, index) => (
            <MotionReveal key={number} variant="up" delay={index * 80}>
              <Link
                to={href}
                className="ha-row group grid gap-4 border-b border-border py-5 transition-colors hover:bg-muted/30 focus-visible:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:grid-cols-[48px_minmax(0,1fr)_auto] md:items-center md:px-3"
              >
                <span className="ha-row-icon grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-xs font-bold tabular-nums text-primary">{number}</span>
                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">{title}</h3>
                  </div>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary md:pl-3">
                  {linkLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </MotionReveal>
          ))}
        </div>
        <HomeDigitalDiagnosis />
      </div>
    </section>
  );
}

export function HomeAgencyProcess() {
  return (
    <section
      id="como-funciona"
      className="border-y border-border bg-muted/20 py-20 lg:py-28"
      aria-labelledby="home-agency-process-title"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Uma parceria simples
          </p>
          <h2
            id="home-agency-process-title"
            className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
          >
            Comece pelo que faz sentido. Evolua quando estiver pronto.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Estratégia e execução caminham juntas, mas o investimento começa pela necessidade real
            do seu negócio.
          </p>
        </div>

        <div className="lg:col-span-8">
          <HomeAgencyProcessLine />
          <ol className="grid gap-0 lg:grid-cols-3 lg:pt-8">
            {steps.map((step, index) => (
              <MotionReveal
                as="li"
                key={step.number}
                variant="up"
                delay={index * 120}
                className="border-t border-border py-6 first:border-t-0 first:pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:py-0 lg:first:border-l-0 lg:first:pl-0"
              >
                <span className="text-sm font-bold tabular-nums text-primary">{step.number}</span>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function HomeAgencyFinalCTA() {
  return (
    <section className="py-20 lg:py-28" id="contato" aria-labelledby="home-agency-final-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-6 py-9 text-background sm:px-10 lg:px-14 lg:py-14">
          <HomeAgencyDrift className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
          <HomeAgencyPointerGlow color="var(--accent)" />
          <div className="relative grid gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Próximo passo
              </p>
              <h2
                id="home-agency-final-title"
                className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
              >
                Vamos organizar a presença digital do seu negócio?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-background/75">
                Conte o que você quer alcançar. A conversa começa pelo seu objetivo, não por uma
                lista de ferramentas que talvez você ainda não precise.
              </p>
              <FunnelCTAButton
                intent={{
                  purpose: "commercial",
                  source: "home_agencia_final",
                  pagePath: "/",
                  placement: "section",
                }}
                label="Quero conversar sobre meu negócio"
                location="home_agencia_final"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 font-semibold text-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              />
            </div>

            <MotionReveal
              variant="up"
              delay={160}
              className="rounded-2xl border border-background/15 bg-background/5 p-5 sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Dúvidas rápidas
              </p>
              <div className="mt-4 border-t border-background/15 pt-4">
                <h3 className="font-semibold text-background">
                  Como falar com a 0WEB pelo WhatsApp?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-background/70">
                  O atendimento comercial começa pelo funil da 0WEB. Ele registra o contexto da
                  solicitação e, quando aplicável, direciona para o WhatsApp correto.
                </p>
              </div>
              <div className="mt-4 border-t border-background/15 pt-4">
                <h3 className="font-semibold text-background">
                  Preciso escolher o serviço antes de falar com a 0WEB?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-background/70">
                  Não. O funil comercial começa pelo objetivo do projeto e ajuda a organizar a
                  necessidade antes da definição técnica.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
