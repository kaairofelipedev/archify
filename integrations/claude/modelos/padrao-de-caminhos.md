# Padrão de caminhos do Claude

Resumo: um canônico por repo, saídas em subpasta nomeada, backup só no Drive. Em conflito valem `CAMINHOS_CANONICOS.md` e o master.

| O quê | Onde |
|---|---|
| Código e clones de trabalho | `D:\Projects\<repo>` (único canônico) |
| Código na nuvem | clone git da sessão; branch `claude/` do ambiente |
| Saídas que o Kairo vai reabrir | `/mnt/project-files/<assunto>/` (nuvem) ou pasta nomeada em `D:\` (PC) |
| Nomes de arquivo | `<TIPO>_<assunto>_<AAAA-MM-DD>.<ext>`; versão no cabeçalho, nunca no nome de ponteiro |
| Backup novo do Claude | `...\22-08\Backups Unificados\` (Regra 23) |
| Backup de outros projetos e do desktop | `...\22-08\Backups - D\` (Regra 23) |
| Espelho do acervo | `...\22-08\Projects Claude - NOVO\`: secundário, só leitura |
| Ferramentas externas | só leitura (Regra 19); insumo entra por cópia, com a origem anotada |

## Nunca
- Backup ou arquivo dentro de `D:\Projects\` (Regra 17).
- Pasta de backup como fonte (Regra 22).
- Segredo, `.env`, `.git` ou mídia pesada no Git ou no Drive de entrega.
- Apagar: tudo é copiado, com SHA-256 e CSV reversível.

## Por repo
| Repo | Entrega típica | Gate |
|---|---|---|
| central-kalainne-hub | geradores, validador, gestão, guias | testes `pytest` e job `verificar` |
| kalainne-plugin | skills e instalador | Regra 24 (build no PC) |
| kalainne-professional-sites | site e master | só publicar da cópia canônica e com pedido |
| kalainne-estudio-visual e kalainne-image-gen | imagem, vídeo e prompts | validador e Central de Prompts |
| archify | mapas em `integrations/claude/` | `validate`, `deliver` e `node --test` |
