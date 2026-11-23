# Status

## Tarefas abertas

| id | título | estado | depende de | indispensável | evidência |
|---|---|---|---|---|---|
| T-001 | Substituir textos demonstrativos por conteúdo final (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-002 | Implementar ou remover formulários sem backend (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-003 | Otimizar imagens para publicação (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-004 | Documentar objetivo e contexto do projeto 7C0 (origem: README em ea7d8eb, Pendências) | TODO | | | |
| T-005 | Avaliar publicação via GitHub Pages e documentar a forma de publicação escolhida (origem: README em ea7d8eb, Pendências e Limitações Conhecidas) | TODO | | | |

## Verificações pendentes

- Validar a marcação HTML das quatro páginas; a checagem estática parcial não substitui validação completa — fonte: README em ea7d8eb, Pendências; [páginas em src/](../src/).
- Validar responsividade em diferentes tamanhos de tela — fonte: README em ea7d8eb, Pendências; [style.css, seção Media Queries](../src/css/style.css).
- Revisar acessibilidade, incluindo navegação por teclado e uso com leitor de tela — fonte: README em ea7d8eb, Pendências; [páginas em src/](../src/).

## Débitos técnicos

- Conteúdo demonstrativo: `Lorem ipsum` em index.html, about.html e team.html; seções com `Em breve.` em source.html; a substituição está em T-001 — fonte: [index.html, seção boxes](../src/index.html), [about.html, seção main](../src/about.html), [team.html, seção main](../src/team.html), [source.html, lista services](../src/source.html).
- Formulários apontam para arquivos ausentes: `process.php` em index.html, about.html e team.html; `getaquote.php` em source.html; a newsletter de source.html tem `<form>` sem `action` (destino PHP comentado). O formulário de contato fecha antes dos campos e tem um segundo fechamento sem abertura; tratar em T-002 — fonte: [index.html, newsletter](../src/index.html), [about.html, newsletter](../src/about.html), [team.html, newsletter](../src/team.html), [source.html, sidebar](../src/source.html); inventário de src/ sem arquivos PHP.
- As quatro páginas usam o elemento `spam` no cabeçalho em lugar de `span` — fonte: [index.html:16](../src/index.html), [about.html:16](../src/about.html), [team.html:16](../src/team.html), [source.html:17](../src/source.html).
- As quatro páginas não declaram o idioma em `html`; as imagens de index.html não têm `alt`; campos de newsletter não têm rótulos associados e os rótulos do contato em source.html não estão associados aos campos — fonte: [index.html](../src/index.html), [about.html](../src/about.html), [team.html](../src/team.html), [source.html](../src/source.html).
