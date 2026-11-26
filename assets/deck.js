/* =========================================================================
   GetPower × 75LAB · motor da apresentação (mesmo modelo do projeto Tirol)
   ← → ou espaço avançam · clique nas bordas · M índice · N roteiro · F tela cheia
   Telas com data-passos="2" mostram primeiro o mockup e, no clique seguinte, a construção.
   QA: ?static (sem animação) · ?desktop (força o palco no celular)
   ========================================================================= */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const stage = $('#stage');
const Q = location.search;
if (/[?&]static(=|&|$)/.test(Q)) html.classList.add('static');
const MQ = matchMedia('(max-width: 820px), (orientation: portrait) and (max-width: 1100px)');
const forceDesk = /[?&]desktop(=|&|$)/.test(Q);
const mobile = !forceDesk && MQ.matches;
if (mobile) html.classList.add('m');
if (!forceDesk) MQ.addEventListener?.('change', () => location.reload());

const slides = $$('.slide', stage);
const z = $('#zoom'), cx = $('.cx', z);
const pad = n => String(n).padStart(2, '0');
slides.forEach(s => $$('.rv', s).forEach((el, i) => el.style.setProperty('--i', Math.min(i, 12))));

/* capítulos */
const caps = [];
slides.forEach((s, i) => { const c = s.dataset.cap; if (c && !caps.find(x => x.nome === c)) caps.push({ nome: c, i }); });
const trilha = $('#trilha');
caps.forEach(c => {
  const b = document.createElement('button');
  b.textContent = c.nome; b.dataset.cap = c.nome;
  b.addEventListener('click', e => { e.stopPropagation(); go(c.i); });
  trilha.appendChild(b);
});

/* índice */
const ind = $('#indice'), lista = $('.lista', ind);
slides.forEach((s, i) => {
  const a = document.createElement('a');
  a.href = '#' + s.id; a.dataset.i = i;
  a.innerHTML = `<i>${pad(i + 1)}</i><span></span>`;
  a.querySelector('span').textContent = s.dataset.title;
  a.addEventListener('click', e => { e.preventDefault(); toggleInd(false); go(i); });
  lista.appendChild(a);
});
function toggleInd(v) { ind.classList.toggle('on', v ?? !ind.classList.contains('on')); }

/* palco */
function fit() { if (mobile) return; stage.style.setProperty('--scale', Math.min(innerWidth / 1600, innerHeight / 900).toFixed(4)); }
addEventListener('resize', fit); fit();

/* passos dentro da tela (mockup → construção) */
let passo = 1;
function setPasso(s, n) {
  passo = n;
  if (+s.dataset.passos === 2) s.classList.toggle('p2', n === 2);
  s.dataset.p = n;                     /* telas com 3 estados (Opção 1): mídia, chamada e painel por estado */
  $$('.abas button', s).forEach(b => b.setAttribute('aria-selected', +b.dataset.passo === n));
}
$$('.abas button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); setPasso(b.closest('.slide'), +b.dataset.passo); }));

/* navegação */
let cur = -1;
function go(i, fim) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (i === cur) return;
  slides[cur]?.classList.remove('on');
  cur = i;
  const s = slides[i];
  s.classList.add('on');
  if (s.dataset.passos) setPasso(s, fim ? +s.dataset.passos : 1); else passo = 1;
  html.classList.toggle('is-dark', s.classList.contains('dark'));
  html.dataset.slide = s.id;
  $('#num').textContent = `${pad(i + 1)} / ${pad(slides.length)}`;
  $('#tit').textContent = s.dataset.title;
  $('#barra').style.width = ((i + 1) / slides.length * 100) + '%';
  $$('#trilha button').forEach(b => b.classList.toggle('on', b.dataset.cap === s.dataset.cap));
  $$('a', ind).forEach(a => a.classList.toggle('on', +a.dataset.i === i));
  history.replaceState(null, '', '#' + s.id);
  const r = $('.roteiro', s); $('#fala p').textContent = r ? r.textContent.trim() : 'Sem roteiro para esta tela.';
}
function prox() { const s = slides[cur]; if (s.dataset.passos && passo < +s.dataset.passos) setPasso(s, passo + 1); else go(cur + 1); }
function ant() { const s = slides[cur]; if (s.dataset.passos && passo > 1) setPasso(s, passo - 1); else go(cur - 1, true); }
const fromHash = () => Math.max(0, slides.findIndex(s => '#' + s.id === location.hash));

/* atalhos para as opções */
$$('[data-ir]').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); const k = slides.findIndex(s => s.id === el.dataset.ir); if (mobile) slides[k].scrollIntoView({ behavior: 'smooth' }); else go(k); }));

if (mobile) {
  $('#topo').addEventListener('click', () => toggleInd());
  if (location.hash) $(location.hash)?.scrollIntoView();
} else {
  go(fromHash());
  const qp = +new URLSearchParams(Q).get('passo');            /* QA: ?passo=2 abre a tela já no estado 2 */
  if (qp && slides[cur].dataset.passos) setPasso(slides[cur], qp);
  $('.zona.ant').addEventListener('click', ant);
  $('.zona.prox').addEventListener('click', prox);
  $('#setas .a').addEventListener('click', e => { e.stopPropagation(); ant(); });
  $('#setas .p').addEventListener('click', e => { e.stopPropagation(); prox(); });
  addEventListener('hashchange', () => go(fromHash()));
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); prox(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); ant(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'm' || k === 'M') toggleInd();
    else if (k === 'n' || k === 'N') $('#fala').classList.toggle('on');
    else if (k === 'Escape') { toggleInd(false); $('#fala').classList.remove('on'); }
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : html.requestFullscreen?.(); }
  });
  let rodaT = 0;
  addEventListener('wheel', e => {
    if (ind.classList.contains('on') || !z.hidden || Math.abs(e.deltaY) < 20) return;
    const t = Date.now(); if (t - rodaT < 800) return; rodaT = t;
    (e.deltaY > 0 ? prox : ant)();
  }, { passive: true });
  let x0 = null;
  stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) (dx < 0 ? prox : ant)(); x0 = null; });
}

/* ampliar fotos e pranchas */
const fechar = () => { z.classList.remove('on'); setTimeout(() => { z.hidden = true; cx.innerHTML = ''; }, 250); };
document.addEventListener('click', e => {
  if (!z.hidden) { fechar(); return; }
  const alvo = e.target.closest('.zoomavel');
  if (!alvo) return;
  e.preventDefault(); e.stopPropagation();
  const c = alvo.cloneNode(true); c.classList.remove('zoomavel', 'rv');
  if (c.tagName === 'IMG') c.src = alvo.currentSrc || alvo.src;
  cx.appendChild(c); z.hidden = false; requestAnimationFrame(() => z.classList.add('on'));
}, true);
addEventListener('keydown', e => { if (!z.hidden) { e.stopImmediatePropagation(); e.preventDefault(); fechar(); } }, true);
})();
