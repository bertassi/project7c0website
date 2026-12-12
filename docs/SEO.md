# Guia de SEO para adaptar o site

Este documento explica o que já existe neste exemplo de site do Projeto 7C0 e o que avaliar ao adaptá-lo ou publicá-lo. SEO é o trabalho de tornar o conteúdo útil e compreensível para pessoas e mecanismos de busca. Nenhuma alteração garante indexação, posição ou texto específico nos resultados.

## Como uma página chega à busca

```mermaid
flowchart TD
    A[Você publica uma página acessível] --> B[Um buscador descobre a URL]
    B --> C[O buscador acessa e interpreta o conteúdo]
    C --> D{A página pode ser indexada?}
    D -->|Sim| E[Pode entrar no índice]
    D -->|Não| F[Investigue bloqueios ou erros]
    E --> G[Pode aparecer em buscas relevantes]
```

Descoberta, rastreamento e indexação são etapas diferentes; a presença de uma página no índice não garante sua exibição para determinada busca.

## O que já existe neste projeto

| Elemento | Onde encontrar | Como ajuda |
| --- | --- | --- |
| Título de página | `<title>` no `<head>` das quatro páginas em `src/` | Identifica cada página; pode influenciar o título do resultado. |
| Descrição | `<meta name="description">` em cada página | Resume o conteúdo; pode ser usada no trecho exibido na busca. |
| Idioma | `<html lang="pt-BR">` | Identifica o idioma para navegadores e tecnologias assistivas. |
| Conteúdo e títulos visíveis | `<main>`, `<h1>`, `<h2>` e texto nas páginas | Organizam o assunto para visitantes e ajudam a interpretar o conteúdo. |
| Links internos | `<nav>` e links em `src/*.html` | Permitem navegar e ajudam na descoberta das páginas. |
| Imagens decorativas | `alt=""` nas imagens de `src/index.html` | Evita repetir para leitores de tela informação já presente no texto. |
| Responsividade | `src/css/style.css` e `<meta name="viewport">` | Adapta a apresentação a telas diferentes. |

Esses elementos têm também funções de usabilidade e acessibilidade. O idioma declarado não determina sozinho o idioma que um buscador atribui à página. Este site apresenta conteúdo histórico sobre uma iniciativa real; confira e atualize as informações antes de reutilizá-las.

As páginas também contêm `<meta name="keywords">`, uma marcação legada. O Google não a utiliza para determinar o posicionamento; concentre o trabalho no conteúdo e em títulos e descrições úteis.

## Anatomia de uma página

```mermaid
flowchart TD
    A[Arquivo HTML] --> B[head: metadados]
    B --> C[title: identifica a página]
    C --> D[description: resume o conteúdo]
    D --> E[body: conteúdo que as pessoas veem]
    E --> F[Títulos, textos, imagens e links]
```

Por exemplo, em [`src/about.html`](../src/about.html), o título identifica a página sobre o projeto e a descrição resume seu assunto. O buscador pode gerar outro título ou trecho a partir do conteúdo da página: as tags não controlam integralmente o resultado.

## Ao criar seu próprio site

1. **Defina público e conteúdo.** Explique o que você oferece, para quem e como obter mais informações. Confira as informações históricas e as atualize de acordo com a finalidade do site.
2. **Adapte cada página.** Escreva um `<title>` distinto e uma descrição fiel ao conteúdo. Não repita palavras apenas para tentar melhorar a posição.
3. **Organize o texto.** Use títulos e subtítulos claros, na ordem que faça sentido para o leitor. Mantenha links internos descritivos e funcionais.
4. **Revise as imagens.** Quando uma imagem transmitir informação relevante, descreva-a no `alt`; imagens puramente decorativas podem usar `alt=""`. Não encha o texto alternativo de palavras-chave.
5. **Teste a experiência.** Confira navegação, legibilidade, carregamento e adaptação em telas diferentes, além de revisar a acessibilidade.
6. **Publique e acompanhe.** Após escolher o domínio e publicar, verifique se páginas importantes estão acessíveis aos buscadores. Ferramentas como o Google Search Console ajudam a acompanhar a indexação e diagnosticar problemas.

## Depois de escolher um domínio

```mermaid
flowchart TD
    A[Escolher domínio e publicar] --> B[Verificar URLs e links]
    B --> C[Revisar acesso de buscadores]
    C --> D[Avaliar URL canônica e sitemap]
    D --> E[Acompanhar indexação e corrigir problemas]
```

- **URL canônica:** se houver URLs duplicadas ou muito semelhantes, avalie indicar a versão preferida com `rel="canonical"` e use URLs absolutas reais. Não copie um domínio fictício para produção.
- **Sitemap:** um arquivo com URLs relevantes pode ajudar na descoberta, mas não garante rastreamento ou indexação. Um site pequeno e bem interligado pode funcionar sem ele.
- **Robots e indexação:** confira as regras da hospedagem, `robots.txt` e eventuais diretivas `noindex`. Bloquear o rastreamento no `robots.txt` não é uma forma confiável de manter uma URL fora do índice.
- **Dados estruturados:** considere-os somente quando descreverem conteúdo real e visível e seguirem as regras aplicáveis. Não garantem resultados especiais.
- **Compartilhamento social:** metadados Open Graph podem melhorar prévias em redes sociais; não são uma garantia de melhor posicionamento em buscadores.

O projeto não fornece domínio de produção, canonical, sitemap, dados estruturados nem configuração de Search Console. Esses recursos dependem do site e da hospedagem escolhidos.

## Referências

- [Guia inicial de SEO do Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br)
- [Títulos nos resultados de pesquisa](https://developers.google.com/search/docs/appearance/title-link?hl=pt-br)
- [Boas práticas para imagens](https://developers.google.com/search/docs/appearance/google-images?hl=pt-br)
- [URLs canônicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=pt-br)
- [Introdução a sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview?hl=pt-br)
- [Introdução ao robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=pt-br)
