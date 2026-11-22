# Project 7C0 Website

Site estático em HTML, CSS e JavaScript para o projeto **7C0**, com páginas institucionais, imagens locais e recursos gráficos editáveis.

[Estado do trabalho e pendências](control/STATUS.md).

## Como executar

Abra [src/index.html](src/index.html) no navegador ou, na raiz do repositório, execute com Python 3:

```bash
python3 -m http.server 8000 --directory src
```

Acesse `http://localhost:8000/`. Configure qualquer servidor estático para servir `src/` como raiz pública.

O site não usa backend, etapa de build ou dependências JavaScript externas. O JavaScript local exibe um aviso nos campos e botões da página de código-fonte.

## Estrutura

```text
project7c0website/
|-- README.md
|-- AGENTS.md
|-- CLAUDE.md
|-- LICENSE
|-- control/
|   `-- STATUS.md
`-- src/
    |-- index.html
    |-- about.html
    |-- team.html
    |-- source.html
    |-- css/style.css
    |-- js/scripts.js
    |-- img/
    `-- resources/
```

| Arquivo | Função |
| --- | --- |
| [src/index.html](src/index.html) | Página inicial. |
| [src/about.html](src/about.html) | Página sobre o projeto. |
| [src/team.html](src/team.html) | Página da equipe. |
| [src/source.html](src/source.html) | Página de código-fonte e contato. |
| [src/css/style.css](src/css/style.css) | Estilos e regras para telas menores. |
| [src/js/scripts.js](src/js/scripts.js) | Aviso de funcionalidade futura. |
| [src/img/](src/img/) | Imagens e ícone usados na interface. |
| [src/resources/](src/resources/) | Originais gráficos `.cdr`; a edição requer ferramenta compatível com esse formato. |
| [control/STATUS.md](control/STATUS.md) | Tarefas, verificações e débitos técnicos. |

`LICENSE` permanece na raiz para identificação da licença por ferramentas de hospedagem do repositório. As demais pastas seguem os papéis do padrão R8.

## Licença

GNU General Public License v3.0. Consulte [LICENSE](LICENSE).
