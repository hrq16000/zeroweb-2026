# Apps Script — Presença Web Essencial

Código versionado para o backup privado da campanha. O script não contém ID da planilha, URL de implantação ou segredo.

## Configuração do proprietário

1. Abra a planilha privada **0WEB — Leads | Presença Web Essencial**.
2. Acesse **Extensões → Apps Script** e use este Code.gs e o manifesto appsscript.json.
3. Em **Configurações do projeto → Propriedades do script**, configure:
   - PWE_SPREADSHEET_ID: ID da planilha existente.
   - PWE_SHARED_SECRET: segredo aleatório forte (mínimo 32 bytes). Gere-o com um gerenciador de senhas ou openssl rand -hex 32. Não o envie em mensagens, não o coloque no Git.
   - PWE_FIELD_CONTRACT_CONFIRMED: defina como yes após conferir a linha de cabeçalhos da aba Leads com o contrato abaixo. A ordem R3 ratifica a autorização original para restaurar a integração; não é necessária uma nova autorização do proprietário.
4. Salve e execute a função authorizeSpreadsheetAccess() pelo editor, concedendo acesso à planilha privada.
5. Em **Implantar → Nova implantação → Aplicativo da Web**:
   - Executar como: **Minha conta**.
   - Quem pode acessar: **Qualquer pessoa**. O endpoint valida o segredo compartilhado em toda requisição.
6. Copie a URL /exec gerada. Não a coloque no código nem em logs.
7. No host oficial autorizado (Lovable, somente após aprovação da Rodada 2), configure:
   - PRESENCA_WEB_APPS_SCRIPT_URL: URL /exec do Web App.
   - PRESENCA_WEB_APPS_SCRIPT_SECRET: o mesmo valor de PWE_SHARED_SECRET.
   - PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED: defina como yes após a mesma conferência dos cabeçalhos. A autorização de restauração já foi ratificada na ordem R3.
   - SUPPORT_WHATSAPP_NUMBER: 5541997452053.
8. Não configurar variáveis na Vercel. A Vercel permanece congelada.

## Contrato de dados

O script escreve somente os campos correspondentes aos cabeçalhos existentes da aba Leads: received_at, name, whatsapp, email, moment, plan, consent, consent_at, landing_page, utm_source, utm_medium, utm_campaign e utm_content. O campo técnico lead_id é acrescentado para deduplicação, conforme a ordem R3. A coluna legada source permanece vazia; nenhum valor é inferido.

A ordem R3 ratifica a autorização original para restaurar a integração. A linha de cabeçalhos da aba Leads foi verificada em modo somente leitura e é o contrato operacional: received_at, name, whatsapp, email, moment, plan, consent, consent_at, source, landing_page, utm_source, utm_medium, utm_campaign e utm_content. O script acrescenta lead_id para idempotência e mantém a coluna legada source vazia. O endpoint só envia dados quando PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED=yes estiver no host; o Apps Script também exige PWE_FIELD_CONTRACT_CONFIRMED=yes em Script Properties. Esses são gates técnicos de ativação, não uma solicitação de nova autorização.

## Segurança e comportamento

- HTTPS obrigatório e domínio do endpoint validado no servidor.
- Segredo compartilhado validado antes de abrir a planilha.
- Lock de script para evitar corrida de duplicação.
- lead_id UUID v4; retry mantém a mesma chave; duplicata retorna ok:true.
- Honeypot, validação/normalização e rate limit permanecem no endpoint TanStack.
- O servidor faz no máximo duas tentativas de 2 segundos cada. Falha não bloqueia o handoff ao WhatsApp (303) e gera apenas um log backup_pending com o ID técnico e motivo, sem PII, URL ou segredo.
- Sem URL/segredo configurados, não existe backup persistente nem fila durável; o status é documentado como pendente. Nunca anunciar gravação sem confirmação ok:true do mesmo lead_id.
- O lead de homologação deve ser marcado como TESTE e expurgado após a captura da evidência.
