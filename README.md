# Project 7C0 Website

Este é um site de exemplo para o projeto **7C0**, baseado no [Acme Web Design](https://github.com/bertassi/acmewebsite). É um site estático, feito com HTML, CSS e JavaScript, com páginas institucionais, imagens locais e arquivos gráficos originais para edição.

O HTML organiza o conteúdo, o CSS controla a apresentação e o JavaScript cuida das interações demonstrativas. O layout se adapta a telas menores, e os arquivos incluem comentários sobre suas principais partes.

O estado do trabalho e as pendências ficam em [control/STATUS.md](control/STATUS.md).

## Veja o site

**Computador**

![Página inicial do Projeto 7C0 em uma tela de computador](src/img/screenshots/desktop.png)

**Celular**

<img src="src/img/screenshots/celular.png" alt="Página inicial do Projeto 7C0 em uma tela de celular" width="300">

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

A página de código-fonte descreve as três partes técnicas do projeto: as APIs do Twitter, o código Python e o código no GitHub. Os formulários de newsletter e de contato são demonstrações: validam os campos e mostram uma confirmação local, sem enviar ou armazenar dados. Os e-mails devem ter um domínio com ponto, como `nome@exemplo.com`; a validação não confirma que o endereço existe. Sem JavaScript, os botões permanecem desabilitados.

Para estudar ou adaptar o site, comece pelo HTML de uma página, experimente os estilos em `src/css/style.css` e consulte `src/js/scripts.js` para entender a simulação. Se precisar de envios reais, implemente uma integração apropriada e revise a validação no servidor.

O resto de `src/` guarda os recursos de apoio:

| Caminho | Função |
| --- | --- |
| [src/css/style.css](src/css/style.css) | Estilos e regras para telas menores. |
| [src/img/](src/img/) | Imagens e ícone da interface. `0.png`, `7.png`, `c.png`, `binary.png` e `eye_400x400.png` ficaram de 2019 e não são usadas pelas páginas. |
| [src/resources/](src/resources/) | Originais gráficos `.cdr`. Para editá-los, você precisa de um programa que abra esse formato. |

Na raiz, `control/` guarda o controle do projeto (tarefas, verificações e débitos técnicos), e `AGENTS.md` e `CLAUDE.md` trazem instruções para agentes de IA. O `LICENSE` fica na raiz para que as plataformas de hospedagem reconheçam a licença.

## Licença

GNU General Public License v3.0. Consulte [LICENSE](LICENSE).
