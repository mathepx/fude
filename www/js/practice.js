/* Practice: timed writing with the real word targets, a self-check against the four criteria, optional AI feedback. */
(() => {
  'use strict';
  const { D, kaydet, h, $, $$, ust, kelimeSay, toast, R } = Fude;
  const TALIMAT1 = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.';
  const T1 = () => [
    { id: 'p1', gorev: 1, ad: 'Line graph · leisure time', soru: 'The graph below shows the average number of hours per week young people spent on three activities between 2000 and 2020.', gorsel: () => Fude.cizgi(Fude.V1) + Fude.lejant(Fude.V1.seriler),
      veri: () => Fude.V1.seriler.map(s => `${s.ad}: ${Fude.V1.x.map((x, i) => `${x}=${s.v[i]}`).join(', ')} (hours per week)`).join('\n') },
    { id: 'p2', gorev: 1, ad: 'Bar chart · cycling to work', soru: 'The chart below shows the percentage of commuters who cycled to work in five cities in 2010 and 2020.', gorsel: () => Fude.cubuk(Fude.BIS) + Fude.lejant(Fude.BIS.seriler),
      veri: () => Fude.BIS.kategoriler.map((k, i) => `${k}: 2010=${Fude.BIS.seriler[0].v[i]}%, 2020=${Fude.BIS.seriler[1].v[i]}%`).join('\n') },
    { id: 'p3', gorev: 1, ad: 'Process · glass recycling', soru: 'The diagram below shows how glass bottles are recycled.', gorsel: () => Fude.surecSvg().s,
      veri: () => Fude.ASAMA.map((a, i) => `${i + 1}. ${a[0]}: ${a[1]}`).join('\n') },
    { id: 'p4', gorev: 1, ad: 'Pie chart · household spending', soru: 'The pie chart below shows how the average household in Country X spends its budget.', gorsel: () => Fude.pasta(Fude.PASTA),
      veri: () => Fude.PASTA.map(d => `${d.ad}: ${d.v}%`).join(', ') }
  ];
  const T2 = [
    ['p5', 'Advantages / disadvantages', 'In many countries, people are spending more time on their phones than ever before. Do the advantages of this development outweigh the disadvantages?'],
    ['p6', 'Discussion', 'Some people think university students should be free to study any subject they like, while others believe they should only study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.'],
    ['p7', 'Opinion', 'Governments should spend more money on public transport than on building new roads. To what extent do you agree or disagree?'],
    ['p8', 'Causes and effects', 'In many cities, the number of people living alone is increasing. What are the causes of this, and what effects does it have on society?'],
    ['p9', 'Opinion', 'Every child should learn to play a musical instrument at school. To what extent do you agree or disagree?'],
    ['p10', 'Two-part question', 'More and more people are choosing to work for themselves rather than for a company. Why is this happening? Is it a positive or negative development?']
  ].map(([id, ad, soru]) => ({ id, gorev: 2, ad, soru }));
  const tum = () => [...T1(), ...T2];
  const KONTROL = {
    1: [['TR', 'My introduction paraphrases the question, not copies it'], ['TR', 'I have a clear overview with the main trends or features'], ['TR', 'I selected key figures and used them as evidence'], ['CC', 'Data are grouped logically into paragraphs'], ['CC', 'I compare, not just describe one item after another'], ['LR', 'I varied my trend and comparison vocabulary'], ['GRA', 'Tenses match the time shown (past / present / future)'], ['GRA', 'I used some complex sentences (whereas, which, -ing clauses)']],
    2: [['TR', 'My position is clear in the introduction and the conclusion'], ['TR', 'I answered every part of the question'], ['TR', 'Each main idea is explained and supported with an example'], ['CC', 'Each body paragraph has one central idea'], ['CC', 'I used reference words (this, such, these), not only linkers'], ['LR', 'I used precise collocations, not just "good / bad / big"'], ['GRA', 'I used a variety of complex structures'], ['GRA', 'I checked articles, plurals and subject–verb agreement']]
  };

  Fude.sayfalar['/practice'] = (app, [id]) => {
    if (!id) return liste(app);
    const s = tum().find(x => x.id === id); if (!s) return Fude.git('/practice');
    yaz(app, s);
  };
  function liste(app) {
    const G = D.gecmis.slice().reverse();
    app.innerHTML = ust('/') + `<span class="etiket">Practice</span><h1 style="margin:10px 0 12px">Write under<br>exam conditions.</h1>
      <p class="ince">The clock starts with your first word. Your draft saves as you type.</p>
      ${[[1, T1(), '20 minutes · 150 words'], [2, T2, '40 minutes · 250 words']].map(([g, L, alt]) => `<div class="bolum-bas"><h3>Task ${g}</h3><span class="ince kucuk">${alt}</span></div>
      <ul class="satirlar">${L.map((s, i) => `<li><a class="satir" href="#/practice/${s.id}"><span class="n">${i + 1}</span><span><b>${h(s.ad)}</b><small>${h(s.soru.slice(0, 84))}…</small></span><span class="tik${D.taslak[s.id]?.metin ? '' : ' gizli'}" title="Draft">·</span></a></li>`).join('')}</ul>`).join('')}
      ${G.length ? `<div class="bolum-bas"><h3>Your history</h3></div><ul class="satirlar">${G.slice(0, 12).map(g => `<li><div class="satir"><span class="n">T${g.gorev}</span><span><b>${h(g.ad)}</b><small>${new Date(g.t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · ${g.kelime} words · ${g.dk} min · checklist ${g.tik}/8</small></span><span class="serif" style="font-size:22px">${g.bant ?? ''}</span></div></li>`).join('')}</ul>` : ''}`;
  }

  function yaz(app, s) {
    app.classList.add('genis');
    const hedefK = s.gorev === 1 ? 150 : 250, sure = s.gorev === 1 ? 20 : 40, T = (D.taslak[s.id] ||= { metin: '', bas: null });
    app.innerHTML = ust('/practice', `<span class="etiket">Task ${s.gorev} · ${h(s.ad)}</span>`) + `<div class="sahne">
      <div><div class="gorsel" style="padding:24px;min-height:0"><p class="serif" style="font-size:16.5px;line-height:1.65;margin:0 0 6px">${h(s.soru)}</p><p class="ince kucuk">${s.gorev === 1 ? TALIMAT1 : 'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.'}</p>${s.gorsel ? `<div style="margin-top:12px">${s.gorsel()}</div>` : ''}</div></div>
      <div class="anlatim"><div class="sayac"><span class="saat" id="saat">${sure}:00</span><span class="kelime"><b id="ks">0</b> / ${hedefK} words</span></div>
      <textarea class="yazi-alani" id="ya" spellcheck="false" autocapitalize="sentences" placeholder="Start writing. The clock starts with your first word.">${h(T.metin)}</textarea>
      <div class="sira" style="margin-top:14px"><button class="btn ana" id="bitir">Finish and review</button><button class="btn yalin" id="sifirla">Start over</button></div></div></div>
      <div id="degerlendir"></div>`;
    if (s.gorsel) { const svg = $('.gorsel svg', app); if (svg?.querySelector('.dilim')) Fude.pastaCanlandir(svg); }
    const ya = $('#ya'), saat = $('#saat'), ks = $('#ks');
    const say = () => { const n = kelimeSay(ya.value); ks.textContent = n; ks.style.color = n >= hedefK ? 'var(--matcha)' : ''; };
    function tik() {
      if (!T.bas) return;
      const kalan = sure * 60 - Math.floor((Date.now() - T.bas) / 1000), m = Math.floor(Math.abs(kalan) / 60), sn = Math.abs(kalan) % 60;
      saat.textContent = `${kalan < 0 ? '+' : ''}${m}:${String(sn).padStart(2, '0')}`; saat.style.color = kalan < 0 ? 'var(--shu)' : kalan < 180 ? 'var(--kin)' : '';
    }
    const z = setInterval(tik, 1000); Fude.birak(() => clearInterval(z));
    ya.addEventListener('input', () => { if (!T.bas && ya.value.trim()) T.bas = Date.now(); T.metin = ya.value; kaydet(); say(); tik(); });
    $('#sifirla').onclick = () => { if (ya.value && !confirm('Clear this draft and restart the clock?')) return; T.metin = ''; T.bas = null; ya.value = ''; kaydet(); say(); saat.textContent = `${sure}:00`; saat.style.color = ''; };
    $('#bitir').onclick = () => degerlendir(s, ya.value, T);
    say(); tik();
  }

  function degerlendir(s, metin, T) {
    const n = kelimeSay(metin), hedefK = s.gorev === 1 ? 150 : 250;
    if (n < 20) return toast('Write a little more first.');
    const dk = T.bas ? Math.max(1, Math.round((Date.now() - T.bas) / 60000)) : 0;
    const kayit = { id: s.id, ad: s.ad, gorev: s.gorev, t: Date.now(), kelime: n, dk, tik: 0, bant: null };
    D.gecmis.push(kayit); kaydet();
    const el = $('#degerlendir');
    el.innerHTML = `<hr><div class="giris" style="max-width:760px"><span class="etiket">Review</span><h2 style="margin:8px 0 6px">${n} words in ${dk ? dk + (dk === 1 ? ' minute' : ' minutes') : 'under a minute'}</h2>
      <p class="ince">${n < hedefK ? `<span class="shu">Under ${hedefK} words: Task ${s.gorev === 1 ? 'Achievement' : 'Response'} would be penalised.</span>` : 'Word count met.'}</p>
      <h3 style="margin:26px 0 8px">Check your own writing</h3><div class="kontrol"><ul>${KONTROL[s.gorev].map(([k, t], i) => `<li><label><input type="checkbox" data-i="${i}"><span><span class="etiket" style="margin-right:8px">${k}</span>${t}</span></label></li>`).join('')}</ul></div>
      <div id="ai" style="margin-top:28px"></div></div>`;
    $$('.kontrol input', el).forEach(c => c.onchange = () => { kayit.tik = $$('.kontrol input:checked', el).length; kaydet(); });
    const ai = $('#ai', el);
    if (!D.aiKey) { ai.innerHTML = '<p class="ince kucuk">Want an examiner-style estimate? Add your own Claude API key in Settings to get band scores and rewritten sentences.</p>'; }
    else {
      ai.innerHTML = '<button class="btn ana" id="aiB">Get AI feedback</button><p class="ince kucuk" style="margin-top:8px">Sends your text to Anthropic with your key.</p>';
      $('#aiB', ai).onclick = async () => {
        ai.innerHTML = '<p class="ince">Reading your writing like an examiner…</p>';
        const tamSoru = s.soru + (s.veri ? `\n\nData shown in the visual:\n${s.veri()}` : '');
        const r = await AI.geriBildirim(D.aiKey, s.gorev, tamSoru, metin);
        if (!r.ok) { ai.innerHTML = `<p class="shu">${h(r.hata)}</p>`; return; }
        const o = r.sonuc; kayit.bant = o.genel; kaydet();
        ai.innerHTML = `<div class="giris"><span class="etiket">Estimated band</span><div class="genel-bant">${o.genel}</div>
          <div class="bant">${['TR', 'CC', 'LR', 'GRA'].map(k => `<div><b>${o.bandlar[k]}</b><span>${k}</span></div>`).join('')}</div>
          <h3 style="margin:22px 0 8px">What works</h3>${o.gucler.map(g => `<p class="not yesil">${h(g)}</p>`).join('')}
          <h3 style="margin:22px 0 8px">Three upgrades</h3>${o.oneriler.map(g => `<p class="not">${h(g)}</p>`).join('')}
          <h3 style="margin:22px 0 8px">Your sentences, one band higher</h3>${o.cumleler.map(c => `<div class="basamak"><span class="b" style="font-size:22px">↑</span><div><div class="c ince"><del>${h(c.once)}</del></div><div class="c">${h(c.sonra)}</div><div class="etiketler"><span>${h(c.neden)}</span></div></div></div>`).join('')}
          <p class="ince kucuk" style="margin-top:16px">An AI estimate, not an official score.</p></div>`;
      };
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
})();
