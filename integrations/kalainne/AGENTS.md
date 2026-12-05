# Contrato operacional — Archify na Kalainne

Leia este arquivo junto com `archify/SKILL.md` quando a tarefa for da Kalainne Professional ou do Kairo Felipe.

## Quando desenhar

Desenhe com Archify quando a tarefa falar de arquitetura, fluxo de trabalho, sequência de chamada, linhagem de dado ou ciclo de vida. Descreva o sistema em uma frase e rode `node archify/bin/archify.mjs guide "<frase>" --json` se o tipo não estiver óbvio.

Mantenha um caminho principal, no máximo 12 nós primários, e o detalhe de apoio nas fichas. Fonte de verdade por tema:

- Marca e produto: Git tem precedência. Loja e portal B2B hoje: Instagram e WhatsApp (decisão do Kairo, 05/12/2026). A Nuvemshop saiu do plano do site em 29/10/2026.
- PMO e estado: hub (`RADAR_ATUAL` e `DECISOES_ABERTAS`). O Notion está descontinuado.
- Estratégia: Hub Estratégico 2026.
- Artes: SOP no Drive empresa e ARTES PORTFOLIO.
- Forma verificada: o JSON e o HTML que o `deliver` aceitar.

## Quando não inventar

Escreva só relações que a fonte confirma ou que este contrato pede explicitamente como alvo. Hermes permanece em modo spec: pode aparecer isolada, com a marca de spec, e sem aresta de execução. Conector em `needsAuth` ou `error` não vira dependência desenhada como ativa.

Se faltar dono, região, gate ou caminho, deixe o fato de fora. Não ligue o perfil `deployment-ownership` para completar lacuna. Use `[A CONFIRMAR]` no texto de apoio, nunca invente dado.

## Como entregar

1. Escolha o tipo e copie a forma de um exemplo em `archify/examples/`, com ids e texto novos.
2. Workflow novo usa `schema_version: 2`. Os outros tipos usam `schema_version: 1`.
3. Defina `meta.quality_profile` como `showcase`.
4. Valide e só então entregue:

```bash
node archify/bin/archify.mjs validate <tipo> <arquivo.json> --quality showcase --json
node archify/bin/archify.mjs deliver <tipo> <arquivo.json> <saida.html> --quality showcase --json
```

5. Uma entrega com saída diferente de zero não é sucesso. O artefato anterior permanece.
6. Devolva os caminhos exatos do JSON e do HTML. O link do artefato vai no handoff ou no RADAR do hub; o chat não vira arquivo canônico.
7. Não regrave o HTML à mão.

## Roteamento

Pedido do Kairo entra no Kalainne Central. Em 30/11/2026 os 8 agentes já foram renomeados no app e receberam as personas v3.1: Kalainne Central, Guardiã da Marca, Operações, Studio Visual, Marketing, Vendas B2B, Atendimento e Engenharia. Os 13 agentes a arquivar ainda não foram arquivados. O Central escolhe um dono entre os 8 que ficam. Se a saída toca marca, a Guardiã da Marca emite parecer. O fluxo é autor, Guardiã, Kairo, só então publicar. Publicação, gasto, merge, deploy, DNS e mensagem externa esperam aprovação humana e saem como rascunho com o selo `[EXEMPLO — precisa OK Kairo] APROVAR` até lá.

Decisões de 30/11/2026: o PR #29 de kalainne-professional-sites foi mesclado; site-kalainne está congelado como legado; o app de salão principal é kalainne-salao-inteligente-app; Git tem precedência para marca e produto e o hub é o painel de estado e do PMO; loja e portal B2B hoje são o Instagram e o WhatsApp (decisão do Kairo, 05/12/2026), porque a Nuvemshop saiu do plano do site em 29/10/2026.

Ofertas: só bonificação, sem desconto. Exceção no B2B só com OK escrito do Kairo, caso a caso.

Cursor local e Cursor Cloud chamam este mesmo CLI. O modelo pode ser outro; o recibo do CLI é a aceitação do mapa.

## Mapas já aceitos (fontes a atualizar)

- `integrations/kalainne/sources/ecossistema.architecture.json`
- `integrations/kalainne/sources/roteamento.workflow.json`
- `integrations/kalainne/sources/conhecimento.dataflow.json`

Atualize esses arquivos quando a fonte no hub ou as decisões do Kairo mudarem. Depois de alterar o JSON, rode `validate` e `deliver`. Não regrave o HTML à mão.
