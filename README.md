# Project 7C0 Website

Site estático em HTML, CSS e JavaScript para o projeto **7C0**, com páginas institucionais, imagens locais e recursos gráficos preservados.

## Status

Estado atual: **funcional como site estático**.

O projeto possui:

- página inicial;
- página “Sobre”;
- página de equipe;
- página de código-fonte ou recursos;
- CSS e JavaScript locais;
- imagens e arquivos gráficos de apoio;
- licença GPLv3.

Não há backend, build, testes automatizados ou dependências externas obrigatórias.

O site ainda contém conteúdo demonstrativo e pontos de marcação HTML que precisam ser revisados antes de publicação.

## Como Executar

Abra diretamente o arquivo:

```text
index.html
```

Também é possível rodar um servidor estático na raiz do projeto:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000/
```

## Estrutura

```text
project7c0website/
|-- index.html
|-- about.html
|-- team.html
|-- source.html
|-- css/
|   `-- style.css
|-- js/
|   `-- scripts.js
|-- img/
|-- resources/
|-- LICENSE
`-- README.md
```

## Arquivos Principais

| Arquivo | Função |
| --- | --- |
| `index.html` | Página inicial. |
| `about.html` | Página sobre o projeto. |
| `team.html` | Página da equipe. |
| `source.html` | Página relacionada ao código-fonte ou recursos. |
| `css/style.css` | Estilos do site. |
| `js/scripts.js` | JavaScript local do site. |
| `img/` | Imagens usadas na interface. |
| `resources/` | Recursos gráficos originais preservados. |

## Tecnologias

- HTML;
- CSS3;
- JavaScript;
- imagens locais;
- assets gráficos editáveis em `resources/`.

## Limitações Conhecidas

- O site é estático.
- Há blocos `Lorem ipsum` em páginas do site.
- Há formulários que apontam para `process.php` e `getaquote.php`, arquivos que não fazem parte do repositório.
- Há marcação HTML a revisar em `source.html`, especialmente formulários.
- Há fechamento de link a revisar em `team.html`.
- Não há testes automatizados.
- Não há documentação detalhada sobre publicação.
- Os arquivos `.cdr` em `resources/` dependem de ferramenta compatível para edição.

## Pendências

- Substituir textos demonstrativos por conteúdo final.
- Implementar ou remover formulários sem backend.
- Validar a marcação HTML das quatro páginas.
- Validar responsividade.
- Revisar acessibilidade.
- Otimizar imagens para publicação.
- Documentar objetivo e contexto do projeto 7C0.
- Avaliar publicação via GitHub Pages.

## Licença

Este projeto está licenciado sob a GNU General Public License v3.0. Consulte `LICENSE`.
