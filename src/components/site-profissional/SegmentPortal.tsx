import { useState } from "react";
import { ArrowUpRight, ArrowRight, Check, MapPin, Search } from "lucide-react";
import {
  SEGMENT_HUB,
  editorialFor,
  portalSegments,
  segmentGroups,
  carryCampaign,
  segmentDiagnostic,
  slugifySegment,
  type SegmentEditorial,
  type CityEditorial,
} from "@/lib/site-profissional/segment-portal";
import type { CampaignSearch } from "@/lib/site-config";
import "../../styles/site-profissional-portal.css";

export function PortalNav({ search }: { search: CampaignSearch }) {
  return (
    <header className="spm-nav">
      <a href={carryCampaign("/site-profissional", search)} className="spm-brand">
        <img
          src="/images/site-profissional/0web-marca-240.webp"
          width="240"
          height="58"
          alt="0WEB"
        />
        <span>Site Profissional</span>
      </a>
      <nav aria-label="Site Profissional">
        <a href={carryCampaign(SEGMENT_HUB, search)}>Ramos</a>
        <a href={carryCampaign("/site-profissional", search) + "#pedido"}>Plano</a>
        <a href={carryCampaign("/site-profissional", search) + "#projetos"}>Projetos</a>
      </nav>
      <a className="spm-nav-cta" href={segmentDiagnostic("geral", search)}>
        Pedir prévia <ArrowUpRight size={15} />
      </a>
    </header>
  );
}
export function PortalFooter({ search }: { search: CampaignSearch }) {
  return (
    <footer className="spm-footer">
      <a href={carryCampaign("/site-profissional", search)}>0WEB Site Profissional</a>
      <a href={carryCampaign(SEGMENT_HUB, search)}>Todos os ramos</a>
      <a href="/termos">Termos</a>
      <a href="/privacidade">Privacidade</a>
      <a href="/">Portal 0WEB</a>
    </footer>
  );
}
export function SegmentDirectory({ search }: { search: CampaignSearch }) {
  const [query, setQuery] = useState("");
  const normalized = slugifySegment(query);
  const visible = portalSegments.filter(
    (x) =>
      !normalized ||
      slugifySegment(x.name).includes(normalized) ||
      slugifySegment(x.group).includes(normalized),
  );
  return (
    <div className="spm spm-directory">
      <PortalNav search={search} />
      <main className="spm-wrap">
        <section className="spm-directory-hero">
          <div>
            <p className="spm-label">0WEB / SITE PROFISSIONAL</p>
            <h1>
              Uma página para <em>cada tipo de negócio.</em>
            </h1>
            <p>
              Explore os ramos atendidos e peça uma prévia sem pagar antecipadamente. Atendimento
              online em todo o Brasil; site pronto para aprovação em até 2 dias corridos após o
              briefing completo.
            </p>
            <a className="spm-action" href={segmentDiagnostic("geral", search)}>
              Pedir minha prévia <ArrowRight size={18} />
            </a>
          </div>
          <div className="spm-counter">
            <strong>{portalSegments.length}</strong>
            <span>segmentos no diretório</span>
            <p>
              Especialidades disponíveis para diagnóstico. Os ramos com página dedicada apresentam
              conteúdo específico.
            </p>
          </div>
        </section>
        <section className="spm-directory-tools">
          <div>
            <h2>Encontre o seu ramo</h2>
            <p>
              Selecione uma atividade ou pesquise. Não encontrou? Também atendemos outros negócios.
            </p>
          </div>
          <label>
            <Search size={18} aria-hidden="true" />
            <span className="spm-sr">Pesquisar ramo</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar ramo, ex.: pizzaria"
              type="search"
            />
          </label>
        </section>
        <p aria-live="polite" className="spm-count">
          {visible.length} opções
        </p>
        {segmentGroups.map((group) => {
          const entries = visible.filter((x) => x.group === group.name);
          if (!entries.length) return null;
          return (
            <section className="spm-group" key={group.name}>
              <h2>{group.name}</h2>
              <div className="spm-directory-grid">
                {entries.map((x) => (
                  <a
                    key={x.slug}
                    href={
                      x.published
                        ? carryCampaign(SEGMENT_HUB + "/" + x.slug, search)
                        : segmentDiagnostic(x.slug, search)
                    }
                  >
                    <span>
                      <strong>Site para {x.name.toLocaleLowerCase("pt-BR")}</strong>
                      <small>
                        {x.published ? "Página dedicada" : "Solicitar diagnóstico para este ramo"}
                      </small>
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          );
        })}
        {!visible.length && (
          <div className="spm-empty">
            <p>
              Não encontrou esse ramo? Podemos entender sua necessidade no diagnóstico gratuito.
            </p>
            <a className="spm-action" href={segmentDiagnostic("outro", search)}>
              Falar sobre outro negócio
            </a>
          </div>
        )}
        <section className="spm-final">
          <h2>Seu negócio tem uma identidade. Seu site também.</h2>
          <p>R$ 99,99/mês, prévia gratuita, sem taxa de instalação e sem fidelidade.</p>
          <a className="spm-action" href={segmentDiagnostic("geral", search)}>
            Começar sem pagar <ArrowUpRight size={18} />
          </a>
        </section>
      </main>
      <PortalFooter search={search} />
    </div>
  );
}

export function SegmentAcquisition({
  segment: s,
  city,
  search,
}: {
  segment: SegmentEditorial;
  city?: CityEditorial;
  search: CampaignSearch;
}) {
  const href = segmentDiagnostic(s.slug, search),
    image = "/images/site-profissional/segmentos/";
  const link = (p: string) => carryCampaign(p, search);
  const name = city ? s.name + " em " + city.name : s.name;
  const other = portalSegments.filter((p) => p.published && p.slug !== s.slug);
  return (
    <div className={"spm spm-segment spm-" + s.theme}>
      <PortalNav search={search} />
      <main className="spm-wrap">
        <nav className="spm-breadcrumb" aria-label="Caminho da página">
          <a href={link("/site-profissional")}>Site Profissional</a>
          <span>/</span>
          <a href={link(SEGMENT_HUB)}>Ramos</a>
          <span>/</span>
          {city ? (
            <>
              <a href={link(SEGMENT_HUB + "/" + s.slug)}>{s.name}</a>
              <span>/</span>
              <span>{city.name}</span>
            </>
          ) : (
            <span>{s.name}</span>
          )}
        </nav>
        <section className="spm-hero">
          <div className="spm-hero-copy">
            <p className="spm-label">
              <MapPin size={15} />{" "}
              {city
                ? city.name + " · " + city.uf + " · Atendimento online"
                : "Atendimento online em todo o Brasil"}
            </p>
            <h1>
              Site profissional para {s.name.toLocaleLowerCase("pt-BR")}
              {city ? " em " + city.name : ""}
            </h1>
            <h2>{s.heading}</h2>
            <p>{s.intro}</p>
            <div className="spm-price">
              R$ 99,99 <small>/mês</small>
            </div>
            <ul className="spm-ticks">
              <li>
                <Check /> Prévia gratuita
              </li>
              <li>
                <Check /> Só paga após aprovar
              </li>
              <li>
                <Check /> Sem fidelidade
              </li>
            </ul>
            <p className="spm-deadline">
              Pronto para aprovação em até 2 dias corridos após o briefing completo.
            </p>
            <a className="spm-action" href={href}>
              Pedir prévia gratuita <ArrowUpRight size={19} />
            </a>
          </div>
          <figure className="spm-project">
            <span className="spm-project-tag">PROJETO PÚBLICO · {s.case.name}</span>
            <picture>
              <source media="(max-width: 639px)" srcSet={image + s.case.mobile} />
              <img
                src={image + s.case.image}
                alt={"Captura da página pública " + s.case.name}
                width={1060}
                height={679}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <figcaption>
              {s.case.caption}{" "}
              <a href={s.case.href}>
                Abrir projeto real <ArrowUpRight size={15} />
              </a>
            </figcaption>
          </figure>
        </section>
        {city && (
          <section className="spm-local">
            <p className="spm-label">Sua presença local</p>
            <h2>
              Criação de site para {s.name.toLowerCase()} em {city.name}
            </h2>
            <p>{city.paragraph}</p>
            <p>{city.next}</p>
          </section>
        )}
        <section className="spm-features">
          <div className="spm-section-heading">
            <div>
              <p className="spm-label">{s.label}</p>
              <h2>O que seu site pode fazer</h2>
            </div>
            <p>Apresente só o que seu negócio oferece, com recursos definidos no diagnóstico.</p>
          </div>
          <div className="spm-feature-grid">
            {s.features.map((f, i) => (
              <article key={f.heading}>
                <span>0{i + 1}</span>
                <h3>{f.heading}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="spm-interaction">
          <div>
            <p className="spm-label">Explore possibilidades</p>
            <h2>Veja como o conteúdo muda conforme seu atendimento.</h2>
            <p>
              Demonstração conceitual e interativa. A prévia personalizada será preparada depois do
              diagnóstico; não é um site publicado.
            </p>
          </div>
          <fieldset className="spm-selector">
            <legend>Escolha um cenário de demonstração</legend>
            {s.choices.map((x, i) => (
              <input
                key={x.label}
                type="radio"
                name="spm-choice"
                id={"spm-choice-" + i}
                defaultChecked={i === 0}
              />
            ))}
            <div className="spm-options">
              {s.choices.map((x, i) => (
                <label key={x.label} htmlFor={"spm-choice-" + i}>
                  {x.label}
                </label>
              ))}
            </div>
            {s.choices.map((x, i) => (
              <article key={x.label} className={"spm-demo spm-demo-" + i}>
                <small>EXEMPLO DE CONTEÚDO · {x.label}</small>
                <h3>{x.heading}</h3>
                <p>{x.body}</p>
              </article>
            ))}
          </fieldset>
        </section>
        <section className="spm-situations">
          <p className="spm-label">Da busca à decisão</p>
          <h2>Como seu site ajuda no dia a dia</h2>
          <div>
            {s.situations.map((x, i) => (
              <article key={x.heading}>
                <span>0{i + 1}</span>
                <h3>{x.heading}</h3>
                <p>{x.body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="spm-process">
          <p className="spm-label">Sem cobrança antecipada</p>
          <h2>Do diagnóstico ao site no ar</h2>
          <ol>
            {[
              ["Diagnóstico", "Conte sobre o negócio e confirme a cidade sugerida."],
              ["Prévia", "Veja uma proposta conforme seu ramo e escopo."],
              ["Aprovação", "Gostou? Só então você paga a primeira mensalidade."],
              ["Publicação", "Hospedagem, suporte e manutenção previstos no plano."],
            ].map(([a, b], i) => (
              <li key={a}>
                <b>0{i + 1}</b>
                <h3>{a}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ol>
          <a className="spm-action" href={href}>
            Começar gratuitamente
          </a>
        </section>
        <section className="spm-comparison">
          <h2>Compare as formas de criar seu site</h2>
          <p>
            Modelos de contratação têm condições diferentes. Compare o trabalho envolvido e o escopo
            real.
          </p>
          <div
            className="spm-table"
            role="region"
            aria-label="Tabela comparativa, rolagem horizontal"
            tabIndex={0}
          >
            <table>
              <caption className="spm-sr">Comparação de alternativas</caption>
              <thead>
                <tr>
                  <th>O que importa</th>
                  <th>0WEB</th>
                  <th>Projeto avulso</th>
                  <th>Faça você mesmo</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Início",
                    "Prévia sem cobrança",
                    "Condições da proposta",
                    "Configuração por conta própria",
                  ],
                  [
                    "Investimento",
                    "R$ 99,99/mês",
                    "Orçamento por escopo",
                    "Depende da plataforma e recursos",
                  ],
                  [
                    "Manutenção",
                    "Suporte e uma alteração semanal, sem acúmulo",
                    "Verifique se incluída",
                    "Responsabilidade do usuário",
                  ],
                  [
                    "Cancelamento",
                    "Mensal sem fidelidade",
                    "Condições combinadas",
                    "Condições da plataforma",
                  ],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={cell} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={i}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="spm-note">
            Domínio e módulos extras têm condições próprias. Veja{" "}
            <a href={link("/site-profissional") + "#sp-domain"}>as regras do plano</a>.
          </p>
        </section>
        <section className="spm-questions">
          <p className="spm-label">Antes de começar</p>
          <h2>Perguntas sobre site para {name.toLowerCase()}</h2>
          {s.faq.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <section className="spm-cities">
          <h2>Site para {s.name.toLowerCase()} por cidade</h2>
          <p>
            Atendemos todo o Brasil online. Confira os guias locais já publicados ou solicite
            atendimento para outro município.
          </p>
          <ul>
            {s.cities.map((c) => (
              <li key={c.slug}>
                {city?.slug === c.slug ? (
                  <span>
                    {c.name}/{c.uf}
                  </span>
                ) : (
                  <a href={link(SEGMENT_HUB + "/" + s.slug + "/" + c.slug)}>
                    {c.name}/{c.uf} <ArrowUpRight size={15} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
        <section className="spm-related">
          <h2>Outros ramos e soluções</h2>
          <ul>
            {other.map((x) => (
              <li key={x.slug}>
                <a href={link(SEGMENT_HUB + "/" + x.slug)}>
                  Site para {x.name.toLowerCase()} <ArrowUpRight size={15} />
                </a>
              </li>
            ))}
            <li>
              <a href={link(SEGMENT_HUB)}>Todos os segmentos</a>
            </li>
            <li>
              <a href={link("/site-profissional")}>Conheça o plano Site Profissional</a>
            </li>
          </ul>
        </section>
        <section className="spm-final">
          <h2>Pronto para criar o site do seu negócio?</h2>
          <p>
            Veja uma prévia gratuita. R$ 99,99/mês, sem instalação nem fidelidade; site pronto para
            aprovação em até 2 dias corridos após o briefing completo.
          </p>
          <a className="spm-action" href={href}>
            Pedir prévia gratuita <ArrowUpRight size={19} />
          </a>
        </section>
      </main>
      <PortalFooter search={search} />
    </div>
  );
}
