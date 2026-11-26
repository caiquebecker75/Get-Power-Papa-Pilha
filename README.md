# GetPower × 75LAB · Coletor de pilhas

Apresentação comercial da 75 LAB para a GetPower: quatro caminhos de coletor de pilhas usadas para o ponto de venda. A Opção 1 é a nossa proposta, o Papa Pilhas GETPOWER (pilha AA em tamanho de loja, render 3D do MODO, encaixe da testeira e executivo para cotação). As opções 2 a 4 são tubo com testeira, pilha gigante e toca de balcão.

Publicada pelo GitHub Pages a partir da branch `main` (o endereço diferencia maiúsculas de minúsculas): https://projetos.75lab.com.br/Get-Power-Papa-Pilha/

## Telas (8)

1 Capa · 2 O desafio (objetivos, referência da cliente e CONAMA 401/2008) · 3 Quatro caminhos, um princípio · 4 Opção 1 · Papa Pilhas GETPOWER (3 estados: Mockup, Encaixe, Executivo) · 5 Opção 2 · Tubo com testeira · 6 Opção 3 · Pilha gigante · 7 Opção 4 · Toca do esquilo · 8 Comparativo e próximo passo.

A Opção 1 tem o espaço do giro 360 reservado: trocar a `img.m1` por um `<video>` com o mesmo poster quando o vídeo existir. O executivo está em `assets/doc/` e as facas DXF no Drive (pasta EXECUTIVO do GET002).

As telas 4 a 6 têm dois passos: **Mockup** (render, ficha e destaque) e **Construção** (vista frontal cotada, detalhe e planificação, com as peças numeradas). As medidas vêm do executivo técnico das três opções.

## Navegação

← → ou espaço avançam (nas opções, o primeiro clique mostra a construção) · clique nas bordas ou nas setas · **M** índice · **N** roteiro de fala · **F** tela cheia · clique em fotos e pranchas para ampliar.
No celular, as telas viram uma página de rolagem. QA: `?static` (sem animação), `?desktop` (força o palco no celular), `?passo=2` (abre a tela já no estado 2).

## Estrutura

- `index.html`: as telas (`section.slide`, com `data-cap`, `data-title` e `data-passos`).
- `assets/deck.css`: palco 1600 × 900 escalado à janela, linguagem do KV GetPower e versão celular.
- `assets/deck.js`: navegação, passos, índice, roteiro e zoom (mesmo modelo do projeto Tirol).
- `assets/img/`: renders das três opções, mascote recortado do KV, referência enviada e logotipo 75LAB.

HTML, CSS e JS puros, sem build. Renders são ilustrativos; capacidades e tempos de montagem são estimativas a validar no protótipo.
