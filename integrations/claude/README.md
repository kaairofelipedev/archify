# Estrutura do Claude para a KALAINNE® (mapas verificados)

Camada própria e exclusiva do Claude. Documenta, com rastro de fonte, como o Claude organiza projetos, repositórios, caminhos, fluxos e backups. **Não é fonte de verdade** e não guarda dado: em conflito valem o master de marca, o índice mestre e o `CAMINHOS_CANONICOS.md`, nessa ordem.

Material do Antigravity (agy) e de outras ferramentas externas entra só como referência ou exemplo. Nada daqui clona fluxo, script ou configuração do agy.

## Padrões
- **Formato:** o JSON em `sources/` é a fonte. O HTML em `artifacts/` só nasce de `deliver`; nunca editar à mão.
- **Tamanho:** no máximo 12 nós no caminho principal; detalhe vai em cards.
- **Gate:** `validate` e `deliver` com `--quality showcase`. Saída diferente de zero não é entrega.
- **Sem dado volátil:** nenhuma contagem, versão, preço ou identificador de conta nos mapas (Regra G4). O número vive na fonte.
- **Travas:** nada apagado; backup só no Drive e nunca dentro de `D:\Projects`; pastas de ferramenta externa só leitura; dado não confirmado vira `[A CONFIRMAR]`. Notion e Nuvemshop não entram.

## Mapas
| Mapa | Tipo | Responde |
|---|---|---|
| `fontes-e-repos` | architecture | Quem vale em conflito, onde ficam os gates |
| `repos-ecossistema` | architecture | Papel de cada repo e como se relacionam |
| `nuvem-e-pc` | architecture | O que a sessão na nuvem vê e o que só existe no PC |
| `fronteira-ferramentas` | architecture | Regra 19: ferramentas externas só leitura, insumo por cópia |
| `site-oficial` | architecture | Stack do site e travas de publicação |
| `automacao-integracoes` | architecture | n8n, canais, cobrança e limites comerciais |
| `armazenamento` | dataflow | Onde o trabalho vive e para onde vai cada backup (Regras 17, 22, 23) |
| `handoff-memoria` | dataflow | O que vira memória, arquivo, log e handoff |
| `imagem-video` | dataflow | Insumo, prompt, geração, gate e entrega de arte |
| `entrega` | workflow | Do pedido ao PR em rascunho |
| `decisao` | workflow | Técnica executa; negócio e irreversível vão ao Kairo |
| `plugin-regra24` | workflow | Da skill ao instalador (Regra 24) |
| `indice-mestre` | workflow | Escrita segura no índice (Regras 18 e 20) |
| `execucoes-locais` | workflow | Do diagnóstico ao registro no PC: simula primeiro, backup com prova, plugin pela Regra 24 |

Cada mapa tem 2 a 3 visões (`views`) para ler por partes. Quando uma fonte mudar, editar o JSON, rodar `validate` e `deliver`, e conferir o diff do HTML.

Pendências que dependem do PC ou do Kairo ficam marcadas `[A CONFIRMAR]` dentro dos mapas. Confirmado pelo Kairo em 05/12/2026: Hermes entra; OpenClaw fica fora por enquanto; a loja e o portal B2B são hoje o Instagram e o WhatsApp.

## Modelos
Arquivos para copiar e preencher em `modelos/` (handoff, pedido ao Kairo, PR em rascunho, linha do log, nota de memória, padrão de caminhos). Índice em `modelos/README.md`.

## Comandos
```bash
node archify/bin/archify.mjs validate <tipo> integrations/claude/sources/<arquivo>.json --quality showcase --json
node archify/bin/archify.mjs deliver  <tipo> integrations/claude/sources/<arquivo>.json integrations/claude/artifacts/<arquivo>.html --quality showcase --json
node --test integrations/claude/test/*.test.mjs
```
