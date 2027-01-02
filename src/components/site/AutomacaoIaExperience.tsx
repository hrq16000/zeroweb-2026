import { useState } from "react";
import "./automacao-ia-experience.css";

/**
 * Experiência personalizada de /servicos/automacao-com-ia (teia R3, 31/12/2026).
 * Circuito de conversa: simulador de atendimento com bastidores, mapa de
 * fluxo clicável, frentes, como começa, teia de links e FAQ do protótipo.
 * Simulação ilustrativa — nenhum dado é enviado aqui; o cadastro real fica
 * no painel logo abaixo (#automacao-contratar), preservado da página.
 */

const SCENARIOS = [
  {
    id: "orcamento",
    label: "Pedir um orçamento",
    quote: "“Quanto custa e como funciona?”",
    steps: [
      { from: "visitante", text: "Oi! Quanto custa e como funciona o serviço de vocês?", task: "Mensagem registrada com o contexto da conversa." },
      { from: "empresa", text: "Oi! Consigo te passar as condições agora. É para qual tipo de negócio?", task: "Intenção identificada: pedido de orçamento." },
      { from: "visitante", text: "É uma loja de bairro, quero começar este mês.", task: "Cadastro criado com segmento e urgência." },
      { from: "empresa", text: "Perfeito. Vou te enviar a proposta detalhada e uma pessoa da equipe acompanha daqui.", task: "Equipe avisada; retorno programado se não houver resposta." },
    ],
  },
  {
    id: "agendamento",
    label: "Agendar um horário",
    quote: "“Quero marcar para esta semana”",
    steps: [
      { from: "visitante", text: "Quero marcar um horário para esta semana.", task: "Mensagem registrada com o pedido de agendamento." },
      { from: "empresa", text: "Claro! Tenho horários na quarta de manhã e na quinta à tarde. Qual funciona melhor?", task: "Horários livres consultados na agenda." },
      { from: "visitante", text: "Quinta à tarde.", task: "Horário reservado e cadastro atualizado." },
      { from: "empresa", text: "Reservado para quinta à tarde. Te mando um lembrete antes, combinado?", task: "Lembrete programado; equipe avisada da reserva." },
    ],
  },
  {
    id: "horario",
    label: "Dúvida de horário",
    quote: "“Vocês abrem no sábado?”",
    steps: [
      { from: "visitante", text: "Vocês abrem no sábado?", task: "Mensagem registrada fora do horário comercial." },
      { from: "empresa", text: "Abrimos sim, das 8h às 12h. Quer que eu já deixe um horário reservado?", task: "Resposta com a regra real do negócio, sem inventar." },
      { from: "visitante", text: "Quero, às 10h.", task: "Cadastro criado com o horário pedido." },
      { from: "empresa", text: "Pronto, sábado às 10h. Qualquer mudança, é só chamar por aqui.", task: "Equipe avisada; confirmação programada para sexta." },
    ],
  },
] as const;

const NODES = [
  { id: "entrada", label: "Entrada", detail: "A mensagem chega pelo canal que o cliente já usa." },
  { id: "entendimento", label: "Entendimento", detail: "A IA lê a intenção: orçamento, agendamento, dúvida…" },
  { id: "decisao", label: "Decisão", detail: "O fluxo escolhe o caminho — ou chama uma pessoa." },
  { id: "acao", label: "Ação interna", detail: "Cadastro, aviso à equipe, tarefa criada." },
  { id: "retorno", label: "Retorno programado", detail: "Follow-up na hora certa, sem esquecer ninguém." },
] as const;

const FRONTS = [
  {
    title: "Processos",
    body: "Etapas que hoje dependem de alguém lembrar viram fluxo: o pedido entra, anda sozinho e só para onde precisa de decisão.",
    items: ["Triagem e encaminhamento", "Confirmações automáticas", "Lembretes de prazo"],
  },
  {
    title: "Atendimento",
    body: "Respostas na hora para as perguntas de sempre — horário, endereço, como funciona — com a linguagem da sua empresa.",
    items: ["Dúvidas frequentes", "Horários e funcionamento", "Passagem para uma pessoa"],
  },
  {
    title: "Leads",
    body: "Quem pede orçamento é acolhido na hora, cadastrado com o contexto da conversa e acompanhado até a resposta.",
    items: ["Cadastro com contexto", "Aviso imediato à equipe", "Retorno programado"],
  },
  {
    title: "Tarefas internas",
    body: "O trabalho invisível — anotar, avisar, cobrar retorno, atualizar planilha — acontece nos bastidores de cada conversa.",
    items: ["Avisos internos", "Tarefas com responsável", "Resumo do dia para a equipe"],
  },
] as const;

const START = [
  { step: "Escuta do processo", body: "Você conta como atende hoje: quais perguntas se repetem, onde o pedido trava, o que a equipe anota à mão." },
  { step: "Desenho do fluxo", body: "A 0WEB desenha os nós da conversa e das tarefas internas, com os pontos em que uma pessoa assume." },
  { step: "Teste com cenários reais", body: "Você testa como no simulador acima — orçamento, agendamento, dúvida — e ajusta as respostas antes de valer." },
  { step: "Ajuste contínuo", body: "Com o uso, o fluxo aprende onde as pessoas travam e ganha novos caminhos, sem recomeçar do zero." },
] as const;

const NETWORK = [
  ["/servicos/chatbot-whatsapp", "Chatbot para WhatsApp", "Canal de entrada", "A porta onde a conversa automatizada acontece, no aplicativo que o cliente já abre todo dia."],
  ["/servicos/sistemas-web", "Sistemas Web", "Bastidores", "Onde cadastros, tarefas e avisos da automação ficam organizados para a equipe."],
  ["/servicos/criacao-de-sites", "Criação de Sites", "Vitrine", "O site que recebe a visita e entrega o pedido direto para o fluxo automatizado."],
  ["/servicos/seo", "SEO", "Descoberta", "Ser encontrado nas buscas para a automação ter conversa para atender."],
  ["/portfolio", "Portfólio 0WEB", "Prova de trabalho", "Veja páginas e projetos já no ar, feitos para negócios de vários segmentos."],
  ["/site-profissional", "Site Profissional", "Comece pelo site", "A base completa para a sua empresa aparecer, ser encontrada e receber pedidos."],
  ["/site-90-por-ano", "Site 90 por ano", "Entrada leve", "Uma forma simples de colocar a empresa na internet e começar a receber contatos."],
] as const;

const FAQ_EXTRA = [
  { q: "A IA substitui a minha equipe?", a: "Não. Ela assume as etapas repetitivas — responder o básico, cadastrar, avisar, lembrar — e chama uma pessoa quando o assunto pede julgamento, negociação ou cuidado. A equipe ganha tempo para o que só gente faz bem." },
  { q: "E se o cliente perguntar algo fora do roteiro?", a: "O fluxo reconhece o limite e passa a conversa para a sua equipe já com o contexto organizado: quem é, o que pediu e o que já foi respondido. Ninguém fica falando sozinho com um robô travado." },
  { q: "Preciso já ter site ou sistema para automatizar?", a: "Não necessariamente. A automação pode começar pelo atendimento e crescer para os bastidores. Se fizer sentido, ela se liga ao site e aos sistemas da 0WEB — veja os serviços ligados acima." },
  { q: "As respostas têm a cara da minha empresa?", a: "Sim. O fluxo é desenhado a partir do seu processo e da sua linguagem: horários, regras, jeito de falar. Você testa os cenários antes de a automação atender de verdade." },
] as const;

export function AutomacaoIaExperience({ title, description }: { title: string; description: string }) {
  const [scenarioId, setScenarioId] = useState<(typeof SCENARIOS)[number]["id"]>("orcamento");
  const [revealed, setRevealed] = useState(0);
  const [nodeId, setNodeId] = useState<(typeof NODES)[number]["id"]>("entrada");

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const node = NODES.find((n) => n.id === nodeId) ?? NODES[0];
  const done = revealed >= scenario.steps.length;

  const pickScenario = (id: (typeof SCENARIOS)[number]["id"]) => {
    setScenarioId(id);
    setRevealed(0);
  };

  return (
    <div className="auto-exp">
      <section className="auto-hero" aria-labelledby="auto-exp-title">
        <div className="auto-shell auto-hero-grid">
          <div>
            <p className="auto-kicker">SERVIÇOS 0WEB · AUTOMAÇÃO COM IA</p>
            <h1 id="auto-exp-title">{title}</h1>
            <p className="auto-lede">{description}</p>
            <p className="auto-lede">
              A conversa acontece na frente — e o trabalho se organiza atrás. A 0WEB desenha
              automações para otimizar processos, atendimento, leads e tarefas internas: cada
              mensagem que chega vira cadastro, aviso e próximo passo, sem depender de alguém
              copiando e colando o dia inteiro.
            </p>
            <div className="auto-hero-actions">
              <a className="auto-cta" href="#auto-simulador">Ver a conversa acontecendo <span aria-hidden="true">↓</span></a>
              <a className="auto-secondary" href="#auto-fluxo">Entender o fluxo</a>
            </div>
            <p className="auto-note">
              Sem robô genérico: o fluxo é desenhado a partir do jeito que o seu negócio já atende —
              e chama uma pessoa quando o assunto foge do roteiro.
            </p>
          </div>
          <div className="auto-circuit" aria-label="Circuito da automação: mensagem, entendimento, cadastro, aviso e retorno">
            <div className="auto-node auto-node-in"><span aria-hidden="true">✉</span>Mensagem<small>chega</small></div>
            <div className="auto-node auto-node-time"><span aria-hidden="true">◷</span>Horário<small>combinado</small></div>
            <div className="auto-node auto-node-core"><strong>IA</strong><small>Entende a intenção e decide o caminho</small></div>
            <div className="auto-node auto-node-out"><span aria-hidden="true">✓</span>Cadastro</div>
            <div className="auto-node auto-node-out"><span aria-hidden="true">!</span>Aviso à equipe</div>
            <div className="auto-node auto-node-out"><span aria-hidden="true">↩</span>Retorno programado</div>
            <p className="auto-circuit-caption">
              Um pedido entra, três coisas acontecem: o contato fica cadastrado, a equipe é avisada
              e o retorno já nasce programado. É esse desenho que você testa logo abaixo.
            </p>
          </div>
        </div>
      </section>

      <section className="auto-shell auto-sim" id="auto-simulador" aria-labelledby="auto-sim-title">
        <p className="auto-kicker">TESTE AGORA · SIMULAÇÃO ILUSTRATIVA</p>
        <h2 id="auto-sim-title">Simulador de atendimento: a conversa na frente, a tarefa atrás</h2>
        <p className="auto-copy">
          Escolha um cenário e avance passo a passo. À esquerda, o que o visitante lê; à direita, o
          trabalho interno que a automação faz ao mesmo tempo — cadastro, aviso e retorno
          programado. Conversa de exemplo, nenhum dado é enviado.
        </p>
        <div className="auto-scenarios" role="group" aria-label="Cenário da simulação">
          {SCENARIOS.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === scenarioId} onClick={() => pickScenario(item.id)}>
              <strong>{item.label}</strong>
              <small>{item.quote}</small>
            </button>
          ))}
        </div>
        <div className="auto-sim-grid">
          <div className="auto-chat" aria-live="polite">
            <div className="auto-chat-bar">
              <span className="auto-avatar" aria-hidden="true">0W</span>
              <span><strong>Atendimento da sua empresa</strong><small>responde na hora, a qualquer hora</small></span>
            </div>
            {revealed === 0 ? (
              <p className="auto-chat-empty">Toque em “Avançar conversa” para ver a primeira mensagem chegar.</p>
            ) : (
              <ol className="auto-messages">
                {scenario.steps.slice(0, revealed).map((step, i) => (
                  <li key={i} className={step.from === "visitante" ? "is-visitor" : "is-company"}>
                    <span>{step.from === "visitante" ? "Visitante" : "Sua empresa"}</span>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            )}
            <div className="auto-sim-actions">
              <button
                type="button"
                className="auto-advance"
                disabled={done}
                onClick={() => setRevealed((r) => Math.min(r + 1, scenario.steps.length))}
              >
                {done ? "Conversa concluída ✓" : "Avançar conversa →"}
              </button>
              <button type="button" className="auto-restart" onClick={() => setRevealed(0)}>Reiniciar</button>
            </div>
          </div>
          <div className="auto-backstage" aria-live="polite">
            <h3>Nos bastidores, ao mesmo tempo</h3>
            <p>Cada passo da conversa dispara uma tarefa interna — sem ninguém precisar anotar à mão.</p>
            {revealed === 0 ? (
              <p className="auto-chat-empty">As tarefas internas aparecem aqui conforme a conversa avança.</p>
            ) : (
              <ol className="auto-tasks">
                {scenario.steps.slice(0, revealed).map((step, i) => (
                  <li key={i}><span aria-hidden="true">✓</span>{step.task}</li>
                ))}
              </ol>
            )}
            {done && (
              <p className="auto-done">
                Cenário completo: conversa respondida, cadastro feito, equipe avisada e retorno
                programado — sem ninguém copiando e colando.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="auto-flow" id="auto-fluxo" aria-labelledby="auto-flow-title">
        <div className="auto-shell">
          <p className="auto-kicker">MAPA DO FLUXO</p>
          <h2 id="auto-flow-title">Toque em cada nó e veja o que acontece ali</h2>
          <p className="auto-copy">
            Toda automação da 0WEB segue este desenho: entra um pedido, a IA entende, decide o
            caminho, executa a tarefa interna e programa o retorno. Quando algo foge do roteiro,
            uma pessoa da sua equipe é chamada — com o contexto já organizado.
          </p>
          <ol className="auto-nodes">
            {NODES.map((item, i) => (
              <li key={item.id}>
                <button type="button" aria-pressed={item.id === nodeId} onClick={() => setNodeId(item.id)}>
                  <span>{i + 1}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ol>
          <div className="auto-node-detail" aria-live="polite">
            <strong>{node.label}</strong>
            <p>{node.detail}</p>
          </div>
        </div>
      </section>

      <section className="auto-shell auto-fronts" aria-labelledby="auto-fronts-title">
        <p className="auto-kicker">ONDE A IA TRABALHA POR VOCÊ</p>
        <h2 id="auto-fronts-title">Quatro frentes, um mesmo desenho</h2>
        <p className="auto-copy">
          A automação não é um robô solto: é o processo da sua empresa desenhado em fluxo, com a IA
          cuidando das etapas repetitivas e a sua equipe cuidando do que pede julgamento humano.
        </p>
        <div className="auto-fronts-grid">
          {FRONTS.map((front) => (
            <article key={front.title}>
              <h3>{front.title}</h3>
              <p>{front.body}</p>
              <ul>{front.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="auto-start" aria-labelledby="auto-start-title">
        <div className="auto-shell">
          <p className="auto-kicker">COMO COMEÇA</p>
          <h2 id="auto-start-title">Primeiro o seu processo, depois a tecnologia</h2>
          <ol className="auto-start-list">
            {START.map((item, i) => (
              <li key={item.step}>
                <span>{i + 1}</span>
                <div><h3>{item.step}</h3><p>{item.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="auto-shell auto-network" aria-labelledby="auto-network-title">
        <div>
          <p className="auto-kicker">SERVIÇOS LIGADOS A ESTE</p>
          <h2 id="auto-network-title">A automação conversa com o resto da 0WEB</h2>
          <p className="auto-copy">
            Um nó puxa o outro: o atendimento automatizado rende mais quando o site, a presença nas
            buscas e os sistemas internos falam a mesma língua.
          </p>
        </div>
        <div className="auto-network-links">
          {NETWORK.map(([href, label, tag, detail]) => (
            <a key={href} href={href}>
              <span><em>{tag}</em>{label}<small>{detail}</small></span>
              <b aria-hidden="true">→</b>
            </a>
          ))}
        </div>
      </section>

      <section className="auto-shell auto-faq" aria-labelledby="auto-faq-title">
        <p className="auto-kicker">PERGUNTAS FREQUENTES</p>
        <h2 id="auto-faq-title">Antes de automatizar</h2>
        <div className="auto-faq-list">
          {FAQ_EXTRA.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <div className="auto-final">
          <h3>Qual conversa da sua empresa merece andar sozinha?</h3>
          <p>Veja o desenho tomar forma: a conversa na frente, o trabalho organizado atrás.</p>
          <a className="auto-cta" href="#automacao-contratar">Montar meu cenário ↗</a>
        </div>
      </section>
    </div>
  );
}
