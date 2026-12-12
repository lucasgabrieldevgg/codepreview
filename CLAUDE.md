# CodePreview

Cole seu HTML e veja o site, ou carregue a pasta do projeto e veja renderizado com a estrutura real (`css/`, `js/`, `img/` e caminhos relativos), como no site publicado.
Um mini servidor estático dentro do navegador (Service Worker + Cache API, em `sw.js`) serve os arquivos nos caminhos certos; identidade âmbar fósforo com JetBrains Mono.
Rodar/testar: `npm install && npm test` (45 checks com jsdom, sem rede).

# Regras de design
- Nada de gradiente roxo/azul genérico; use cores sólidas com contraste de verdade.
- Nada de fonte padrão sem graça; escolha uma fonte com personalidade pros títulos.
- Nada de hero centralizado com título genérico; layout assimétrico, texto à esquerda.
- Nada de emoji como ícone; use formas, linhas ou SVG simples.
- Nada de cards todos iguais em fileira; varie tamanhos e espaçamentos.
