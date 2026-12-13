/* The anatomy viewer: a piece of writing as a 3D object. Layers (paragraphs) sit flat like a page, then lift apart in depth.
   Drag to turn it, slide to explode it, tap a layer to bring it forward. A layer with children opens into its own sentences. */
(() => {
  'use strict';
  const { h, $ } = Fude;

  Fude.anatomi = function (el, o) {
    // o: { katmanlar: [{ id, ad, pim, renk, metin, alt: [{ id, ad, pim, renk, metin }] }], secince(katman|null, yol), ipucu }
    el.innerHTML = `<div class="anatomi"><span class="anatomi-ipucu etiket">${h(o.ipucu || 'Drag to turn · tap a layer')}</span><div class="model3d"></div>
      <div class="anatomi-arac"><span class="etiket">Page</span><input type="range" min="0" max="100" value="0" aria-label="Separate the layers"><span class="etiket">Layers</span>
      <button class="btn yalin kucuk" data-a="tur">Tour</button><button class="btn yalin kucuk gizli" data-a="ust">↑ Whole</button></div></div>`;
    const kok = $('.anatomi', el), model = $('.model3d', kok), surgu = $('input', kok), turB = $('[data-a=tur]', kok), ustB = $('[data-a=ust]', kok);
    const S = { rx: 0, rz: 0, ry: 0, e: 0, sec: null, liste: o.katmanlar, ebeveyn: null };
    let H = 0, ofs = [], turZ = null, iptal = false;
    const ACI = innerWidth < 760 ? [44, -4] : [52, -24];

    function kur(liste) {
      S.liste = liste; S.sec = null; kok.classList.remove('odakli');
      model.innerHTML = liste.map((k, i) => `<div class="katman" data-i="${i}" style="--renk:${k.renk}"><span class="ad">${h(k.ad)}</span>${k.metin}
        <span class="pim"><i></i><span>${h(k.pim || k.ad)}</span></span></div>`).join('');
      // stack top to bottom like a page
      requestAnimationFrame(() => {
        let y = 0; ofs = [...model.children].map(c => { const t = y; c.style.top = t + 'px'; y += c.offsetHeight + 10; return t; }); H = y - 10;
        uygula();
      });
    }
    function uygula() {
      const n = S.liste.length, mid = (n - 1) / 2, gap = innerWidth < 760 ? 44 : 86, rad = S.rx * Math.PI / 180;
      // fit: projected height of the tilted, exploded stack must stay inside the stage
      const boy = H * Math.cos(rad) + S.e * (n - 1) * gap * Math.sin(rad) + S.e * (n - 1) * 14, yer = kok.clientHeight - (innerWidth < 760 ? 150 : 190);
      const k = Math.max(.45, Math.min(1, yer / Math.max(boy, 1)));
      model.style.transform = `translateY(-44px) scale(${k.toFixed(3)}) rotateX(${S.rx}deg) rotateY(${S.ry}deg) rotateZ(${S.rz}deg) translate3d(-50%, ${-H / 2}px, 0)`;
      [...model.children].forEach((c, i) => {
        const z = S.e * (mid - i) * gap + (S.sec === i ? 70 : 0), y = S.e * (i - mid) * 14;
        c.style.transform = `translate3d(${S.sec === i ? -6 : 0}px, ${y}px, ${z}px)`;
        c.classList.toggle('on', S.sec === i);
      });
      kok.classList.toggle('acik', S.e > .55);
      surgu.value = Math.round(S.e * 100);
    }
    function poz(rx, rz, e, ry = 0) { S.rx = rx; S.rz = rz; S.e = e; S.ry = ry; uygula(); }
    function sec(i) {
      S.sec = i; kok.classList.toggle('odakli', i != null);
      if (i != null && S.e < .5) S.e = 1;
      uygula();
      const k = i == null ? null : S.liste[i];
      ustB.classList.toggle('gizli', !S.ebeveyn);
      const ip = $('.anatomi-ipucu', kok);
      ip.innerHTML = k ? `<span style="color:${k.renk}">${h(k.ad)}</span>${innerWidth < 900 ? ' · explained below ↓' : ''}` : h(o.ipucu || 'Drag to turn · tap a layer');
      o.secince?.(k, S.ebeveyn, { ac: () => ac(i) });
    }
    // open a layer into its children (zoom into a chamber)
    function ac(i) {
      const k = S.liste[i]; if (!k?.alt) return;
      S.ebeveyn = k; model.style.opacity = 0;
      setTimeout(() => { kur(k.alt); model.style.opacity = 1; poz(0, 0, 0); setTimeout(() => { poz(ACI[0], ACI[1], 1); ustB.classList.remove('gizli'); o.secince?.(null, S.ebeveyn, {}); }, 380); }, 300);
    }
    function ust() {
      S.ebeveyn = null; model.style.opacity = 0; ustB.classList.add('gizli');
      setTimeout(() => { kur(o.katmanlar); model.style.opacity = 1; poz(ACI[0], ACI[1], 1); o.secince?.(null, null, {}); }, 300);
    }
    model.style.transition = 'transform .9s var(--kolay), opacity .3s';

    // drag to rotate; a short tap selects
    let bas = null;
    kok.addEventListener('pointerdown', e => { if (e.target.closest('.anatomi-arac')) return; bas = { x: e.clientX, y: e.clientY, rx: S.rx, rz: S.rz, t: e.target, oynadi: false }; kok.setPointerCapture(e.pointerId); turDur(); });
    kok.addEventListener('pointermove', e => {
      if (!bas) return; const dx = e.clientX - bas.x, dy = e.clientY - bas.y;
      if (!bas.oynadi && Math.hypot(dx, dy) < 6) return;
      bas.oynadi = true; kok.classList.add('surukle');
      S.rz = bas.rz + dx * .35; S.rx = Math.max(0, Math.min(80, bas.rx - dy * .3)); uygula();
    });
    const birak = e => {
      if (!bas) return; kok.classList.remove('surukle');
      if (!bas.oynadi) { const k = bas.t.closest?.('.katman'); const i = k ? +k.dataset.i : null; if (i === S.sec) sec(null); else sec(i); }
      bas = null;
    };
    kok.addEventListener('pointerup', birak); kok.addEventListener('pointercancel', birak);
    surgu.addEventListener('input', () => { turDur(); S.e = surgu.value / 100; if (S.e > .2 && S.rx < 20) { S.rx = ACI[0]; S.rz = ACI[1]; } if (S.e === 0) { S.rx = 0; S.rz = 0; } uygula(); });
    ustB.onclick = ust;

    // guided tour through every layer
    function turDur() { clearTimeout(turZ); turZ = null; turB.textContent = 'Tour'; }
    async function tur() {
      if (turZ) return turDur();
      turB.textContent = 'Stop';
      let i = 0; const adim = () => { if (iptal || !turB.isConnected) return; if (i >= S.liste.length) { sec(null); poz(ACI[0], ACI[1], 1); return turDur(); } poz(38 + (i % 2) * 10, -30 + i * 14, 1); sec(i); i++; turZ = setTimeout(adim, 3600); };
      adim();
    }
    turB.onclick = tur;

    kur(o.katmanlar);
    // the reveal: page → it tilts → layers lift apart
    const z1 = setTimeout(() => poz(ACI[0], ACI[1], 0), 500), z2 = setTimeout(() => poz(ACI[0], ACI[1], 1), 1300);
    return { sec, ac, ust, poz, temizle: () => { iptal = true; clearTimeout(z1); clearTimeout(z2); turDur(); } };
  };

  // Side panel helper: what a layer does, how it is built, what the examiner sees
  Fude.parcaPaneli = (k, ek = '') => k ? `<div class="anatomi-panel giris" style="--renk:${k.renk}"><span class="etiket" style="color:${k.renk}">${h(k.pim || k.ad)}</span><h3>${h(k.ad)}</h3>
    ${k.ne ? `<p>${k.ne}</p>` : ''}${k.formul ? `<div class="formul">${k.formul}</div>` : ''}
    ${k.parcalar ? `<div class="parca">${k.parcalar.map(p => `<div><span>${p}</span></div>`).join('')}</div>` : ''}
    ${k.sinav ? `<p class="not">${k.sinav}</p>` : ''}${ek}</div>` : '';
})();
