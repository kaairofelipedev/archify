# Estrutura do Claude para a KALAINNE® (mapas verificados)

Camada própria e exclusiva do Claude. Documenta, com rastro de fonte, como o Claude organiza projetos, repositórios, caminhos, fluxos e backups. **Não é fonte de verdade** e não guarda dado: em conflito valem o master de marca, o índice mestre e o `CAMINHOS_CANONICOS.md`, nessa ordem.

Material do Antigravity (agy) e de outras ferramentas externas entra só como referência ou exemplo. Nada daqui clona fluxo, script ou configuração do agy.

## Padrões
- **Formato:** o JSON em `sources/` é a fonte. O HTML em `artifacts/` só nasce de `deliver`; nunca editar à mão.
- **Tamanho:** no máximo 12 nós no caminho principal; detalhe vai em cards.
- **Gate:** `validate` e `deliver` com `--quality showcase`. Saída diferente de zero não é entrega.
- **Sem dado volátil:** nenhuma contagem, versão, preço ou identificador de conta nos mapas (Regra G4). O número vive na fonte.
- **Travas:** nada apagado; backup só no Drive e nunca dentro de `D:\Projects`; pastas de ferramenta externa só leitura; dado não confirmado vira `[A CONFIRMAR]`. Notion e Nuvemshop não entram.

## Mapas desta etapa
| Mapa | Fonte | Responde |
|---|---|---|
| Fontes de verdade e repos | `sources/fontes-e-repos.architecture.json` | Quem vale em conflito, qual repo faz o quê, onde ficam os gates |
| Armazenamento e backup | `sources/armazenamento.dataflow.json` | Onde o trabalho vive e para onde vai cada backup (Regras 17, 22, 23) |

Próximas etapas (uma por vez, cada uma em PR próprio): fluxo de entrega (validador, PR, plugin pela Regra 24) e fronteira das ferramentas externas; depois modelos de handoff e automações.

## Comandos
```bash
node archify/bin/archify.mjs validate <tipo> integrations/claude/sources/<arquivo>.json --quality showcase --json
node archify/bin/archify.mjs deliver  <tipo> integrations/claude/sources/<arquivo>.json integrations/claude/artifacts/<arquivo>.html --quality showcase --json
node --test integrations/claude/test/*.test.mjs
```
