/* Home, lesson lists, settings, and the Android back button. */
(() => {
  'use strict';
  const { D, kaydet, h, $, ust, gorevDersleri, toast } = Fude;
  const ilerleme = g => { const L = gorevDersleri(g); return L.length ? L.filter(d => D.bitti[d.id]).length / L.length : 0; };
  const DEKOR1 = `<svg class="dekor" viewBox="0 0 200 140" aria-hidden="true"><path d="M20 110 C 60 105, 80 80, 110 70 S 160 30, 190 24" fill="none" stroke="var(--shu)" stroke-width="2" stroke-linecap="round" stroke-dasharray="240" stroke-dashoffset="240" style="animation:ciz 2.4s var(--kolay) .3s forwards"/>
    <path d="M20 40 C 70 46, 110 70, 190 96" fill="none" stroke="var(--ai)" stroke-width="2" stroke-linecap="round" stroke-dasharray="240" stroke-dashoffset="240" style="animation:ciz 2.4s var(--kolay) .6s forwards"/>
    <circle cx="190" cy="24" r="4" fill="var(--shu)" opacity="0" style="animation:belir .4s 2.4s forwards"/></svg>`;
  const DEKOR2 = `<svg class="dekor" viewBox="0 0 200 140" aria-hidden="true" style="overflow:visible">${[0, 1, 2, 3].map(i => `<rect x="${60 + i * 6}" y="${22 + i * 24}" width="110" height="20" rx="5" fill="none" stroke="${['var(--ai)', 'var(--kin)', 'var(--fuji)', 'var(--matcha)'][i]}" stroke-width="1.4" transform="skewX(-28)" style="opacity:0;animation:belir .6s ${.3 + i * .18}s forwards"/>`).join('')}</svg>`;

  Fude.sayfalar['/'] = app => {
    const sayDers = Fude.dersler.filter(d => D.bitti[d.id]).length, sayF = Fude.FORGE.filter(k => D.dovme[k.id]).length;
    app.innerHTML = `<div class="ust"><span></span><div class="sag"><button class="ikon-dg" data-git="/settings" aria-label="Settings"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></button></div></div>
      <div class="mark"><h1>Fude</h1><span class="hanko" aria-hidden="true">筆</span></div>
      <p class="alt-baslik">IELTS Academic Writing, taken apart and put back together.</p>
      <div class="yollar">
        <a class="yol" href="#/t1">${DEKOR1}<span class="etiket">Task 1 · 20 min</span><div class="yol-bas"><span class="no">1</span><h2>Describe<br>the data</h2></div>
          <p>Graphs, charts, processes and maps. Read them like an examiner, write them like a Band 8.</p><div class="ilerleme-c"><span style="width:${ilerleme(1) * 100}%"></span></div></a>
        <a class="yol" href="#/t2">${DEKOR2}<span class="etiket">Task 2 · 40 min</span><div class="yol-bas"><span class="no">2</span><h2>Build<br>an argument</h2></div>
          <p>Decode the question, hold a position, develop ideas, and climb the band ladder.</p><div class="ilerleme-c"><span style="width:${ilerleme(2) * 100}%"></span></div></a>
      </div>
      <ul class="satirlar">
        <li><a class="satir" href="#/forge"><span class="n">⌘</span><span><b>Sentence Forge</b><small>20 patterns examiners reward · ${sayF} forged</small></span><span class="ince">${Fude.ok('sag')}</span></a></li>
        <li><a class="satir" href="#/practice"><span class="n">✎</span><span><b>Timed practice</b><small>Real word targets, self-check, optional AI feedback</small></span><span class="ince">${Fude.ok('sag')}</span></a></li>
      </ul>
      <p class="ince kucuk" style="margin-top:30px">${sayDers} of ${Fude.dersler.length} lessons complete.</p>`;
  };
  function dersListesi(app, g) {
    const L = gorevDersleri(g), sonraki = L.find(d => !D.bitti[d.id]);
    app.innerHTML = ust('/') + `<span class="etiket">Task ${g} · ${g === 1 ? '20 minutes · 150+ words' : '40 minutes · 250+ words'}</span>
      <h1 style="margin:10px 0 12px">${g === 1 ? 'Describe the data' : 'Build an argument'}</h1>
      <p class="ince">${g === 1 ? 'Start with the anatomy of a report, then learn each move it makes.' : 'Start with the anatomy of an essay, then learn each move inside it.'}</p>
      ${sonraki ? `<a class="btn ana" href="#/ders/${sonraki.id}" style="margin:18px 0 8px;text-decoration:none">${D.adim[sonraki.id] ? 'Continue' : 'Start'}: ${h(sonraki.ad)} ${Fude.ok('sag')}</a>` : '<p class="matcha" style="margin-top:18px">✓ All lessons complete. Try a timed practice.</p>'}
      <ul class="satirlar" style="margin-top:22px">${L.map((d, i) => `<li><a class="satir" href="#/ders/${d.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span><b>${h(d.ad)}</b><small>${h(d.ozet)} · ${d.dk} min</small></span><span class="tik${D.bitti[d.id] ? ' tamam' : ''}">${D.bitti[d.id] ? '✓' : ''}</span></a></li>`).join('')}</ul>
      <div class="sira" style="margin-top:26px"><a class="btn" href="#/practice" style="text-decoration:none">Practise Task ${g} →</a></div>`;
  }
  Fude.sayfalar['/t1'] = app => dersListesi(app, 1);
  Fude.sayfalar['/t2'] = app => dersListesi(app, 2);

  Fude.sayfalar['/settings'] = app => {
    app.innerHTML = ust('/') + `<h1 style="margin-bottom:28px">Settings</h1>
      <span class="etiket">Appearance</span><div class="cipler" style="margin:12px 0 30px"><button class="cip${D.tema !== 'acik' ? ' on' : ''}" data-t="koyu">Sumi (dark)</button><button class="cip${D.tema === 'acik' ? ' on' : ''}" data-t="acik">Washi (light)</button></div>
      <span class="etiket">AI feedback (optional)</span><p class="ince kucuk" style="margin:10px 0">Paste your own Claude API key to get examiner-style band estimates in Practice. The key stays on this device and is sent only to Anthropic. Create one at console.anthropic.com.</p>
      <input class="metin" id="key" type="password" autocomplete="off" placeholder="sk-ant-…" value="${h(D.aiKey)}"><div class="sira" style="margin:12px 0 30px"><button class="btn" id="kaydet">Save key</button>${D.aiKey ? '<button class="btn yalin" id="kaldir">Remove</button>' : ''}</div>
      <span class="etiket">Progress</span><p class="ince kucuk" style="margin:10px 0">Lessons, forged sentences, drafts and history are stored only on this device.</p><button class="btn yalin" id="sifir" style="padding-left:0">Reset all progress</button>
      <hr><p class="ince kucuk">Fude 0.1 · Charts, model answers and questions are original teaching material with illustrative data. IELTS is a registered trademark of the University of Cambridge, the British Council and IDP Education; Fude is not affiliated with them. Band descriptions are paraphrased from the public band descriptors.</p>`;
    app.onclick = e => { const b = e.target.closest('[data-t]'); if (b) { D.tema = b.dataset.t; kaydet(); Fude.temaUygula(); Fude.ciz(); } };
    $('#kaydet').onclick = () => { D.aiKey = $('#key').value.trim(); kaydet(); toast(D.aiKey ? 'Key saved on this device.' : 'Key removed.'); Fude.ciz(); };
    $('#kaldir')?.addEventListener('click', () => { D.aiKey = ''; kaydet(); Fude.ciz(); });
    $('#sifir').onclick = () => { if (!confirm('Reset all lessons, forged sentences, drafts and history?')) return; Object.assign(D, { bitti: {}, adim: {}, taslak: {}, gecmis: [], dovme: {} }); kaydet(); toast('Progress reset.'); };
  };

  // Android: hardware back button walks back through the app, then exits
  const CapApp = window.Capacitor?.Plugins?.App;
  CapApp?.addListener('backButton', () => { if ((location.hash || '#/') === '#/') CapApp.exitApp(); else history.back(); });

  Fude.temaUygula();
  Fude.ciz();
})();
