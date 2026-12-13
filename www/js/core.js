/* Fude core: storage, router, lesson stage, charts, small helpers. No build step; every module registers on window.Fude. */
const Fude = (() => {
  'use strict';
  const ANAHTAR = 'fude.v1';
  const bos = () => ({ tema: 'koyu', bitti: {}, adim: {}, taslak: {}, gecmis: [], dovme: {}, aiKey: '' });
  let D;
  try { D = Object.assign(bos(), JSON.parse(localStorage.getItem(ANAHTAR) || '{}')); } catch (e) { D = bos(); }
  const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(D)); } catch (e) {} };

  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const kelimeSay = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
  let toastZ;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastZ); toastZ = setTimeout(() => t.classList.remove('on'), 2600); }

  const ok = (yon = 'sol') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yon === 'sol' ? '<path d="M15 5l-7 7 7 7"/>' : '<path d="M9 5l7 7-7 7"/>'}</svg>`;
  const ust = (geri, sag = '') => `<div class="ust">${geri ? `<button class="geri" data-git="${geri}">${ok()} Back</button>` : '<span></span>'}<div class="sag">${sag}</div></div>`;

  function temaUygula() { document.documentElement.dataset.tema = D.tema === 'acik' ? 'acik' : 'koyu'; document.querySelector('meta[name=theme-color]')?.setAttribute('content', D.tema === 'acik' ? '#ECE7DC' : '#0F0F0E'); }

  // ---------------------------------------------------------------- router
  const sayfalar = {};
  let temizle = [];
  function git(yol) { if (location.hash !== '#' + yol) location.hash = yol; else ciz(); }
  function ciz() {
    temizle.forEach(f => { try { f(); } catch (e) {} }); temizle = [];
    const yol = location.hash.slice(1) || '/', parca = yol.split('/').filter(Boolean);
    const kok = '/' + (parca[0] || ''), app = $('#app');
    app.className = '';
    const f = sayfalar[kok] || sayfalar['/'];
    app.innerHTML = '';
    f(app, parca.slice(1));
    window.scrollTo(0, 0);
  }
  const birak = f => temizle.push(f);
  window.addEventListener('hashchange', ciz);
  document.addEventListener('click', e => { const g = e.target.closest('[data-git]'); if (g) { e.preventDefault(); git(g.dataset.git); } });

  // ---------------------------------------------------------------- lessons
  const dersler = [];
  const ders = d => dersler.push(d);
  const dersBul = id => dersler.find(d => d.id === id);
  const gorevDersleri = g => dersler.filter(d => d.gorev === g);

  // A lesson is a sequence of scenes. Each scene: { baslik, metin (html), gorsel(el, ctx) → optional cleanup, genis }
  sayfalar['/ders'] = (app, [id]) => {
    const d = dersBul(id); if (!d) return git('/');
    app.classList.add('genis');
    let i = Math.min(D.adim[id] || 0, d.sahneler.length - 1), sahneTemiz = null;
    const geri = d.gorev === 1 ? '/t1' : '/t2';
    app.innerHTML = ust(geri, `<span class="etiket">${d.gorev === 1 ? 'Task 1' : 'Task 2'} · ${h(d.ad)}</span>`) + `<div class="sahne"><div class="gorsel" id="gorsel"></div><div class="anlatim" id="anlatim"></div></div>`;
    function goster(yon = 0) {
      if (sahneTemiz) { try { sahneTemiz(); } catch (e) {} sahneTemiz = null; }
      const s = d.sahneler[i], g = $('#gorsel'), a = $('#anlatim');
      D.adim[id] = i; kaydet();
      a.innerHTML = `<div class="giris"><span class="etiket">${i + 1} / ${d.sahneler.length}</span><h2>${s.baslik}</h2><div class="metin">${s.metin || ''}</div>
        <div id="etkilesim"></div>
        <div class="adimlar">${d.sahneler.map((_, k) => `<span class="${k === i ? 'on' : k < i ? 'gecti' : ''}"></span>`).join('')}</div>
        <div class="ileri-geri"><button class="btn yalin" id="onceki"${i === 0 ? ' disabled' : ''}>${ok()} Previous</button>
        <button class="btn ana" id="sonraki">${i === d.sahneler.length - 1 ? 'Finish' : 'Next'} ${ok('sag')}</button></div></div>`;
      g.innerHTML = ''; g.style.minHeight = '';
      g.classList.remove('giris'); void g.offsetWidth; g.classList.add('giris');
      const ctx = { anlatim: a, etkilesim: $('#etkilesim', a), ders: d, adim: i };
      g.style.display = s.gorsel ? '' : 'none';
      sahneTemiz = s.gorsel ? s.gorsel(g, ctx) : null;
      $('.sahne').classList.toggle('tek', g.style.display === 'none');
      $('#onceki', a).onclick = () => { if (i > 0) { i--; goster(-1); scrollTo({ top: 0, behavior: 'smooth' }); } };
      $('#sonraki', a).onclick = () => {
        if (i < d.sahneler.length - 1) { i++; goster(1); if (innerWidth < 1000) scrollTo({ top: 0, behavior: 'smooth' }); }
        else { D.bitti[id] = true; D.adim[id] = 0; kaydet(); toast('Lesson complete.'); git(geri); }
      };
    }
    const tus = e => { if (e.target.closest('input, textarea')) return; if (e.key === 'ArrowRight') $('#sonraki')?.click(); if (e.key === 'ArrowLeft') $('#onceki')?.click(); };
    document.addEventListener('keydown', tus);
    birak(() => { document.removeEventListener('keydown', tus); if (sahneTemiz) try { sahneTemiz(); } catch (e) {} });
    goster();
  };

  // ---------------------------------------------------------------- charts (SVG)
  const R = { shu: 'var(--shu)', matcha: 'var(--matcha)', ai: 'var(--ai)', kin: 'var(--kin)', fuji: 'var(--fuji)', kul: 'var(--kul)' };
  // Line chart. o: { x: [labels], seriler: [{ ad, renk, v: [] }], yMax, yAdim, birim, baslik, w, hgt }
  function cizgi(o) {
    const W = o.w || 560, H = o.hgt || 320, L = 44, Rr = 96, T = o.baslik ? 40 : 16, B = 34, gw = W - L - Rr, gh = H - T - B;
    const X = i => L + (o.x.length === 1 ? gw / 2 : i * gw / (o.x.length - 1)), Y = v => T + gh - v / o.yMax * gh;
    let s = `<svg class="grafik ciz" viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(o.baslik || 'Line graph')}">`;
    if (o.baslik) s += `<text class="baslik" x="${L}" y="18">${h(o.baslik)}</text>`;
    for (let v = 0; v <= o.yMax + 1e-9; v += o.yAdim) s += `<line class="izgara" x1="${L}" x2="${L + gw}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 10}" y="${Y(v) + 4}" text-anchor="end">${v}${o.birim || ''}</text>`;
    s += `<line class="eksen" x1="${L}" x2="${L + gw}" y1="${T + gh}" y2="${T + gh}"/>`;
    o.x.forEach((x, i) => { s += `<text x="${X(i)}" y="${T + gh + 22}" text-anchor="middle" data-x="${i}">${h(x)}</text>`; });
    o.seriler.forEach((sr, k) => {
      const nok = sr.v.map((v, i) => [X(i), Y(v)]), d = nok.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      let uz = 0; for (let i = 1; i < nok.length; i++) uz += Math.hypot(nok[i][0] - nok[i - 1][0], nok[i][1] - nok[i - 1][1]);
      s += `<g class="seri" data-s="${k}" style="--gec:${k * .35}s;--uz:${Math.ceil(uz)}"><path class="cizgi" d="${d}" stroke="${sr.renk}"/>`;
      nok.forEach((p, i) => { s += `<circle class="nokta" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="3.4" fill="${sr.renk}"/>`; });
      const son = nok[nok.length - 1];
      s += `<text class="seri-ad" x="${son[0] + 10}" y="${son[1] + 4 + (sr.kay || 0)}" style="fill:${sr.renk}">${h(sr.ad)}</text></g>`;
    });
    s += `<g class="katman-ust"></g></svg>`;
    return s;
  }
  // Highlight parts of a line chart: { seri: [k], nokta: [[k, i]], halka: [[k, i]], ok: [[k, i0, i1]] }
  function vurgula(svg, o = {}) {
    if (!svg) return;
    const kat = svg.querySelector('.katman-ust'); kat.innerHTML = '';
    svg.querySelectorAll('.seri').forEach(g => g.classList.toggle('soluk', !!o.seri && !o.seri.includes(+g.dataset.s)));
    (o.halka || []).forEach(([k, i]) => { const c = svg.querySelector(`.seri[data-s="${k}"] .nokta[data-i="${i}"]`); if (c) kat.insertAdjacentHTML('beforeend', `<circle class="vurgu-halka" cx="${c.getAttribute('cx')}" cy="${c.getAttribute('cy')}" r="10"/>`); });
    (o.ok || []).forEach(([k, a, b, renk]) => {
      const p = svg.querySelector(`.seri[data-s="${k}"] .nokta[data-i="${a}"]`), q = svg.querySelector(`.seri[data-s="${k}"] .nokta[data-i="${b}"]`); if (!p || !q) return;
      const x1 = +p.getAttribute('cx'), y1 = +p.getAttribute('cy') - 16, x2 = +q.getAttribute('cx'), y2 = +q.getAttribute('cy') - 16, ac = Math.atan2(y2 - y1, x2 - x1);
      const c = renk || 'var(--yazi)';
      kat.insertAdjacentHTML('beforeend', `<g class="giris"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.5" stroke-dasharray="4 4"/>
        <path d="M${x2} ${y2} l${-9 * Math.cos(ac - .45)} ${-9 * Math.sin(ac - .45)} M${x2} ${y2} l${-9 * Math.cos(ac + .45)} ${-9 * Math.sin(ac + .45)}" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`);
    });
    (o.notlar || []).forEach(([x, y, t]) => kat.insertAdjacentHTML('beforeend', `<text x="${x}" y="${y}" style="fill:var(--yazi);font:italic 400 12px var(--serif)" class="giris">${h(t)}</text>`));
    (o.eksen ? [...svg.querySelectorAll('text:not(.baslik):not(.seri-ad)')] : []).forEach(t => t.style.fill = 'var(--shu)');
    if (!o.eksen) svg.querySelectorAll('text').forEach(t => { if (!t.classList.contains('seri-ad')) t.style.fill = ''; });
    svg.querySelector('.baslik')?.style.setProperty('fill', o.baslikVurgu ? 'var(--shu)' : '');
  }
  // Grouped bar chart. o: { kategoriler, seriler: [{ ad, renk, v }], yMax, yAdim, birim, baslik }
  function cubuk(o) {
    const W = o.w || 560, H = o.hgt || 320, L = 44, Rr = 16, T = o.baslik ? 40 : 16, B = 52, gw = W - L - Rr, gh = H - T - B;
    const n = o.kategoriler.length, m = o.seriler.length, grup = gw / n, bw = Math.min(30, grup * .72 / m), Y = v => T + gh - v / o.yMax * gh;
    let s = `<svg class="grafik ciz" viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(o.baslik || 'Bar chart')}">`;
    if (o.baslik) s += `<text class="baslik" x="${L}" y="18">${h(o.baslik)}</text>`;
    for (let v = 0; v <= o.yMax + 1e-9; v += o.yAdim) s += `<line class="izgara" x1="${L}" x2="${L + gw}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 10}" y="${Y(v) + 4}" text-anchor="end">${v}${o.birim || ''}</text>`;
    s += `<line class="eksen" x1="${L}" x2="${L + gw}" y1="${T + gh}" y2="${T + gh}"/>`;
    o.kategoriler.forEach((k, i) => {
      const x0 = L + i * grup + (grup - bw * m) / 2;
      o.seriler.forEach((sr, j) => { const v = sr.v[i]; s += `<rect class="cubuk" data-k="${i}" data-s="${j}" x="${x0 + j * bw + 1}" y="${Y(v)}" width="${bw - 2}" height="${T + gh - Y(v)}" rx="3" fill="${sr.renk}" style="--gec:${(i * m + j) * .06}s"><title>${h(k)} · ${h(sr.ad)}: ${v}${o.birim || ''}</title></rect>`; });
      s += `<text x="${L + i * grup + grup / 2}" y="${T + gh + 20}" text-anchor="middle">${h(k)}</text>`;
    });
    s += `<g class="katman-ust"></g></svg>`;
    return s;
  }
  // Pie chart: each slice is a circle of radius r/2 with stroke-width r; slices grow in on pastaCanlandir()
  function pasta(dilimler, { r = 90, baslik = '' } = {}) {
    const top = dilimler.reduce((a, d) => a + d.v, 0); let bas = 0;
    let s = `<svg class="grafik" viewBox="0 0 ${r * 2 + 230} ${Math.max(r * 2 + 40, dilimler.length * 26 + 40)}" role="img" aria-label="${h(baslik || 'Pie chart')}"><g transform="translate(${r + 20} ${r + 20}) rotate(-90)">`;
    dilimler.forEach((d, i) => { s += `<circle class="dilim" data-i="${i}" data-f="${d.v / top}" data-b="${bas}" r="${r / 2}" fill="none" stroke="${d.renk}" stroke-width="${r}" style="stroke-dasharray:0 999;transition:stroke-dasharray 1s var(--kolay) ${i * .15}s, opacity .3s"/>`; bas += d.v / top; });
    s += `</g>`;
    dilimler.forEach((d, i) => { s += `<g class="pasta-ad" data-i="${i}" transform="translate(${r * 2 + 50} ${34 + i * 26})" style="transition:opacity .3s"><rect width="12" height="12" rx="3" fill="${d.renk}" y="-10"/><text x="20" y="0">${h(d.ad)} · ${d.v}%</text></g>`; });
    return s + '</svg>';
  }
  function pastaCanlandir(svg) {
    svg.querySelectorAll('.dilim').forEach(c => { const C = Math.PI * +c.getAttribute('r') * 2, f = +c.dataset.f, b = +c.dataset.b;
      c.style.strokeDashoffset = -b * C; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.strokeDasharray = `${f * C} ${C}`; })); });
  }
  const lejant = seriler => `<div class="lejant">${seriler.map(s => `<span style="--r:${s.renk}">${h(s.ad)}</span>`).join('')}</div>`;

  // Morphing sentence: render tokens, animate the ones that changed since last time
  function canliYaz(el, parcalar) {
    const once = el._once || [];
    el.innerHTML = parcalar.map((p, i) => { const t = typeof p === 'string' ? { t: p } : p; const yeni = once[i] !== t.t;
      return `<span class="k${yeni && once.length ? ' yeni' : ''}${t.c ? ' ' + t.c : ''}"${t.renk ? ` style="color:${t.renk}"` : ''}>${h(t.t)}</span>`; }).join(' ');
    el._once = parcalar.map(p => typeof p === 'string' ? p : p.t);
  }

  // Multiple-choice block: secenekler [{ t, dogru, neden }]
  function soru(el, secenekler, { sonra } = {}) {
    el.innerHTML = `<div class="secenekler">${secenekler.map((s, i) => `<button class="secenek" data-i="${i}">${s.t}</button>`).join('')}</div>`;
    el.querySelectorAll('.secenek').forEach(b => b.onclick = () => {
      const s = secenekler[+b.dataset.i];
      b.classList.add(s.dogru ? 'dogru' : 'yanlis');
      if (!b.querySelector('.neden')) b.insertAdjacentHTML('beforeend', `<span class="neden">${s.dogru ? '✓ ' : ''}${s.neden}</span>`);
      if (s.dogru) { el.querySelectorAll('.secenek').forEach(x => x.disabled = true); b.disabled = false; sonra?.(); }
    });
  }

  return { D, kaydet, h, $, $$, bekle, karistir, kelimeSay, toast, ok, ust, git, ciz, birak, sayfalar, ders, dersler, dersBul, gorevDersleri, temaUygula,
    R, cizgi, cubuk, pasta, pastaCanlandir, vurgula, lejant, canliYaz, soru };
})();
