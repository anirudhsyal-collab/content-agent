// Shared timing + chrome for the v2 story cuts. A page defines: const D (seconds), const B (beat starts, 5 values),
// META {no, title}, and function draw(t). render(t) is deterministic, so frames come out identical every time.
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const E = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const seg = (t, a, b) => E((t - a) / (b - a));
const $ = id => document.getElementById(id);
const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };
const fmt = n => Math.round(n).toLocaleString('en-US');
function vis(id, a, b, t) { // fade + rise in at a, fade out ending at b
  const i = a <= 0 ? 1 : seg(t, a, a + .45), o = b >= D ? 1 : 1 - seg(t, b - .35, b), v = Math.min(i, o);
  const e = typeof id === 'string' ? $(id) : id; e.style.opacity = v; e.style.transform = `translateY(${(1 - i) * 14}px)`;
  return v;
}
const beatOf = t => t < B[1] ? 0 : t < B[2] ? 1 : t < B[3] ? 2 : 3;
function boot() {
  const top = document.createElement('header'); top.className = 'top';
  top.innerHTML = `<div class="brand">Anirudh Syal<span>${META.series}</span></div><div class="count"><b>${META.no}</b> / ${META.of}</div>`;
  const bar = document.createElement('div'); bar.className = 'bar'; bar.id = 'bar';
  const rail = document.createElement('nav'); rail.className = 'rail'; rail.id = 'rail'; rail.innerHTML = '<i></i><i></i><i></i><i></i>';
  document.body.append(top, bar, rail);
  const sig = $('sig'); if (sig) sig.innerHTML = `<div class="sig"><i class="dot"></i><span class="n">Anirudh Syal</span><span class="s">${META.series} · ${META.no} / ${META.of}</span></div>`;
  window.render = T => {
    const t = ((T % D) + D) % D, b = beatOf(t);
    $('bar').style.width = (t / D * 1080) + 'px';
    [...$('rail').children].forEach((r, i) => r.className = i === b ? 'on' : '');
    draw(t, b);
  };
  const q = new URLSearchParams(location.search).get('t');
  render(q == null ? 0 : parseFloat(q));
  if (q == null && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const s0 = performance.now(); (function loop(n) { render((n - s0) / 1000); requestAnimationFrame(loop); })(s0); }
}
