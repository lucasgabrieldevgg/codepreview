[English](README.md)

# CodePreview

[![ci](https://github.com/lucsdevgg/codepreview/actions/workflows/ci.yml/badge.svg)](https://github.com/lucsdevgg/codepreview/actions/workflows/ci.yml)

**Cole o HTML, veja o site.** Ou carregue a pasta do seu projeto e veja ele renderizado **com estrutura de verdade** — `css/`, `js/`, `img/`, caminhos relativos, tudo como no site real.

## Como usa
1. **Cole** seu HTML na caixa → clique **▶ Ver site** (ou `Ctrl+Enter`) → o site ocupa a tela (roda **direto**, sem servidor interno)
2. **📁 Carregue a pasta** do projeto (ou **arraste** ela pra página) → abre pelo `index.html` com tudo no lugar
3. **🗑️ Limpar site** (fica lá em cima) → zera tudo e volta pro editor (pede 2 cliques, sem susto)

- ✏️ No site aberto, o **✏️ Editar** volta pra caixa sem perder nada
- 💾 Projeto único, **salvo no navegador** — fechou, abriu, continua lá
- 🌐 O **inglês é o original** — o seletor 🌐 no topo muda pra **Português (BR)** e lembra da sua escolha
- 🧹 Pula `node_modules` e `.git` automaticamente · até ~40 MB · arquivos até 8 MB

## Como a pasta renderiza de verdade
Um **mini-servidor dentro do navegador** (Service Worker + Cache API) serve seus arquivos nos caminhos certos — quem resolve `css/estilo.css`, `../img/foto.png`, `fetch()` e módulos ES é o **próprio navegador**, igual ao site publicado. Requer navegador moderno (Chrome/Edge/Firefox no PC). No celular, use a caixa de colar.

Limites honestos: é para sites **estáticos** (html/css/js/imagens/fontes). Projeto com build (npm/React sem `dist` pronto) ou backend não renderiza.

Abra: **https://lucsdevgg.github.io/codepreview/**

## Desenvolvimento

```
npm install && npm test
```

**71 checks** (jsdom, sem rede) em cima do **CP-CORE** (funções puras): mapa de MIME, pular `node_modules`/`.git`, escolha do índice (raiz `index.html` → sub-index mais raso → primeiro `.html`), plano de carga 8 MB/40 MB — mais boot do app com iframe sandbox, a **guarda de i18n** (inglês original, opção pt-BR, zero português visível no modo EN, chaves de dados do projeto preservadas) e a **guarda anti-vibe**: JetBrains Mono de ponta a ponta, zero gradiente com transição (única textura: scanline CRT de degrau duro), zero pulso infinito, zero segredo.

## Identidade — MONITOR DE FÓSFORO ÂMBAR (P3)

Ferramenta de dev veste tipografia de dev: **JetBrains Mono** de ponta a ponta, âmbar sólido (`#ffb02e`) sobre preto quente, sombras duras deslocadas e uma scanline sutil de CRT. Nada de Inter, gradiente ou coisa piscando.

## Licença

MIT — veja [LICENSE](LICENSE).

Feito por [lucsdevgg](https://github.com/lucsdevgg)
