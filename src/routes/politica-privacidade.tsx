import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const TITLE = "Política de Privacidade · 0WEB";
const DESC = "Como a 0WEB coleta, usa e protege seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://0web.com.br/politica-privacidade" },
    ],
    links: [{ rel: "canonical", href: "https://0web.com.br/politica-privacidade" }],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-5 lg:px-8 prose-like">
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Legal</p>
          <h1 className="mt-3 text-4xl font-bold font-display">Política de Privacidade</h1>
          <p className="mt-2 text-sm text-muted-foreground">Última atualização: 30 de novembro de 2026.</p>

          <div className="mt-8 space-y-6 text-foreground/85 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold font-display">1. Quem somos</h2>
              <p>Esta política descreve como a <strong>0WEB</strong> (CNPJ 41.723.708/0001-58), com sede em Curitiba/PR, coleta, utiliza, armazena e protege os dados pessoais dos visitantes do site <strong>0web.com.br</strong>.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold font-display">2. Dados que coletamos</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Dados de contato</strong>: nome, e-mail, telefone e empresa enviados via formulários e funis de atendimento.</li>
                <li><strong>Dados da campanha Presença Web Essencial</strong>: momento atual, plano de interesse e parâmetros de origem (UTMs) enviados junto ao formulário.</li>
                <li><strong>Dados de navegação</strong>: páginas visitadas, origem (UTMs), dispositivo e tempo de leitura, via GA4 e GTM.</li>
                <li><strong>Identificador de visitante</strong>: um código anônimo (<em>visitor_id</em>) gerado no seu navegador para ligar as etapas do atendimento a uma mesma solicitação. Não identifica você isoladamente.</li>
                <li><strong>Localidade estimada</strong>: cidade e estado aproximados obtidos a partir do seu endereço IP, de forma automática e em segundo plano, apenas para direcionar o atendimento à sua região. É uma estimativa, não uma localização precisa, e não usamos GPS sem que você autorize expressamente.</li>
                <li><strong>Registro do atendimento</strong>: respostas do funil, itens do carrinho e a página de origem são salvos como pré-cadastro e, ao concluir o envio, viram uma solicitação (lead) com um número de protocolo.</li>
                <li><strong>Cookies</strong>: utilizados apenas após consentimento, conforme banner exibido na primeira visita.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold font-display">3. Como usamos</h2>
              <p>Utilizamos os dados para: responder seu contato, enviar propostas comerciais, melhorar nosso site e mensurar campanhas de marketing.</p>
              <p className="mt-2">Ao concluir um funil, geramos um link temporário de atendimento que abre uma conversa no WhatsApp já com o resumo da sua solicitação. O conteúdo dessa mensagem é montado nos nossos servidores a partir do que você informou; o link tem validade limitada e pode ser reenviado por você. A partir do momento em que a conversa começa, o tratamento de dados dentro do WhatsApp segue também a política do próprio aplicativo.</p>
            </section>


            <section>
              <h2 className="text-xl font-bold font-display">4. Compartilhamento</h2>
              <p>Não vendemos seus dados. Compartilhamos apenas com prestadores essenciais (ex.: Google Analytics, hospedagem, e-mail e Google Sheets) para operar o site e atender solicitações, com acesso restrito e deveres de confidencialidade.</p>
              <p className="mt-2">No formulário do Pacote Presença Web Essencial, os dados de contato, as respostas e as UTMs são registrados em uma planilha operacional privada no Google Sheets para acompanhamento da solicitação. O Google LLC pode processar esses dados como fornecedor da infraestrutura do serviço, conforme os termos e políticas aplicáveis.</p>
              <p className="mt-2">Os registros são mantidos pelo tempo necessário para responder à solicitação e cumprir obrigações legais; quando não forem mais necessários, serão eliminados ou anonimizados, conforme aplicável.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold font-display">5. Seus direitos (LGPD)</h2>
              <p>Você pode solicitar acesso, correção, exclusão, anonimização ou portabilidade dos seus dados pela página interna de privacidade e LGPD.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold font-display">6. Segurança</h2>
              <p>Aplicamos medidas técnicas e organizacionais (HTTPS, controle de acesso e criptografia em trânsito) para proteger seus dados contra acessos não autorizados. A planilha operacional da campanha permanece privada e acessível apenas a pessoas autorizadas pela 0WEB.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold font-display">7. Alterações</h2>
              <p>Esta política pode ser atualizada. Recomendamos a revisão periódica. Mudanças relevantes serão comunicadas no próprio site.</p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
