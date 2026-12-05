# Archify no ecossistema Kalainne

Archify entra na Kalainne como o compilador de mapas verificados. O modelo propõe a forma do sistema; o CLI só entrega o HTML quando o JSON passa no schema e nas nove checagens `showcase`. Cursor local e Cursor Cloud usam o mesmo contrato e o mesmo arquivo.

Este diretório é a integração do fork `kaairofelipedev/archify`. Ele não substitui o master de marca, o painel de estado do hub (`RADAR_ATUAL` e `DECISOES_ABERTAS`) nem o SOP no Drive empresa. O Notion foi descontinuado: os links dele abaixo são histórico, não fonte.

A leitura desta versão é de 30/11/2026 (BRT). Os três JSON desta pasta já descrevem o estado de hoje. Os HTML em `artifacts/` só devem ser trocados depois de `validate` e `deliver` no PR. Nada nesta pasta autoriza merge, deploy ou publicação.

## Papel de cada memória

| Camada | Dono | O que guarda |
|---|---|---|
| PMO e estado | Hub | precedência para execução, cronograma e estado (`RADAR_ATUAL` e `DECISOES_ABERTAS`) |
| Marca e produto | Git | precedência para marca e produto |
| Operação complementar | `[A CONFIRMAR]` | CRM, FAQ Care e registro de agentes: onde vivem depois da saída do Notion |
| Guardrail de artes | Drive empresa | SOP do agente de IA e ARTES PORTFOLIO |
| Pulso da operação | Canvas Central | Decisões, pendências e execuções em andamento (não é SoT) |
| Sessão | Modelo em uso | Raciocínio da tarefa atual |
| Forma do sistema | Archify | JSON tipado e HTML com recibo de validação |

Um mapa descreve componentes, rotas e gates que foram escritos de propósito. Ele não acumula conversa, não reconcilia o Excel Master e não descobre infraestrutura ao vivo.

Canvas Central: https://cursor.com/canvas/store-0ad463bf-76d7-421b-b7f7-3c4a7db8ca81/7860533c-5dc0-4c93-b4c1-bb14372e3948

## O que já está desenhado

Os três mapas de 19/10/2026 foram validados com `archify validate --quality showcase` e entregues com `deliver`. A revisão de 30/11/2026 atualiza só as fontes JSON. O PR precisa rodar de novo `validate` e `deliver` antes de trocar o HTML.

| Pergunta | Tipo | Fonte | Artefato |
|---|---|---|---|
| Quem fala com quem, e onde o Archify entra? | Arquitetura | [`sources/ecossistema.architecture.json`](sources/ecossistema.architecture.json) | [`artifacts/ecossistema.architecture.html`](artifacts/ecossistema.architecture.html) |
| Como um pedido vira execução e registro? | Fluxo | [`sources/roteamento.workflow.json`](sources/roteamento.workflow.json) | [`artifacts/roteamento.workflow.html`](artifacts/roteamento.workflow.html) |
| Onde o fato nasce e quem pode publicá-lo? | Fluxo de dados | [`sources/conhecimento.dataflow.json`](sources/conhecimento.dataflow.json) | [`artifacts/conhecimento.dataflow.html`](artifacts/conhecimento.dataflow.html) |

Abra o HTML no navegador. A interface do viewer continua em inglês; os rótulos destes mapas estão em português. O schema atual aceita `locale` `en` ou `zh-CN` e não traduz a cópia autoral.

## Estado de 30/11/2026 (BRT)

### Agentes Grok Bot

Ficam 8. Em 30/11/2026 os nomes novos já estão no app e cada um recebeu a persona v3.1. Os 13 do mapa de arquivamento ainda não foram arquivados.

| Nome no app, persona v3.1 |
|---|
| Kalainne Central |
| Guardiã da Marca |
| Operações |
| Studio Visual |
| Marketing |
| Vendas B2B |
| Atendimento |
| Engenharia |

Saem 13, pelo mapa de arquivamento em `/workspace/kalainne/reestruturacao-agentes/MAPA_ARQUIVAMENTO.md`. A lista: Kairo Executive, Kairós Grokado, dr eggbot, Kalainne Hermes Ops, Kalainne Visual Pipeline, Kalainne Project Manager, Kalainne Product Marketer, Outbound Prospecting, Overheard, Projects Manager, SEO & AEO Desk, Lingxi's Engineer Bot e Haggle Bot.

Kalainne Website Ops já não tem pasta no disco; o Registro Operacional o registra como absorvido pela Engenharia. Se foi arquivado ou removido continua `[A CONFIRMAR]`.

### Decisões de marca (30/11/2026, BRT)

- Grafia padrão: LUXE PRIME BLOND, em dourado metálico HOTSTAMP.
- JetBrains Mono: proibida.
- Cores extras `#FFFFFF` e `#8A7B45`: removidas.
- Ofertas: só bonificação, sem desconto. Exceção no B2B só com OK escrito do Kairo, caso a caso.
- Safe zones do formato 4:5: ainda `[A CONFIRMAR]`.

### Decisões do Kairo em 30/11/2026 (BRT)

- O PR #29 de [kalainne-professional-sites](https://github.com/kaairofelipedev/kalainne-professional-sites) foi mesclado.
- [site-kalainne](https://github.com/kaairofelipedev/site-kalainne) está congelado como legado.
- O app de salão principal é [kalainne-salao-inteligente-app](https://github.com/kaairofelipedev/kalainne-salao-inteligente-app).
- Precedência: Git para marca e produto; hub para o PMO e o estado.
- Loja e portal B2B hoje: Instagram e WhatsApp (decisão do Kairo, 05/12/2026). A Nuvemshop saiu do plano do site em 29/10/2026.

### Repositórios e o papel de cada um

Fonte: auditoria de 30/11/2026 em `/workspace/kalainne/auditoria-repos/RELATORIO.md` (49 privados de `kaairofelipedev`, só leitura).

| Papel | Repositório |
|---|---|
| Site oficial (desde 29/10/2026; saiu da Nuvemshop; PR #29 mesclado) | [kalainne-professional-sites](https://github.com/kaairofelipedev/kalainne-professional-sites) |
| App de salão principal (entrega em PR) | [kalainne-salao-inteligente-app](https://github.com/kaairofelipedev/kalainne-salao-inteligente-app) |
| Marca e produto no Git | [central-kalainne-hub](https://github.com/kaairofelipedev/central-kalainne-hub) |
| Congelado como legado | [site-kalainne](https://github.com/kaairofelipedev/site-kalainne) |
| Mapas verificados (este fork) | [archify](https://github.com/kaairofelipedev/archify) |
| Frente Cursor e artes (complementar, não decide marca) | [cursor-central-kalainne](https://github.com/kaairofelipedev/cursor-central-kalainne) |
| Imagem e vídeo (gflow, Veo) | [kalainne-estudio-visual](https://github.com/kaairofelipedev/kalainne-estudio-visual) |
| Outros apps de salão (não são o ativo desta frente) | `kalainne-salon-pro`, `salao-inteligente-manus`, `kalainne-salao-inteligente-antigravity`, `kalainne-beauty-guide` |
| Site alternativo (não substitui o oficial) | `kalainne-site-CHATGPT` |

O inventário completo dos 49 está no relatório da auditoria. Este mapa não desenha os 49 como nós.

### Conectores do Grok Bot em 30/11/2026

Em uso no Grok Bot (inventário histórico): Notion (descontinuado), Google Drive, Docs, Sheets, Slides e Calendar, Slack, GitHub, Vercel, Supabase, Figma, Linear, Runway, Google Flow e X.

O inventário de 06/10/2026 registrava Canva, Vercel, Supabase e o plugin de GitHub como `needsAuth`. Esse fato ficou histórico. Canva IA continua proibida; Canva só entra para texto e layout manual, sem gasto de crédito sem OK.

### Notion (histórico, descontinuado)

Links mantidos só como rastro do que foi lido em 2026; não são fonte.

- [PMO Executivo](https://app.notion.com/p/3468ee79657981908fd1e0f7cb759bc3)
- [Hub Estratégico 2026](https://app.notion.com/p/3398ee796579800b8d2ff8733d60cd58)
- [Central de Controle de Marca](https://app.notion.com/p/3748ee79657981258597c705bda3c455)
- [Registro Operacional de Agentes](https://app.notion.com/p/3f28ee796579819aab45d912e985c26a)
- [Esta página de registro do Archify](https://app.notion.com/p/3fe8ee796579814381c8e482bf2120bf)

## Desktop, outros projetos e nuvem

O instalador grava o skill `kalainne-archify` sem copiar o renderer. No desktop, rode a partir deste checkout:

```bash
node integrations/kalainne/bin/install.mjs install --scope user --json
node integrations/kalainne/bin/install.mjs install --scope project --target /caminho/do/outro/projeto --json
node integrations/kalainne/bin/install.mjs doctor --target . --json
```

`install --scope user` usa `--home` quando passado; senão cai em `HOME` e, no Windows, em `USERPROFILE`. O `doctor` só consulta o skill de usuário se `--home` for passado, para não mascarar projeto sem install.

Para automatizar vários projetos Kalainne de uma vez:

1. Copie [`targets.example.json`](targets.example.json) para `integrations/kalainne/targets.json` (esse arquivo fica no `.gitignore`).
2. Preencha `archifyCheckout` com o caminho absoluto deste checkout e cada `projects[].path` com o clone local do produto.
3. Rode:

```bash
node integrations/kalainne/bin/bootstrap.mjs --targets integrations/kalainne/targets.json --with-user --json
node integrations/kalainne/bin/install.mjs doctor --target . --json
```

No Windows, se `HOME` não existir, `--with-user` e `install --scope user` usam `USERPROFILE`.

O script [`bin/install-windows.ps1`](bin/install-windows.ps1) faz o caminho inteiro no desktop: instala Git e Node 22 LTS se faltarem, clona ou atualiza este fork em `%USERPROFILE%\src\archify`, ativa `pnpm` via Corepack e roda `pnpm install --frozen-lockfile`, grava o skill no usuário, instala o skill público `archify` e abre os três HTML. O clone usa HTTP/1.1 e só o commit atual do `main`, e tenta de novo se o Windows cortar a conexão. Projetos que já existem no disco entram com `-Project`; pastas ausentes são ignoradas. `targets.json` continua fora do Git.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\integrations\kalainne\bin\install-windows.ps1
.\integrations\kalainne\bin\install-windows.ps1 -Project C:\src\site-kalainne -NoBrowser
```

O bootstrap falha se algum path listado não existir, se `archifyCheckout` não for este repositório, ou se o `doctor` do Archify falhar. Ele é idempotente: pode rodar de novo após adicionar um projeto à lista.

O escopo `user` escreve `~/.agents/skills/kalainne-archify` e `~/.cursor/skills/kalainne-archify`. O escopo `project` escreve `.agents/skills/kalainne-archify` e `.cursor/rules/kalainne-archify.mdc`. Claude Code, Codex e OpenCode leem o skill de projeto em `.agents/skills/`.

Neste repositório a resolução é `workspace`: o CLI é `archify/bin/archify.mjs` do clone. O Cloud Agent recebe esses arquivos no checkout e não precisa do home do desktop. Em outro projeto, `archify-root.json` guarda o caminho absoluto deste checkout.

## Como pedir um mapa

No Cursor, local ou na nuvem, a partir da raiz deste repositório:

```bash
node archify/bin/archify.mjs guide "descreva o cenário" --json
node archify/bin/archify.mjs validate <tipo> <arquivo.json> --quality showcase --json
node archify/bin/archify.mjs deliver <tipo> <arquivo.json> <saida.html> --quality showcase --json
```

`<tipo>` é `architecture`, `workflow`, `sequence`, `dataflow` ou `lifecycle`.

Há duas superfícies de skill:

| Superfície | Onde | Como instalar |
|---|---|---|
| CLI Archify (upstream) | `archify/SKILL.md` | `npx -y skills add tt-a1i/archify --skill archify --agent cursor --global --copy --yes` |
| Contrato Kalainne | `kalainne-archify` via este instalador / `.agents/skills/kalainne-archify` | `install.mjs` / `bootstrap.mjs` (acima) |

Neste checkout, o agente lê `archify/SKILL.md` e [`AGENTS.md`](AGENTS.md) juntos. Em outro projeto Kalainne, usa só o skill `kalainne-archify` e o `archify-root.json` gravado pelo instalador.

## Qual diagrama usar na Kalainne

| Situação | Tipo |
|---|---|
| Agentes, apps, Drive, Cursor e gates de aprovação | `architecture` |
| Pedido, triagem, prova, execução, rascunho e registro | `workflow` |
| Chamada entre IDE, CLI, modelo e conector | `sequence` |
| Origem de um fato, quem transforma e quem consome | `dataflow` |
| Estado de um fluxo que ainda não está em produção (spec, piloto, ativo) | `lifecycle` |

Antes de desenhar deploy, região ou dono de infraestrutura, os fatos precisam estar escritos. O perfil `deployment-ownership` recusa diagrama incompleto.

## Regras que os mapas já fixam

- O Kalainne Central tria e encaminha. O agente dono, entre os 8 já renomeados com persona v3.1, executa um job.
- Saída que toca marca passa pela Guardiã da Marca. Fluxo: autor, Guardiã, Kairo, só então publicar.
- Publicar, gastar, mesclar, fazer deploy, mudar DNS ou enviar mensagem externa continua com aprovação humana. A saída padrão é rascunho com o selo EXEMPLO, ou handoff.
- Hermes (n8n + WhatsApp) permanece em modo spec, sem aresta operacional. A spec histórica está na [página Hermes](https://app.notion.com/p/3f28ee79657981de9be4e792ed793a98), atualizada em 07/10/2026.
- O link do HTML verificado vai no handoff ou no RADAR do hub. Git tem precedência para marca e produto; o hub é o painel de estado e do PMO (RADAR_ATUAL e DECISOES_ABERTAS).

## Manter o fork alinhado ao upstream

Os commits Kalainne deste fork vivem **neste** repositório (`integrations/kalainne`, gates de CI do fork, `install-windows.ps1`). Eles **não** são commits do `site-kalainne` nem dos outros produtos — esses produtos só recebem o skill via `bootstrap.mjs`.

Antes de sobrescrever `main` local ou remoto, faça backup em `D:\Backups` (bundle git + `targets.json` + `archify-root.json` do usuário).

```powershell
git remote add upstream https://github.com/tt-a1i/archify.git   # uma vez
git fetch upstream main
git checkout -B sync/upstream-YYYYMMDD main
git merge --no-ff upstream/main
# Resolver conflitos preservando: ignore de targets.json, skip Pages/macos/Release no fork,
# e o passo que remapeia origin para evidência no Windows.
node --test integrations/kalainne/test/*.test.mjs
node integrations/kalainne/bin/install.mjs doctor --json
```

Só depois de verde: abrir PR do branch `sync/...` para `main` do fork (ou merge local + push). Não use force-push em `main`.

## Continuidade do desenvolvimento

Cada fatia abaixo cabe neste repositório e usa o CLI que já existe.

1. **Mapa por repositório de produto.** Quando `kalainne-professional-sites` ou `kalainne-salao-inteligente-app` estiverem abertos, gerar arquitetura com evidência de commit (`meta.repository` + `--repo-root`). O recibo prova arquivo e linha; não prova que o deploy está saudável. Expert Guide e Salon Pro entram só se a frente correspondente estiver ativa.
2. **Delta de arquitetura.** Comparar duas versões validadas do mesmo produto com `archify compare` antes de merge. O delta lista fatos incluídos, removidos, alterados e movidos. Ele não declara risco nem autoriza merge.
3. **Drift Lovable e site.** Dois mapas de arquitetura, um por superfície, e um delta entre eles, quando essa frente for retomada. O alerta é a diferença autoral, não um crawler novo.
4. **Piso de modelo ordinário.** Rodar os cinco casos de `benchmarks/ordinary-model-floor` com o mesmo prompt, o mesmo commit e tentativa 1 congelada, para cada modelo que for escrever IR na Kalainne. O harness não chama provedor; o runner externo guarda o transcript.
5. **Locale `pt-BR` no viewer.** Traduzir só a interface fixa do viewer. Exige schema, cópia e testes do Archify. Os rótulos dos mapas da Kalainne já podem ficar em português sem essa fatia.
6. **Registro do link.** Ops anexa o link do artefato ao handoff ou ao RADAR do hub. Este repositório não escreve em nenhum registro sozinho.

Ficam de fora até o Kairo confirmar a stack: importar fluxo n8n, conectar WhatsApp Business API, envio automático e qualquer dependência de Hermes em outros projetos.

## Prova local

```bash
node --test integrations/kalainne/test/*.test.mjs
```

A suíte exige os três JSON em `showcase`, confere que o HTML commitado é o `deliver` atual, e cobre install, bootstrap e doctor. O workflow `Kalainne maps` roda a mesma suíte quando esta pasta, `archify/**`, o skill commitado ou a regra Cursor mudam.

## Evidência usada (histórico)

O Notion foi descontinuado; os links abaixo registram só o que foi lido em 2026.

- [Projeto Intellig Kalainne](https://app.notion.com/p/3208ee7965798065ab8afc50ab3f1396), lido em 19/10/2026 e de novo na atualização de 30/11/2026.
- [Registro deste encaixe](https://app.notion.com/p/3fe8ee796579814381c8e482bf2120bf), criado em 19/10/2026 como página filha do Projeto Intellig; bloco de 30/11 anexado sem apagar o histórico.
- [PMO Executivo](https://app.notion.com/p/3468ee79657981908fd1e0f7cb759bc3), [Hub estratégico](https://app.notion.com/p/3398ee796579800b8d2ff8733d60cd58), [Central de Marca](https://app.notion.com/p/3748ee79657981258597c705bda3c455) e [Registro operacional](https://app.notion.com/p/3f28ee796579819aab45d912e985c26a), lidos em 30/11/2026.
- [Plano estratégico de agentes](https://app.notion.com/p/3f28ee79657981888c7cd18ce128f144), versão 1.0 de 06/10/2026, agora histórico em relação ao enxugamento de 30/11.
- [Spec Hermes](https://app.notion.com/p/3f28ee79657981de9be4e792ed793a98), modo spec, edição 07/10/2026.
- Auditoria dos 49 repositórios privados, 30/11/2026, em `/workspace/kalainne/auditoria-repos/RELATORIO.md`.
- Mapa de arquivamento dos 13 agentes, 30/11/2026, em `/workspace/kalainne/reestruturacao-agentes/MAPA_ARQUIVAMENTO.md`.

Supermemory constava em erro no inventário de 06/10/2026 e não é dependência desta integração.
