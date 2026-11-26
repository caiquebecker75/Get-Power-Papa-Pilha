# GetPower × 75LAB · Coletor de pilhas

Apresentação comercial da 75LAB para a GetPower: três opções de coletor de pilhas usadas para o ponto de venda (tubo com testeira, pilha gigante e toca de balcão), com o mockup de cada peça e, no clique seguinte, o esboço de construção.

Publicada pelo GitHub Pages a partir da branch `main` (o endereço diferencia maiúsculas de minúsculas): https://projetos.75lab.com.br/Get-Power-Papa-Pilha/

## Telas (7)

1 Capa · 2 O desafio (objetivos, referência da cliente e CONAMA 401/2008) · 3 Três formatos, um princípio · 4 Opção 1 · Tubo com testeira · 5 Opção 2 · Pilha gigante · 6 Opção 3 · Toca do esquilo · 7 Comparativo e próximo passo.

As telas 4 a 6 têm dois passos: **Mockup** (render, ficha e destaque) e **Construção** (vista frontal cotada, detalhe e planificação, com as peças numeradas). As medidas vêm do executivo técnico das três opções.

## Navegação

← → ou espaço avançam (nas opções, o primeiro clique mostra a construção) · clique nas bordas ou nas setas · **M** índice · **N** roteiro de fala · **F** tela cheia · clique em fotos e pranchas para ampliar.
No celular, as telas viram uma página de rolagem. QA: `?static` (sem animação), `?desktop` (força o palco no celular).

## Estrutura

- `index.html`: as telas (`section.slide`, com `data-cap`, `data-title` e `data-passos`).
- `assets/deck.css`: palco 1600 × 900 escalado à janela, linguagem do KV GetPower e versão celular.
- `assets/deck.js`: navegação, passos, índice, roteiro e zoom (mesmo modelo do projeto Tirol).
- `assets/img/`: renders das três opções, mascote recortado do KV, referência enviada e logotipo 75LAB.

HTML, CSS e JS puros, sem build. Renders são ilustrativos; capacidades e tempos de montagem são estimativas a validar no protótipo.
