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
- Validar responsividade em diferentes tamanhos de tela. Já medido em 11/12/2026 (Chrome headless, sem aparelho real): Home a 375, 1024 e 1280 px; Código-Fonte, Sobre e Equipe a 375, 768, 1024 e 1280 px, sem corte nem rolagem horizontal; área do olho da Home medida em 9 larguras de 375 a 1920 px e conferida por captura a 320 px. Home inteira a 768 px e as 4 páginas a 1920 px também foram medidas, sem rolagem horizontal; as caixas da Home foram medidas de 800 a 2200 px. As 4 páginas a 2400, 2560, 3440 e 3840 px também foram medidas, sem rolagem horizontal. Falta: aparelho real — fonte: [style.css, seção Media Queries](../src/css/style.css).
- Revisar acessibilidade, incluindo navegação por teclado e uso com leitor de tela — fonte: README em ea7d8eb, Pendências; [páginas em src/](../src/).

## Débitos técnicos

- Conteúdo demonstrativo: `Lorem ipsum` em index.html, about.html e team.html; seções com `Em breve.` em source.html; a substituição está em T-001 — fonte: [index.html, seção boxes](../src/index.html), [about.html, seção main](../src/about.html), [team.html, seção main](../src/team.html), [source.html, lista services](../src/source.html).
- Formulários sem backend: as newsletters das quatro páginas e o contato de source.html não enviam nada; ao enviar, mostram o aviso "Esta funcionalidade será implementada em breve." (scripts.js) sem recarregar a página. Em source.html o aviso também aparece ao clicar nos campos, como em 2019. Implementar ou remover em T-002 — fonte: [index.html, newsletter](../src/index.html), [about.html, newsletter](../src/about.html), [team.html, newsletter](../src/team.html), [source.html, sidebar](../src/source.html), [scripts.js](../src/js/scripts.js).
