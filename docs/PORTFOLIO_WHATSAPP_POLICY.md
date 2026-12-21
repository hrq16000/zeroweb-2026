# Política definitiva de WhatsApp nos portfolios 0WEB

## Objetivo

Simplificar definitivamente o fluxo de contato dos projetos em `/portfolio/:slug`.

## Regra canônica

O número de WhatsApp é um dado operacional comum do próprio portfolio, assim como nome, endereço, cidade, links e demais dados do projeto. Ele **não é segredo**, não deve depender de cofre/vault e não exige secret de ambiente para funcionar.

Cada portfolio deve possuir um campo de contato próprio, por `clientKey`, com uma destas duas situações:

- `whatsapp: "<numero>"` quando existir número operacional do próprio cliente;
- `whatsapp: null` quando o projeto não possuir número disponível ou quando WhatsApp não for aplicável.

## Fluxos de contato

### COM_WHATSAPP — fluxo padrão com persistência

1. visitante abre o funil do próprio portfolio;
2. preenche os dados solicitados;
3. o lead é persistido antes de qualquer redirecionamento;
4. o sistema lê o WhatsApp pertencente ao mesmo `clientKey`;
5. monta a mensagem a partir dos dados persistidos;
6. abre o WhatsApp daquele cliente após consentimento explícito.

Este continua sendo o fluxo padrão para funis que registram leads.

### ASSISTED_CONTACT — exceção explicitamente autorizada, sem persistência central

Esta variante é excepcional. Só pode ser usada quando o responsável 0WEB autorizar expressamente o encaminhamento direto de uma consulta pública para o canal comercial anunciado pelo próprio prestador.

Requisitos obrigatórios:

1. o destino pertence ao mesmo `clientKey` e está cadastrado no arquivo versionado `src/config/portfolio-whatsapp.json` / registry server-side;
2. o número foi fornecido ou confirmado pelo operador a partir de evidência comercial do próprio projeto;
3. o formulário coleta somente escolhas enumeradas e estritamente necessárias; não solicita nome, telefone, e-mail, endereço ou outros dados pessoais quando não necessários;
4. o servidor valida todas as opções por allowlist e monta o texto; não aceita número ou mensagem arbitrários enviados pelo cliente;
5. o visitante revisa e pode editar a seleção antes do handoff;
6. somente um clique explícito em “Abrir WhatsApp” abre `wa.me`; a 0WEB não envia a mensagem automaticamente;
7. a página informa claramente que a consulta não é armazenada centralmente e que preço, disponibilidade e execução dependem de confirmação do prestador;
8. não declarar lead salvo, mensagem enviada, agendamento, pedido ou atendimento confirmado;
9. não usar Supabase, tabela de leads, vault, secret/env ou fallback institucional como requisito desse fluxo;
10. registrar testes focais de destino, allowlist, revisão, privacidade e ausência de envio real.

A ausência de persistência não é uma falha quando a variante foi autorizada e cumpre integralmente estes requisitos. Não converter outros funis para `ASSISTED_CONTACT` por conveniência.

### Portfolio sem WhatsApp

1. visitante abre o funil normalmente;
2. preenche os dados;
3. o lead é persistido integralmente pelo fluxo padrão;
4. o fluxo encerra com confirmação/protocolo;
5. nenhum erro de “canal indisponível” deve bloquear a conclusão;
6. nenhum número de outro cliente ou da 0WEB pode ser usado como fallback.

## Proibições

- não usar cofre/vault para armazenar WhatsApp de portfolio;
- não tornar variável de ambiente requisito para o número do cliente;
- não tornar `portfolio_client_settings` a fonte obrigatória do destino;
- não compartilhar número entre `clientKey`s;
- não usar WhatsApp institucional da 0WEB como fallback de portfolio;
- não impedir a conclusão do funil porque o portfolio está sem número;
- não inventar ou completar números ausentes;
- não ativar `ASSISTED_CONTACT` sem autorização explícita e sem todos os requisitos desta política;
- não alegar persistência, entrega, agendamento ou envio real em `ASSISTED_CONTACT`;
- não alterar design, copy, imagens, SEO, motion ou identidade para executar esta migração.

## Migração do estado legado

A remoção do mecanismo antigo deve ocorrer sem derrubar projetos já funcionais:

1. recuperar/copiar os destinos que já estão funcionando hoje;
2. gravar cada número no cadastro canônico do respectivo portfolio;
3. validar isolamento por `clientKey`;
4. validar funil com número e funil sem número;
5. só então remover consultas obrigatórias a env/secrets/vault e `portfolio_client_settings` do caminho de resolução.

Não apagar a fonte antiga antes de migrar os números que ainda dependem dela.

## Estados válidos

- **COM_WHATSAPP**: possui número próprio e abre esse número após salvar o lead (fluxo padrão);
- **ASSISTED_CONTACT**: exceção autorizada, com seleção enumerada, revisão e clique final; abre o canal do mesmo cliente sem persistência central e sem alegar lead salvo ou mensagem enviada;
- **SEM_WHATSAPP**: salva o lead e encerra sem redirecionamento;
- **EXTERNAL_STORE / OUTRO_CANAL**: segue o canal real do projeto, sem exigir WhatsApp;
- **SEM_CANAL_CONFIGURADO**: site funcional, sem rótulo de amostra; informar indisponibilidade de encaminhamento, sem prometer retorno ou persistência não comprovada.

Ausência de WhatsApp deixa de ser falha estrutural do portfolio.

## Critério de aceite

A migração está concluída quando:

- nenhum portfolio depende de cofre/vault para WhatsApp;
- os números existentes estão associados ao próprio portfolio;
- portfolios sem número concluem o fluxo padrão e registram o lead;
- cada `ASSISTED_CONTACT` autorizado valida destino versionado, allowlist, revisão, consentimento e ausência de persistência/claims falsas;
- não existe fallback cross-client;
- todos os gates de isolamento, privacidade, build e E2E ficam verdes;
- nenhuma mudança visual/editorial foi introduzida por esta correção.

## Alinhamento de 11/12/2026
Sem WhatsApp, priorizar outro canal comercial verificado do mesmo cliente. Preservar persistência existente onde funciona; não tornar banco obrigatório para encaminhamento assistido autorizado. Migração progressiva de destinos legados sem perda de vínculo. Nenhum número público comercial é secret; credenciais reais continuam protegidas.
