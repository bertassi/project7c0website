# Project 7C0 Website

Site estático responsivo em HTML, CSS e JavaScript para o Projeto 7C0.

## Sobre o projeto

O site possui quatro páginas:

- `index.html`: página inicial;
- `about.html`: página Sobre;
- `team.html`: página Equipe;
- `source.html`: página Código-Fonte.

O layout usa imagens em `img/`, estilos em `css/style.css` e um script auxiliar em `js/scripts.js`.

## Tecnologias

- HTML;
- CSS3;
- JavaScript;
- assets de imagem e arquivos-fonte gráficos em `resources/`.

## Como executar

Nenhuma instalação ou build é necessária.

Abra `index.html` diretamente no navegador.

Opcionalmente, use um servidor local:

```bash
python -m http.server 8000
```

Depois acesse [http://localhost:8000](http://localhost:8000).

## Estrutura do projeto

```text
project7c0website/
|-- css/
|   `-- style.css
|-- img/             # Imagens e favicon
|-- js/
|   `-- scripts.js
|-- resources/       # Arquivos gráficos editáveis
|-- about.html
|-- index.html
|-- source.html
|-- team.html
`-- README.md
```

## Estado atual

O site está estruturado como front-end estático. Há conteúdo demonstrativo em algumas páginas, incluindo blocos `Lorem ipsum`, e formulários que apontam para `process.php` e `getaquote.php`; esses arquivos não fazem parte do repositório.

Também há pontos de marcação HTML que devem ser revisados antes de publicação, especialmente formulários em `source.html` e fechamento de link em `team.html`.

## Próximos passos sugeridos

- Substituir textos demonstrativos por conteúdo final;
- implementar ou remover os formulários sem back-end;
- validar a marcação HTML das quatro páginas;
- revisar acessibilidade de imagens e navegação;
- otimizar imagens para publicação;
- publicar uma demonstração com GitHub Pages.

## Licença

Este projeto está licenciado sob a GNU General Public License v3.0 (GPLv3). Consulte `LICENSE` para os termos completos.
