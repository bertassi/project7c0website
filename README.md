# Project 7C0 Website

Este é o site do projeto **7C0**. É um site estático, feito só com HTML, CSS e JavaScript, com páginas institucionais, imagens locais e os arquivos gráficos originais para edição.

O estado do trabalho e as pendências ficam em [control/STATUS.md](control/STATUS.md).

## Como executar

Você precisa de um navegador. Para servir o site por um servidor local, precisa também do Python 3.7 ou mais novo.

O jeito mais rápido é abrir [src/index.html](src/index.html) direto no navegador. Se preferir um servidor local, rode este comando na raiz do repositório:

```bash
python3 -m http.server 8000 --directory src
```

Depois acesse `http://localhost:8000/`. Em outro servidor estático, basta apontar a raiz pública para `src/`.

O site não tem backend, etapa de build nem dependências JavaScript externas.

## O que há no site

O site tem quatro páginas, todas em `src/`:

| Arquivo | O que mostra |
| --- | --- |
| [src/index.html](src/index.html) | Página inicial. |
| [src/about.html](src/about.html) | Sobre o projeto. |
| [src/team.html](src/team.html) | A equipe. |
| [src/source.html](src/source.html) | Como usar o código-fonte e um formulário de contato. |

A página de código-fonte ainda está em construção. Suas três seções (APIs do Twitter, código Python e código no GitHub) dizem apenas "Em breve.". O formulário de contato também não funciona: o JavaScript local ([src/js/scripts.js](src/js/scripts.js)) mostra um aviso de funcionalidade futura ao clicar em qualquer campo ou botão, e o formulário não tem `action` (o envio, via `getaquote.php`, ainda não foi implementado).

O resto de `src/` guarda os recursos de apoio:

| Caminho | Função |
| --- | --- |
| [src/css/style.css](src/css/style.css) | Estilos e regras para telas menores. |
| [src/img/](src/img/) | Imagens e ícone da interface. `0.png`, `7.png`, `c.png`, `binary.png` e `eye_400x400.png` ficaram de 2019 e não são usadas pelas páginas. |
| [src/resources/](src/resources/) | Originais gráficos `.cdr`. Para editá-los, você precisa de um programa que abra esse formato. |

Na raiz, `control/` guarda o controle do projeto (tarefas, verificações e débitos técnicos), e `AGENTS.md` e `CLAUDE.md` trazem instruções para agentes de IA. O `LICENSE` fica na raiz para que as plataformas de hospedagem reconheçam a licença.

## Licença

GNU General Public License v3.0. Consulte [LICENSE](LICENSE).
