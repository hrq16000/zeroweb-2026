# Backup de leads — Presença Web Essencial (Google Sheets)

## Estado

A integração é opcional. A LP e o handoff para WhatsApp funcionam sem ela.

O servidor só tenta enviar leads quando a ativação explícita e as credenciais estão configuradas no host:

- `PRESENCA_WEB_APPS_SCRIPT_ENABLED=true`
- `PRESENCA_WEB_APPS_SCRIPT_URL`
- `PRESENCA_WEB_APPS_SCRIPT_TOKEN`

Nenhuma credencial deve ser adicionada ao Git, ao frontend ou ao HTML.

## 1. Criar a planilha

Crie uma planilha Google com uma aba chamada `Leads` (o script cria a aba se não existir).

Copie o ID da planilha da URL.

## 2. Criar o Apps Script

No Google Sheets, abra Extensões → Apps Script e cole o conteúdo de:

`integrations/google-apps-script/presenca-web-essencial.gs`

## 3. Configurar Script Properties

No Apps Script, abra Configurações do projeto → Propriedades do script e crie:

| Propriedade | Valor |
|---|---|
| `PRESENCA_WEB_SPREADSHEET_ID` | ID da planilha |
| `PRESENCA_WEB_TOKEN` | token aleatório forte, gerado fora do repositório |

O mesmo token deve ser configurado como `PRESENCA_WEB_APPS_SCRIPT_TOKEN` no ambiente do host. Só ativar o envio depois de revisar a Política de Privacidade, configurando também `PRESENCA_WEB_APPS_SCRIPT_ENABLED=true`.

## 4. Publicar como Web App

- Tipo: Aplicativo da Web.
- Executar como: sua conta.
- Acesso: qualquer pessoa com o URL.
- A proteção de escrita é feita pelo token verificado no servidor Apps Script.

Copie o URL terminado em `/exec` e configure-o como `PRESENCA_WEB_APPS_SCRIPT_URL` no ambiente de produção.

Não colocar o URL/token no código client-side.

## 5. Política de privacidade e LGPD

Antes de ativar o endpoint, confirmar que a Política de Privacidade da 0WEB informa:
- finalidade de resposta ao pedido de contato;
- categorias de dados coletados;
- uso operacional de Google Sheets como ferramenta de registro;
- responsáveis/operadores aplicáveis;
- retenção e procedimento de exclusão;
- canal para exercício dos direitos do titular.

A LP informa no consentimento que os dados são utilizados para responder à solicitação e que, quando configurado, o backup operacional pode registrar os dados em planilha.

Não ativar o backup até a revisão da política estar concluída.

## 6. Campos enviados

`received_at`, `name`, `whatsapp`, `email`, `moment`, `plan`, `consent`, `consent_at`, `source`, `landing_page`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`.

O script:
- exige token;
- usa lock para evitar colisões de gravação;
- protege células contra injeção de fórmulas;
- não registra dados pessoais em logs.

## 7. Fallback

Se URL/token não estiverem configurados ou a planilha estiver indisponível, o servidor continua o encaminhamento contextualizado para o WhatsApp.

Não há gravação em Supabase, arquivo JSON público, console ou armazenamento temporário.

## 8. Teste de ativação

Depois de configurar e revisar a Política de Privacidade:
1. enviar uma submissão interna autorizada;
2. confirmar uma linha na aba Leads;
3. confirmar que o WhatsApp abre com mensagem contextualizada;
4. verificar que UTMs estão corretas;
5. testar URL/token inválidos;
6. remover o lead de teste conforme a política de retenção.

A ausência do backup não bloqueia a publicação da LP.
