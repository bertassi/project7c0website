# Project 7C0 Website

Um site institucional de exemplo para o **[Projeto 7C0](https://projeto7c0.com.br/)**, baseado no [Acme Web Design](https://github.com/bertassi/acmewebsite). O projeto demonstra como estruturar e estilizar um site responsivo simples e serve como ponto de partida para estudos e novos projetos.

As páginas apresentam informações históricas sobre uma iniciativa real. Confira e atualize esse conteúdo antes de reutilizá-lo; os formulários apenas simulam uma interação.

## Origem e colaboração

O Projeto 7C0 foi idealizado por [Lucas Lago](https://github.com/lagolucas), seu principal mantenedor. Colaborei no início da iniciativa, criando uma primeira versão do site, que foi modificada ao longo do tempo.

O conteúdo apresentado neste repositório inclui informações mais recentes sobre o projeto. Ele não pretende reproduzir exatamente as informações ou o site como eram na época de sua concepção.

O Projeto 7C0 reúne iniciativas de tecnologia aberta voltadas ao interesse público, à transparência e ao combate à desinformação. Uma de suas iniciativas arquivava publicações de políticos no Twitter e foi encerrada em janeiro de 2023. A página [Sobre](src/about.html) apresenta esse contexto; este repositório contém o site de exemplo, não o sistema de coleta de dados.

## O que há no site

| Página | Conteúdo |
| --- | --- |
| [Home](src/index.html) | Apresentação do projeto e de suas iniciativas. |
| [Sobre](src/about.html) | Contexto e objetivos do Projeto 7C0. |
| [Equipe](src/team.html) | Pessoas e colaborações do projeto. |
| [Código-Fonte](src/source.html) | Informações históricas sobre as tecnologias usadas e formulário de contato. |

As quatro páginas incluem um formulário de newsletter. O layout se adapta a diferentes tamanhos de tela e oferece recursos básicos de acessibilidade, como navegação por teclado, link para pular ao conteúdo e identificação dos campos.

## Tecnologias

O site usa recursos disponíveis no navegador, sem frameworks, dependências ou etapa de compilação:

| Camada | Responsabilidade | Arquivos |
| --- | --- | --- |
| HTML | Conteúdo, estrutura, links e formulários. | [Páginas em `src/`](src/) |
| CSS | Cores, tipografia, espaçamento e layout responsivo. | [style.css](src/css/style.css) |
| JavaScript | Simulação do envio dos formulários. | [scripts.js](src/js/scripts.js) |

Os comentários no código explicam as principais seções e escolhas. A separação entre as camadas facilita experimentar alterações na apresentação sem misturar estilos à estrutura das páginas.

## Como executar

Baixe ou clone o repositório e abra [src/index.html](src/index.html) no navegador. Nenhuma instalação de dependências é necessária.

Se preferir um servidor local e tiver o Python 3 instalado, abra um terminal na raiz do projeto e execute:

```sh
python -m http.server 8000 --directory src
```

Acesse [http://localhost:8000/](http://localhost:8000/). Para encerrar o servidor, pressione `Ctrl+C` no terminal. Em outro servidor estático, configure `src/` como diretório público.

O repositório público é a forma escolhida para disponibilizar este exemplo; não há publicação do site no GitHub Pages configurada como parte do projeto.

## Como funcionam os formulários

Os formulários de newsletter e contato são demonstrações, sem backend ou integração com serviços externos. O navegador valida os campos e o JavaScript mostra uma confirmação simulada. **Nenhuma informação é enviada ou armazenada.**

Os e-mails devem ter uma parte antes do `@` e um domínio com ponto, como `nome@exemplo.com`. Essa validação confere o formato, mas não verifica se o endereço existe. Sem JavaScript, os botões permanecem desabilitados.

## Como estudar e adaptar

1. Comece por [src/index.html](src/index.html) para conhecer a estrutura da página e sua ligação com o CSS e o JavaScript.
2. Experimente mudar cores, espaçamentos ou o layout em [style.css](src/css/style.css) e observe o resultado em diferentes larguras de tela.
3. Compare as páginas para entender como compartilham navegação, rodapé e estilos.
4. Para criar seu próprio site, revise o conteúdo e substitua o que não se aplicar. Se precisar de formulários reais, implemente uma solução de envio apropriada e valide os dados no servidor.

O diretório [src/resources/](src/resources/) contém os arquivos gráficos originais em formato `.cdr`; sua edição exige um programa compatível. Algumas imagens antigas em [src/img/](src/img/) não são utilizadas pelas páginas atuais.

## Documentação

Em [docs/](docs/), o [guia de SEO](docs/SEO.md) apresenta os recursos existentes, diagramas verticais e orientações para adaptar o conteúdo e publicar um site.

## Estrutura do projeto

```text
project7c0website/
├── src/
│   ├── index.html       Página inicial
│   ├── about.html       Sobre o projeto
│   ├── team.html        Equipe
│   ├── source.html      Código-fonte e formulário de contato
│   ├── css/style.css    Estilos e regras responsivas
│   ├── js/scripts.js    Simulação dos formulários
│   ├── img/             Imagens e ícone locais
│   └── resources/       Arquivos gráficos originais em .cdr
├── docs/                Documentação complementar
├── control/             Estado e histórico do projeto
├── AGENTS.md            Instruções para agentes
├── CLAUDE.md            Referência às instruções para agentes
├── LICENSE              Texto da licença
└── README.md            Apresentação e instruções
```

## Estado e licença

O estado e as verificações pendentes estão em [control/STATUS.md](control/STATUS.md). O código é distribuído sob a GNU General Public License v3.0; consulte [LICENSE](LICENSE) antes de reutilizá-lo.
