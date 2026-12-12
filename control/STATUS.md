# Status

## Tarefas abertas

| id | título | estado | depende de | indispensável | evidência |
|---|---|---|---|---|---|
| T-002 | Implementar ou remover formulários sem backend (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-003 | Otimizar imagens para publicação (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-004 | Documentar objetivo e contexto do projeto 7C0 (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-005 | Avaliar publicação via GitHub Pages e documentar a forma de publicação escolhida (origem: README em ea7d8eb, Pendências e Limitações Conhecidas) | TODO | | | |

## Verificações pendentes

- Testar com um leitor de tela real (NVDA ou Narrador). Teclado, ordem do foco, nomes dos campos, títulos e áreas da página já foram conferidos em 12/12/2026 pela árvore de acessibilidade do Chrome (Playwright) — fonte: [páginas em src/](../src/).

## Débitos técnicos

- Formulários sem backend: as newsletters das quatro páginas e o contato de source.html não enviam nada; ao enviar, mostram o aviso "Esta funcionalidade será implementada em breve." (scripts.js) sem recarregar a página. Em source.html o aviso também aparece ao clicar nos campos, como em 2019. Implementar ou remover em T-002 — fonte: [index.html, newsletter](../src/index.html), [about.html, newsletter](../src/about.html), [team.html, newsletter](../src/team.html), [source.html, sidebar](../src/source.html), [scripts.js](../src/js/scripts.js).
