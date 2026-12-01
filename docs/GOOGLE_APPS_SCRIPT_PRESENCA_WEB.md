# Backup de leads — Presença Web Essencial (Google Sheets)

## Estado

O backup via Google Sheets/Apps Script é **obrigatório** para esta campanha. O endpoint só inicia o redirecionamento ao WhatsApp depois de receber confirmação explícita `{ "ok": true }` do Apps Script.

A planilha privada da campanha já foi criada na conta Google conectada, com a aba `Leads`, cabeçalhos canônicos e primeira linha congelada. Não criar uma segunda planilha nem habilitar compartilhamento público.

Sem configuração completa, com token inválido ou se a gravação falhar, o endpoint retorna HTTP 503 e **não inicia o handoff**. Não existe fallback silencioso que descarte o lead.

## 1. Planilha

Usar a planilha privada já criada pela 0WEB. A aba `Leads` contém estes campos:

`received_at`, `name`, `whatsapp`, `email`, `moment`, `plan`, `consent`, `consent_at`, `source`, `landing_page`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`.

Não publicar o link/ID da planilha no repositório, no HTML ou no bundle client-side.

## 2. Criar o Apps Script

No Google Sheets, abrir Extensões → Apps Script e colar o conteúdo de:

`integrations/google-apps-script/presenca-web-essencial.gs`.

O script:
- valida token secreto por Script Properties;
- usa lock para evitar colisões;
- protege células contra injeção de fórmulas;
- não registra PII em logs;
- grava uma linha por solicitação confirmada.

## 3. Configurar Script Properties

Em Configurações do projeto → Propriedades do script, criar:

| Propriedade | Valor |
|---|---|
| `PRESENCA_WEB_SPREADSHEET_ID` | ID da planilha privada já criada |
| `PRESENCA_WEB_TOKEN` | token aleatório forte, gerado fora do repositório |

Não inserir o token no Git, no frontend, em HTML ou em mensagens de log.

## 4. Publicar como Web App

- Tipo: Aplicativo da Web.
- Executar como: sua conta.
- Acesso: qualquer pessoa com o URL.
- A proteção de escrita é feita pelo token validado no servidor Apps Script.

Copiar o URL terminado em `/exec`.

## 5. Configuração no host oficial

No ambiente de produção efetivamente aprovado para a 0WEB, configurar:

- `PRESENCA_WEB_APPS_SCRIPT_ENABLED=true`
- `PRESENCA_WEB_APPS_SCRIPT_URL`
- `PRESENCA_WEB_APPS_SCRIPT_TOKEN`
- `SUPPORT_WHATSAPP_NUMBER` com o número institucional confirmado e autorizado.

O código também reconhece o fallback já existente `UAZAPI_ALERT_NUMBER`, mas ele só pode ser usado se corresponder ao número institucional autorizado. Não inferir nem reutilizar números históricos sem confirmação atual.

**Não publicar pela Vercel nesta tarefa e não sincronizar/publicar pelo Lovable, que permanece congelado.** O host alternativo precisa ser confirmado antes de qualquer cutover; não alterar DNS.

## 6. Política de privacidade e LGPD

A Política de Privacidade foi atualizada no Git para informar:
- dados de contato, respostas do funil e UTMs;
- registro operacional privado em Google Sheets;
- finalidade de acompanhamento e resposta à solicitação;
- acesso restrito e retenção pelo período necessário, conforme obrigações aplicáveis.

A atualização precisa estar publicada no host oficial antes da ativação do formulário.

## 7. UTM e campos enviados

O servidor envia à planilha e à mensagem contextualizada do WhatsApp:

`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`.

Também são enviados horário, nome, WhatsApp, e-mail, momento atual, plano, consentimento, origem e rota de entrada.

## 8. Teste de ativação obrigatório

Depois de configurar Apps Script e o host:
1. confirmar que a URL termina em `/exec`;
2. enviar uma submissão interna autorizada;
3. confirmar uma única linha na aba `Leads`;
4. conferir os quatro parâmetros UTM na linha e na mensagem do WhatsApp;
5. confirmar que o WhatsApp abre somente após a gravação confirmada;
6. testar token ausente/inválido, URL inválida e indisponibilidade do Apps Script;
7. confirmar que esses erros não redirecionam para WhatsApp;
8. remover o lead de teste conforme a política de retenção.

**Gate de produção:** backup funcional + número institucional confirmado + host oficial confirmado + CI/QA verde.