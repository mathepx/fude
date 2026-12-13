/* Task 1 (Academic): eight lessons. All data are illustrative, written for teaching. */
(() => {
  'use strict';
  const { h, $, $$, R, cizgi, cubuk, pasta, pastaCanlandir, vurgula, lejant, canliYaz, soru, karistir } = Fude;

  // ---------------------------------------------------------------- shared line graph
  const V1 = {
    baslik: 'Average weekly hours young people spent on three activities',
    x: ['2000', '2005', '2010', '2015', '2020'], yMax: 25, yAdim: 5, birim: '',
    seriler: [
      { ad: 'Television', renk: R.ai, v: [18, 17, 15, 11, 8] },
      { ad: 'Social media', renk: R.shu, v: [0, 2, 7, 14, 21], kay: -2 },
      { ad: 'Reading', renk: R.matcha, v: [6, 5.5, 5, 4.5, 4.5], kay: 6 }
    ]
  };
  Fude.V1 = V1;
  const grafik1 = (ek = {}) => cizgi({ ...V1, ...ek });

  const RAPOR = {
    giris: 'The line graph compares the average number of hours per week that young people devoted to watching television, using social media and reading between 2000 and 2020.',
    genel: 'Overall, social media went from being the least popular activity to the most popular, while television viewing declined steadily. Reading time remained the lowest of the three for most of the period and changed little.',
    b1: ['In 2000, young people spent around 18 hours a week watching television, far more than on reading (6 hours), and social media was virtually non-existent.', 'Over the next two decades, TV viewing fell continuously, dropping to just 8 hours by 2020.'],
    b2: ['Social media use, by contrast, grew dramatically.', 'After a slow start, it climbed to 7 hours in 2010 and overtook television in around 2013, before reaching a peak of 21 hours in 2020.', 'Meanwhile, reading time edged down from 6 to 4.5 hours, levelling off in the final five years.']
  };
  Fude.RAPOR1 = RAPOR;

  const KATMAN1 = [
    { id: 'giris', ad: 'Introduction', pim: 'Paraphrase', renk: R.ai, metin: RAPOR.giris, vurgu: { eksen: true, baslikVurgu: true },
      ne: 'One sentence that tells the reader <b>what</b> the chart measures, <b>who</b> or <b>where</b>, and <b>when</b>, in your own words.',
      formul: '<em>The line graph</em> <i>compares / illustrates</i> + <em>what is measured</em> + <i>for whom</i> + <em>time period</em>.',
      sinav: 'Task Achievement. Copied words from the question are not counted, so paraphrase. One sentence is enough.' },
    { id: 'genel', ad: 'Overview', pim: 'The big picture', renk: R.shu, metin: RAPOR.genel, vurgu: { ok: [[0, 0, 4, R.ai], [1, 0, 4, R.shu], [2, 0, 4, R.matcha]] },
      ne: 'The two or three things you would tell a friend in ten seconds: the main trends and the biggest contrast. <b>No numbers needed.</b>',
      formul: '<em>Overall,</em> + main feature 1 + <i>while / whereas</i> + main feature 2. (+ one more feature.)',
      sinav: 'The most important paragraph. Without a clear overview, Task Achievement is usually held at Band 5; a clear one opens the door to Band 7.' },
    { id: 'b1', ad: 'Body paragraph 1', pim: 'Details: the fall', renk: R.kin, metin: RAPOR.b1.join(' '), vurgu: { seri: [0, 2], halka: [[0, 0], [0, 4], [2, 0]] },
      ne: 'Evidence for the first part of the overview. Group the data so the reader can follow it: here, <b>the activity that fell</b>, compared with reading.',
      formul: '<i>Time marker</i> + <em>starting figures</em> + <i>comparison</i>. Then <em>trend verb</em> + <i>adverb</i> + <em>end figure</em>.',
      sinav: 'Select key figures and compare them. Listing every number is a common reason reports stay at Band 5–6.',
      alt: [
        { id: 'b1a', ad: 'Starting point', pim: 'Where it began', renk: R.kin, metin: RAPOR.b1[0], ne: 'Fix the picture at the start of the period and compare at once: <i>far more than</i>, <i>virtually non-existent</i>.', formul: '<i>In 2000,</i> + <em>subject</em> + past simple + <em>figure</em>, + comparison.' },
        { id: 'b1b', ad: 'Trend + end point', pim: 'Where it went', renk: R.ai, metin: RAPOR.b1[1], ne: 'One sentence carries the whole journey: a time phrase, a trend verb, an adverb and the final figure.', formul: '<i>Over the next two decades,</i> + <em>trend verb</em> + <i>adverb</i>, + <em>-ing clause</em> with the end figure.' }
      ] },
    { id: 'b2', ad: 'Body paragraph 2', pim: 'Details: the rise', renk: R.fuji, metin: RAPOR.b2.join(' '), vurgu: { seri: [1, 2], halka: [[1, 3], [1, 4]] },
      ne: 'Evidence for the second part of the overview: the activity that rose, and the key moment when it overtook TV.',
      formul: '<em>Contrast signal</em> + topic sentence, then the journey with <i>key moments</i>, then the minor trend with <em>Meanwhile,</em>.',
      sinav: 'Coherence and Cohesion: paragraphs that each have one clear job, linked with a few accurate signals (<i>by contrast</i>, <i>meanwhile</i>).',
      alt: [
        { id: 'b2a', ad: 'Topic sentence', pim: 'The headline', renk: R.fuji, metin: RAPOR.b2[0], ne: 'A short headline that sets up the paragraph and links it to the last one.', formul: '<em>Subject</em>, <i>by contrast,</i> + verb + adverb.' },
        { id: 'b2b', ad: 'The journey', pim: 'Key moments', renk: R.shu, metin: RAPOR.b2[1], ne: 'Shows the shape: a slow start, a crossing point and a peak. <i>Overtook</i> and <i>reaching a peak of</i> are precise, high-value verbs.', formul: '<i>After …,</i> + verb + <em>figure</em> + <i>and</i> + verb, <i>before</i> + <em>-ing</em> + figure.' },
        { id: 'b2c', ad: 'Minor trend', pim: 'The quiet line', renk: R.matcha, metin: RAPOR.b2[2], ne: 'Stable data still deserve a sentence. Small-change verbs keep it accurate: <i>edged down</i>, <i>levelled off</i>.', formul: '<em>Meanwhile,</em> + subject + <i>small-change verb</i> + from … to … , + <em>-ing clause</em>.' }
      ] }
  ];

  // ---------------------------------------------------------------- 1. anatomy
  Fude.ders({ id: 't1-anatomi', gorev: 1, ad: 'Anatomy of a report', ozet: 'Turn a Band 8 report in your hands and see what each part does.', dk: 8, sahneler: [
    { baslik: 'A report is built, not written',
      metin: '<p>This is a high-band answer to the line graph below. Watch it lift apart into its four layers.</p><p><b>Tap a layer</b> to see its job, its formula and what the examiner rewards. The chart lights up with the data that layer uses. Use <b>Tour</b> to go through all four.</p>',
      gorsel(el, ctx) {
        ctx.etkilesim.innerHTML = `<div id="panel"></div><div style="margin-top:18px">${grafik1({ hgt: 280 })}${lejant(V1.seriler)}</div>`;
        const svg = $('svg', ctx.etkilesim), panel = $('#panel', ctx.etkilesim);
        const a = Fude.anatomi(el, { katmanlar: KATMAN1, secince(k, ebeveyn, f) {
          const hedef = k || ebeveyn;
          vurgula(svg, hedef?.vurgu || (ebeveyn ? KATMAN1.find(x => x.id === ebeveyn.id)?.vurgu : {}));
          panel.innerHTML = k ? Fude.parcaPaneli(k, k.alt ? '<button class="btn" id="ac">Open into sentences →</button>' : '') : ebeveyn ? `<p class="ince giris">Inside <b>${h(ebeveyn.ad)}</b>: every sentence has its own job. Tap one.</p>` : '';
          $('#ac', panel)?.addEventListener('click', f.ac);
        } });
        return a.temizle;
      } },
    { baslik: 'Twenty minutes, four moves',
      metin: '<p>A strong report is planned before it is written. The examiner expects <b>at least 150 words</b>; most Band 7+ reports are 160–190.</p><p>Spend the first three minutes reading the chart and choosing your overview. The rest follows from that choice.</p>',
      gorsel(el) {
        const P = [[3, 'Read the chart, choose 2–3 main features', R.kul], [2, 'Introduction: paraphrase', R.ai], [3, 'Overview: the big picture', R.shu], [5, 'Body 1: grouped details', R.kin], [5, 'Body 2: grouped details', R.fuji], [2, 'Check: tense, numbers, articles', R.matcha]];
        let t = 0;
        el.innerHTML = `<div style="padding:28px 26px"><span class="etiket">20 minutes</span><div style="display:grid;gap:14px;margin-top:22px">${P.map(([dk, ad, r], i) => { const s = t; t += dk;
          return `<div style="display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center"><span class="serif ince">${s}′</span>
          <div style="position:relative;height:42px;border-radius:12px;background:var(--kart2);overflow:hidden"><div style="position:absolute;inset:0 auto 0 0;width:0;background:color-mix(in srgb, ${r} 30%, transparent);border-left:3px solid ${r};transition:width 1s var(--kolay) ${i * .25}s" data-w="${dk / 5 * 100}%"></div>
          <span style="position:relative;line-height:42px;padding-left:14px;font-size:14px">${ad} · ${dk} min</span></div></div>`; }).join('')}</div>
          <p class="ince kucuk" style="margin-top:22px">Reports under 150 words lose Task Achievement marks. Over 200 words usually means you are listing data instead of selecting it.</p></div>`;
        requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-w]', el).forEach(d => d.style.width = d.dataset.w)));
      } }
  ] });

  // ---------------------------------------------------------------- 2. read the chart
  Fude.ders({ id: 't1-oku', gorev: 1, ad: 'Read before you write', ozet: 'Title, units, time and the story the data tell.', dk: 6, sahneler: [
    { baslik: 'Let the chart draw itself',
      metin: '<p>Before writing a word, read the chart like a detective. Three questions:</p><p><b>1.</b> What is measured, and in what <b>unit</b>?<br><b>2.</b> What <b>time</b>, and so which tense?<br><b>3.</b> What is the <b>story</b>: what rises, falls, stays, crosses?</p>',
      gorsel(el) { el.innerHTML = `<div style="padding:24px">${grafik1()}${lejant(V1.seriler)}</div>`; } },
    { baslik: 'Title, axes, units',
      metin: '<p>The unit here is <b>hours per week</b>, an average, not a total, not a percentage. Mixing units is one of the most common accuracy errors.</p><p>The years run from <b>2000 to 2020</b>: finished time, so the report is in the <b>past simple</b>. If a chart shows projections (2030), use <i>is expected to / is predicted to</i>.</p>',
      gorsel(el) { el.innerHTML = `<div style="padding:24px">${grafik1()}</div>`; setTimeout(() => vurgula($('svg', el), { eksen: true, baslikVurgu: true }), 600); } },
    { baslik: 'Which line changed most?',
      metin: '<p>Tap your answer. The biggest change is almost always part of the overview.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:24px">${grafik1()}${lejant(V1.seriler)}</div>`; const svg = $('svg', el);
        soru(ctx.etkilesim, [
          { t: 'Television', neden: 'It fell by 10 hours, a big change, but not the biggest.' },
          { t: 'Social media', dogru: true, neden: 'From 0 to 21 hours: the largest change, and it ended as the most popular activity.' },
          { t: 'Reading', neden: 'Reading moved only 1.5 hours. It is the stable line.' }
        ], { sonra: () => vurgula(svg, { seri: [1], halka: [[1, 0], [1, 4]], ok: [[1, 0, 4, R.shu]] }) });
      } },
    { baslik: 'Find the story',
      metin: '<p>Group the lines by what they do. That grouping becomes your paragraphs:</p><p><b style="color:var(--shu)">Rose:</b> social media, +21<br><b style="color:var(--ai)">Fell:</b> television, −10<br><b style="color:var(--matcha)">Stayed low:</b> reading, −1.5</p><p class="not">The crossing point (around 2013) is a <b>key moment</b>. Examiners notice when you spot it.</p>',
      gorsel(el) {
        el.innerHTML = `<div style="padding:24px">${grafik1()}</div>`; const svg = $('svg', el);
        setTimeout(() => vurgula(svg, { ok: [[0, 0, 4, R.ai], [1, 0, 4, R.shu], [2, 0, 4, R.matcha]], notlar: [[318, 168, 'crossover ≈ 2013']] }), 2200);
      } }
  ] });

  // ---------------------------------------------------------------- 3. paraphrase
  const PARCA = [
    { a: ['The graph below', 'The line graph', 'The graph'], not: 'Name the chart type. Never write "below".' },
    { a: ['shows', 'compares', 'illustrates', 'gives information about'], not: '"Compares" works when there are several lines.' },
    { a: ['the average number of hours per week', 'the average weekly time', 'how many hours per week, on average,'], not: 'Keep the unit exact: average, per week.' },
    { a: ['young people spent on three activities', 'young people devoted to three pastimes', 'young people spent watching television, using social media and reading'], not: 'Naming the three activities is clearer than "three activities".' },
    { a: ['between 2000 and 2020.', 'from 2000 to 2020.', 'over a twenty-year period from 2000.'], not: 'Vary the time phrase; keep the dates.' }
  ];
  Fude.ders({ id: 't1-parafraz', gorev: 1, ad: 'Paraphrase the question', ozet: 'Your first sentence, in your own words, without changing the meaning.', dk: 5, sahneler: [
    { baslik: 'Tap a phrase to change it',
      metin: '<p>This is the question as the examiner wrote it. Your introduction says the same thing <b>in different words</b>.</p><p>Tap each coloured phrase. Change at least three before you continue.</p>',
      gorsel(el, ctx) {
        const sec = PARCA.map(() => 0), renk = [R.ai, R.shu, R.kin, R.fuji, R.matcha];
        el.innerHTML = `<div style="padding:34px 28px"><span class="etiket">Question</span><p class="serif" style="font-size:16px;color:var(--kul);margin:10px 0 30px">The graph below shows the average number of hours per week young people spent on three activities between 2000 and 2020.</p>
          <span class="etiket">Your introduction</span><div class="canli" id="cumle" style="margin-top:12px"></div><p class="kucuk ince" id="ipucu" style="margin-top:18px;min-height:3em"></p>
          <p class="kucuk" id="sayac"></p></div>`;
        const c = $('#cumle', el);
        function yaz(son) {
          c.innerHTML = PARCA.map((p, i) => `<button class="k${son === i ? ' yeni' : ''}" data-i="${i}" style="background:none;border:0;padding:0 1px;font:inherit;color:inherit;border-bottom:1.5px solid ${renk[i]};cursor:pointer">${h(p.a[sec[i]])}</button>`).join(' ');
          const n = sec.filter(Boolean).length;
          $('#sayac', el).innerHTML = n >= 3 ? '<span class="matcha">✓ Paraphrased. Same meaning, your words.</span>' : `<span class="ince">${n} of 3 changed</span>`;
        }
        c.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; sec[i] = (sec[i] + 1) % PARCA[i].a.length; yaz(i); $('#ipucu', el).textContent = PARCA[i].not; });
        yaz();
      } },
    { baslik: 'Which introduction is best?',
      metin: '<p>Paraphrasing can go wrong in two ways: copying, or changing the meaning.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:24px">${grafik1({ hgt: 260 })}</div>`;
        soru(ctx.etkilesim, [
          { t: 'The graph below shows the average number of hours per week young people spent on three activities between 2000 and 2020.', neden: 'Copied. Copied words are not assessed, so this sentence earns nothing.' },
          { t: 'The line graph reveals how young people became addicted to social media and stopped reading between 2000 and 2020.', neden: 'Changes the meaning: "addicted" and "stopped" are opinions the data do not show.' },
          { t: 'The line graph compares how many hours a week, on average, young people spent watching television, using social media and reading from 2000 to 2020.', dogru: true, neden: 'Same facts, new words, chart type named, unit kept exact.' }
        ]);
      } },
    { baslik: 'The rules in one card',
      metin: '<div class="formul"><em>Chart type</em> + <i>compares / illustrates / shows</i> + <em>what (with unit)</em> + <i>who / where</i> + <em>when</em>.</div><p>✓ Change words <b>and</b> structure where you can (noun → <i>how many</i> clause).<br>✓ Keep numbers, dates and units exact.<br>✗ No opinion, no "below", no data in the introduction.</p>' }
  ] });

  // ---------------------------------------------------------------- 4. overview
  Fude.ders({ id: 't1-genel', gorev: 1, ad: 'The overview', ozet: 'Zoom out. The paragraph that decides your band.', dk: 7, sahneler: [
    { baslik: 'Zoom out',
      metin: '<p>Step back until the numbers disappear and only the <b>shapes</b> remain. What you see from far away is your overview.</p><p>Here: one line climbs to the top, one slides down, one stays low.</p>',
      gorsel(el) {
        el.innerHTML = `<div style="padding:24px;transition:filter 1.2s, transform 1.2s var(--kolay)" id="z">${grafik1()}</div>`; const z = $('#z', el), svg = $('svg', el);
        const t = setTimeout(() => { z.style.transform = 'scale(.86)'; $$('.nokta, text', svg).forEach(n => { n.style.transition = 'opacity 1s'; n.style.opacity = .1; }); vurgula(svg, { ok: [[0, 0, 4, R.ai], [1, 0, 4, R.shu], [2, 0, 4, R.matcha]] }); }, 2600);
        return () => clearTimeout(t);
      } },
    { baslik: 'Choose the best overview',
      metin: '<p>One of these would reach Band 7 or higher.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:24px">${grafik1({ hgt: 260 })}${lejant(V1.seriler)}</div>`;
        soru(ctx.etkilesim, [
          { t: 'Overall, television was 18 hours in 2000 and 8 hours in 2020, social media was 0 and then 21, and reading was 6 and then 4.5.', neden: 'This is detail, not an overview. It lists figures and does not say what the big picture is.' },
          { t: 'Overall, social media increased a lot.', neden: 'True, but only one feature, and "a lot" is informal. An overview needs the main contrast.' },
          { t: 'Overall, social media rose to become the most popular of the three activities, while television viewing fell steadily and reading remained consistently low.', dogru: true, neden: 'Two main trends plus the stable line, compared in one sentence, with no unnecessary numbers.' }
        ]);
      } },
    { baslik: 'Build it from the big features',
      metin: '<p>Choose <b>exactly two</b> cards that belong in an overview.</p>',
      gorsel(el, ctx) {
        const K = [
          { t: 'Social media went from least to most popular', ok: 1, p: 'social media went from being the least popular activity to the most popular' },
          { t: 'Reading was 5.5 hours in 2005' },
          { t: 'TV viewing declined throughout the period', ok: 1, p: 'television viewing declined throughout the period' },
          { t: 'Social media reached 14 hours in 2015' }
        ];
        el.innerHTML = `<div style="padding:28px"><div class="cipler" id="kart">${K.map((k, i) => `<button class="cip" data-i="${i}">${k.t}</button>`).join('')}</div>
          <div class="canli" id="cik" style="margin-top:34px;font-size:21px"></div><p class="kucuk" id="gb"></p></div>`;
        const sec = new Set();
        $('#kart', el).onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; sec.has(i) ? sec.delete(i) : sec.size < 2 && sec.add(i); b.classList.toggle('on', sec.has(i));
          const S = [...sec].map(i => K[i]), iyi = S.length === 2 && S.every(k => k.ok);
          $('#cik', el).innerHTML = iyi ? `<span class="k yeni">Overall, ${S[0].p}, while ${S[1].p}.</span>` : '';
          $('#gb', el).innerHTML = S.length === 2 ? (iyi ? '<span class="matcha">✓ Two big features joined by <i>while</i>. That is an overview.</span>' : '<span class="shu">A single figure from one year is a detail. Save it for the body.</span>') : ''; };
      } }
  ] });

  // ---------------------------------------------------------------- 5. trend lab
  function egilim(bas, son, dalga, bicim, zaman, gelecek) {
    // size of change judged in percentage points on a 0–50 scale (relative change would exaggerate small bases)
    const fark = son - bas, pt = Math.abs(fark);
    const fmt = v => (Math.round(v * 10) / 10) + '%';
    const t = zaman === 0 ? (gelecek ? 'between 2020 and 2030' : 'between 2010 and 2020') : (gelecek ? 'over the coming decade' : 'over the decade');
    const ozne = 'the proportion of commuters who cycled';
    if (dalga) {
      const lo = fmt(Math.min(bas, son) - 6), hi = fmt(Math.max(bas, son) + 6);
      return bicim === 0
        ? [{ t: 'The figure', c: 'o' }, { t: gelecek ? 'is expected to fluctuate' : 'fluctuated', c: 'v' }, { t: `between ${lo} and ${hi}`, c: 'n' }, { t: t + '.', c: 'z' }]
        : [{ t: 'There', c: 'o' }, { t: gelecek ? 'are expected to be' : 'were', c: 'v' }, { t: 'considerable fluctuations', c: 'a' }, { t: 'in ' + ozne, c: 'o' }, { t: t + '.', c: 'z' }];
    }
    if (pt < 1.5) return bicim === 0
      ? [{ t: 'The figure', c: 'o' }, { t: gelecek ? 'is expected to remain' : 'remained', c: 'v' }, { t: 'stable', c: 'a' }, { t: `at around ${fmt(bas)}`, c: 'n' }, { t: t + '.', c: 'z' }]
      : [{ t: 'There', c: 'o' }, { t: gelecek ? 'is expected to be' : 'was', c: 'v' }, { t: 'little change', c: 'a' }, { t: 'in ' + ozne, c: 'o' }, { t: t + '.', c: 'z' }];
    const yuk = fark > 0;
    const sev = pt < 4 ? 0 : pt < 9 ? 1 : pt < 17 ? 2 : 3;
    const fiil = yuk ? ['rose', 'increased', 'climbed', pt >= 24 ? 'soared' : 'rose'][sev] : ['dipped', 'declined', 'fell', pt >= 18 ? 'plummeted' : 'fell'][sev];
    const fiilG = { rose: 'rise', increased: 'increase', climbed: 'climb', soared: 'soar', surged: 'surge', dipped: 'dip', declined: 'decline', fell: 'fall', plummeted: 'plummet', dropped: 'drop' }[fiil];
    const zarf = ['slightly', 'steadily', 'significantly', 'dramatically'][sev];
    const sifat = ['slight', 'steady', 'significant', 'dramatic'][sev], isim = yuk ? ['rise', 'increase', 'growth', 'surge'][sev] : ['dip', 'decline', 'fall', 'drop'][sev];
    const ft = `from ${fmt(bas)} to ${fmt(son)}`;
    return bicim === 0
      ? [{ t: 'The proportion of commuters who cycled', c: 'o' }, { t: gelecek ? `is expected to ${fiilG}` : fiil, c: 'v' }, ...(['soared', 'plummeted', 'surged'].includes(fiil) ? [] : [{ t: zarf, c: 'a' }]), { t: ft, c: 'n' }, { t: t + '.', c: 'z' }]
      : [{ t: 'There', c: 'o' }, { t: gelecek ? 'is expected to be' : 'was', c: 'v' }, { t: `a${/^[aeiou]/.test(sifat) ? 'n' : ''} ${sifat} ${isim}`, c: 'a' }, { t: 'in ' + ozne + ',', c: 'o' }, { t: ft, c: 'n' }, { t: t + '.', c: 'z' }];
  }
  Fude.egilim = egilim;
  const YRENK = { o: 'var(--ai)', v: 'var(--shu)', a: 'var(--kin)', n: 'var(--matcha)', z: 'var(--fuji)' };
  Fude.ders({ id: 't1-egilim', gorev: 1, ad: 'Trend Lab', ozet: 'Drag a line and watch the sentence rewrite itself.', dk: 8, sahneler: [
    { baslik: 'Drag the end of the line',
      metin: '<p>The size of a change decides the words. Drag the white point up or down.</p><p>The <b style="color:var(--shu)">verb</b> carries direction, the <b style="color:var(--kin)">adverb</b> carries size, and <b style="color:var(--matcha)">from … to …</b> carries the proof.</p>',
      gorsel(el, ctx) {
        const S = { son: 34, dalga: false, bicim: 0, zaman: 0, gelecek: false }, BAS = 20;
        el.innerHTML = `<div style="padding:22px 22px 26px"><svg class="grafik" viewBox="0 0 520 300" id="lab" style="touch-action:none">
          ${[0, 10, 20, 30, 40, 50].map(v => `<line class="izgara" x1="50" x2="500" y1="${260 - v * 4.4}" y2="${260 - v * 4.4}"/><text x="40" y="${264 - v * 4.4}" text-anchor="end">${v}%</text>`).join('')}
          <line class="eksen" x1="50" x2="500" y1="260" y2="260"/><text x="80" y="284" text-anchor="middle" id="y0">2010</text><text x="460" y="284" text-anchor="middle" id="y1">2020</text>
          <path id="yol" class="cizgi" stroke="var(--shu)" fill="none" style="stroke-width:3"/><circle cx="80" r="6" fill="var(--shu)" cy="${260 - BAS * 4.4}"/>
          <circle id="tut" cx="460" r="11" fill="var(--yazi)" style="cursor:ns-resize"/><circle id="tut2" cx="460" r="22" fill="none" stroke="var(--yazi)" opacity=".25" class="vurgu-halka" style="stroke:var(--yazi)"/>
          <text id="deger" x="476" style="fill:var(--yazi);font:300 18px var(--serif)"></text></svg>
          <div class="canli" id="c" style="margin-top:10px"></div><div class="yapi-satir" id="y"></div></div>`;
        ctx.etkilesim.innerHTML = `<div style="display:grid;gap:12px;margin-top:6px"><div class="cipler" data-k="bicim"><button class="cip on" data-v="0">Verb + adverb</button><button class="cip" data-v="1">There was + noun</button></div>
          <div class="cipler" data-k="dalga"><button class="cip on" data-v="0">Steady line</button><button class="cip" data-v="1">Fluctuating</button></div>
          <div class="cipler" data-k="gelecek"><button class="cip on" data-v="0">Past data</button><button class="cip" data-v="1">Projection</button></div>
          <div class="cipler" data-k="zaman"><button class="cip on" data-v="0">between … and …</button><button class="cip" data-v="1">over the decade</button></div></div>`;
        const svg = $('#lab', el), tut = $('#tut', el);
        function ciz() {
          const y = 260 - S.son * 4.4, y0 = 260 - BAS * 4.4;
          let d = `M80 ${y0}`;
          if (S.dalga) { for (let i = 1; i <= 8; i++) { const x = 80 + i * 47.5, t = y0 + (y - y0) * i / 8 + (i % 2 ? -26 : 22) * (i < 8 ? 1 : 0); d += ` L${x} ${t}`; } }
          else d += ` C${200} ${y0}, ${340} ${y}, 460 ${y}`;
          $('#yol', el).setAttribute('d', d); tut.setAttribute('cy', y); $('#tut2', el).setAttribute('cy', y);
          const dg = $('#deger', el); dg.setAttribute('y', y + 6); dg.textContent = Math.round(S.son) + '%';
          $('#y0', el).textContent = S.gelecek ? '2020' : '2010'; $('#y1', el).textContent = S.gelecek ? '2030' : '2020'; $('#yol', el).style.strokeDasharray = S.gelecek ? '6 7' : '';
          const P = egilim(BAS, Math.round(S.son), S.dalga, S.bicim, S.zaman, S.gelecek);
          canliYaz($('#c', el), P.map(p => ({ t: p.t, renk: YRENK[p.c] })));
          $('#y', el).innerHTML = [['o', 'Subject'], ['v', 'Verb / tense'], ['a', S.bicim ? 'Adjective + noun' : 'Adverb'], ['n', 'Data'], ['z', 'Time']].map(([k, ad]) => `<span class="on" style="--renk:${YRENK[k]}">${ad}</span>`).join('');
        }
        let surukle = false;
        const yakala = e => { const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 300; S.son = Math.max(0, Math.min(50, (260 - y) / 4.4)); ciz(); };
        svg.addEventListener('pointerdown', e => { surukle = true; svg.setPointerCapture(e.pointerId); yakala(e); });
        svg.addEventListener('pointermove', e => surukle && yakala(e));
        svg.addEventListener('pointerup', () => surukle = false);
        ctx.etkilesim.onclick = e => { const b = e.target.closest('.cip'); if (!b) return; const g = b.parentElement; $$('.cip', g).forEach(x => x.classList.toggle('on', x === b)); const k = g.dataset.k, v = +b.dataset.v; S[k] = k === 'dalga' || k === 'gelecek' ? !!v : v; ciz(); };
        ciz();
      } },
    { baslik: 'Size words, from small to huge',
      metin: '<p>Choose words that match the size of the change. Exaggerating a small change is an accuracy error, not a style choice.</p><div class="formul"><i>slightly · marginally</i> → <em>steadily · gradually</em> → <i>significantly · considerably</i> → <em>sharply · dramatically</em></div><p class="not">Strong verbs like <b>soar</b>, <b>surge</b> and <b>plummet</b> already contain the size: never write <i>soared dramatically</i>.</p><p>Movement nouns: <i>a slight dip, a steady rise, a significant fall, a dramatic surge</i>; flat lines: <i>remained stable, levelled off, plateaued</i>.</p>',
      gorsel(el) {
        const D = [['slightly', 3], ['steadily', 10], ['significantly', 22], ['dramatically', 40]];
        el.innerHTML = `<div style="padding:26px"><svg class="grafik ciz" viewBox="0 0 520 300">${D.map(([w, d], i) => { const x0 = 40 + i * 120, y0 = 230, y1 = 230 - d * 5;
          return `<g style="--gec:${i * .3}s;--uz:200"><path class="cizgi" d="M${x0} ${y0} L${x0 + 90} ${y1}" stroke="${[R.matcha, R.ai, R.kin, R.shu][i]}"/><text x="${x0 + 45}" y="270" text-anchor="middle" style="font:italic 400 14px var(--serif);fill:var(--yazi)">${w}</text></g>`; }).join('')}</svg></div>`;
      } },
    { baslik: 'Approximation: say numbers like a writer',
      metin: '<p>Exact figures are not always the best figures. Approximations show control of language and read naturally.</p><p>Drag the slider and watch the phrase change.</p>',
      gorsel(el) {
        el.innerHTML = `<div style="padding:34px 28px"><div class="genel-bant" id="sayi" style="font-size:84px">48%</div><input type="range" min="1" max="99" value="48" id="s" style="width:100%;margin:16px 0 26px"><div class="canli" id="c"></div></div>`;
        const s = $('#s', el), c = $('#c', el);
        const yaz = () => { const v = +s.value; $('#sayi', el).textContent = v + '%'; canliYaz(c, [{ t: Fude.oranIfade(v), renk: 'var(--shu)' }, { t: 'of respondents' }]); };
        s.oninput = yaz; yaz();
      } }
  ] });
  Fude.oranIfade = v => {
    const K = [[10, 'a tenth'], [20, 'a fifth'], [25, 'a quarter'], [100 / 3, 'a third'], [40, 'two-fifths'], [50, 'half'], [60, 'three-fifths'], [200 / 3, 'two-thirds'], [75, 'three-quarters'], [80, 'four-fifths'], [90, 'nine out of ten']];
    let en = K[0]; K.forEach(k => { if (Math.abs(k[0] - v) < Math.abs(en[0] - v)) en = k; });
    const f = v - en[0];
    if (Math.abs(f) <= .6) return (en[1] === 'half' ? 'exactly half' : `exactly ${en[1]}`);
    if (Math.abs(f) > 4) return v < 8 ? 'a tiny minority' : v > 92 ? 'the vast majority' : v > 50 ? `the majority (${v}%)` : `a minority (${v}%)`;
    return (f < 0 ? (f > -2 ? 'just under ' : 'nearly ') : (f < 2 ? 'just over ' : 'slightly more than ')) + en[1];
  };

  // ---------------------------------------------------------------- 6. compare
  Fude.PASTA = [{ ad: 'Housing', v: 34, renk: R.ai }, { ad: 'Food', v: 26, renk: R.shu }, { ad: 'Transport', v: 15, renk: R.kin }, { ad: 'Leisure', v: 12, renk: R.matcha }, { ad: 'Other', v: 13, renk: R.fuji }];
  const SEHIR = ['Northbridge', 'Lowmoor', 'Eastport', 'Kingsford', 'Ashwell'];
  const BIS = { baslik: 'Percentage of commuters who cycle to work, 2010 and 2020', kategoriler: SEHIR, yMax: 35, yAdim: 5, birim: '%',
    seriler: [{ ad: '2010', renk: R.ai, v: [12, 4, 22, 8, 15] }, { ad: '2020', renk: R.shu, v: [18, 5, 31, 6, 24] }] };
  Fude.BIS = BIS;
  function karsilastir(a, b) {
    const va = BIS.seriler[a.s].v[a.k], vb = BIS.seriler[b.s].v[b.k], adA = SEHIR[a.k], adB = SEHIR[b.k], yA = BIS.seriler[a.s].ad, yB = BIS.seriler[b.s].ad;
    if (a.k === b.k) { const fark = vb - va, ilk = a.s < b.s ? [va, vb] : [vb, va], d = ilk[1] - ilk[0];
      return [`In ${adA}, the share of cyclists ${d > 0 ? 'rose' : d < 0 ? 'fell' : 'stayed'} ${d ? `by ${Math.abs(d)} percentage points` : 'the same'}, from ${ilk[0]}% in 2010 to ${ilk[1]}% in 2020.`,
        d ? `This was ${d > 0 ? 'an increase' : 'a decrease'} of roughly ${Math.round(Math.abs(d) / ilk[0] * 100)}%.` : '', 'Careful: a change of 6 percentage points (12% → 18%) is a 50% increase. Do not mix the two.'].filter(Boolean); }
    const [yuk, dus, vy, vd, yy, yd] = va >= vb ? [adA, adB, va, vb, yA, yB] : [adB, adA, vb, va, yB, yA];
    const ayniYil = yA === yB, kat = vy / Math.max(vd, .1), katS = { 2: 'twice', 3: 'three times', 4: 'four times', 5: 'five times', 6: 'six times' }[Math.round(kat)];
    const out = [];
    if (vy === vd) out.push(`${yuk} and ${dus} recorded the same figure, at ${vy}%.`);
    else {
      out.push(`${ayniYil ? `In ${yy}, the` : 'The'} proportion in ${yuk}${ayniYil ? '' : ` in ${yy}`} (${vy}%) was ${katS && Math.abs(kat - Math.round(kat)) < .25 ? `${Math.abs(kat - Math.round(kat)) < .05 ? '' : 'roughly '}${katS} as high as` : `${vy - vd} percentage points higher than`} ${ayniYil ? 'that in ' : ''}${dus}${ayniYil ? '' : ` in ${yd}`} (${vd}%).`);
      out.push(`${yuk} had a ${kat > 2 ? 'far' : 'considerably'} higher rate of cycling${ayniYil ? '' : ''}, whereas ${dus} lagged behind at just ${vd}%.`);
      const tum = BIS.seriler[ayniYil ? a.s : 1].v; if (ayniYil && vy === Math.max(...tum)) out.push(`${yuk} had the highest proportion of cycling commuters in ${yy}.`);
      if (ayniYil && vd === Math.min(...tum)) out.push(`By contrast, ${dus} had the lowest.`);
    }
    return out;
  }
  Fude.ders({ id: 't1-karsilastir', gorev: 1, ad: 'Compare and contrast', ozet: 'Tap two bars and get five ways to compare them.', dk: 7, sahneler: [
    { baslik: 'Tap any two bars',
      metin: '<p>Bar charts reward <b>comparison</b>. Describing each bar on its own is not enough.</p><p>Tap two bars: the same city in two years, or two cities.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:24px">${cubuk(BIS)}${lejant(BIS.seriler)}</div>`;
        const svg = $('svg', el); let sec = [];
        ctx.etkilesim.innerHTML = '<div id="cumleler" class="model"></div>';
        svg.addEventListener('click', e => {
          const r = e.target.closest('.cubuk'); if (!r) return; const x = { k: +r.dataset.k, s: +r.dataset.s };
          sec = sec.length >= 2 ? [x] : [...sec, x];
          $$('.cubuk', svg).forEach(c => c.style.opacity = sec.some(s => s.k === +c.dataset.k && s.s === +c.dataset.s) ? 1 : sec.length ? .25 : 1);
          $('#cumleler', ctx.etkilesim).innerHTML = sec.length === 2 ? karsilastir(sec[0], sec[1]).map((c, i) => `<p class="p giris" style="animation-delay:${i * .12}s">${h(c)}</p>`).join('') : '<p class="ince">Now tap a second bar.</p>';
        });
        $$('.cubuk', svg).forEach(c => c.style.cursor = 'pointer');
      } },
    { baslik: 'The comparison toolkit',
      metin: '<div class="formul"><em>X is twice / three times as high as Y</em><br><i>X is 9 percentage points higher than Y</i><br><em>X had the highest proportion, whereas Y had the lowest</em><br><i>Compared with Y, X recorded a far higher figure</i><br><em>X, by contrast, …</em> · <i>Similarly, …</i> · <em>…, followed by Y (…%)</em></div><p class="not">Use <b>percentage points</b> for the gap between two percentages, and <b>per cent</b> for relative change. Examiners notice this.</p>',
      gorsel(el) { el.innerHTML = `<div style="padding:24px">${cubuk({ ...BIS, seriler: [BIS.seriler[1]] })}</div>`; setTimeout(() => { const s = $('svg', el); $$('.cubuk', s).forEach(c => c.style.opacity = [0, 2].includes(+c.dataset.k) ? 1 : .25); }, 1400); } },
    { baslik: 'Proportions in a pie',
      metin: '<p>Pie charts are about shares of a whole. Tap a slice to hear it described the way a high-band writer would.</p>',
      gorsel(el, ctx) {
        const D = Fude.PASTA;
        el.innerHTML = `<div style="padding:28px"><span class="etiket">Household spending, Country X</span>${pasta(D)}</div>`;
        const svg = $('svg', el); pastaCanlandir(svg);
        ctx.etkilesim.innerHTML = '<div class="canli" id="c" style="font-size:20px"><span class="ince">Tap a slice.</span></div>';
        svg.addEventListener('click', e => { const t = e.target.closest('[data-i]'); if (!t) return; const i = +t.dataset.i, d = D[i];
          $$('.dilim, .pasta-ad', svg).forEach(x => x.style.opacity = +x.dataset.i === i ? 1 : .3);
          const sira = [...D].sort((a, b) => b.v - a.v).indexOf(d);
          canliYaz($('#c', ctx.etkilesim), [{ t: d.ad, renk: d.renk }, { t: sira === 0 ? 'accounted for the largest share,' : sira === D.length - 1 ? 'made up the smallest proportion,' : 'represented' }, { t: Fude.oranIfade(d.v), renk: 'var(--shu)' }, { t: `(${d.v}%)` }, { t: sira === 0 ? 'of household spending.' : 'of the total.' }]); });
        $$('.dilim, .pasta-ad', svg).forEach(c => c.style.cursor = 'pointer');
      } }
  ] });

  // ---------------------------------------------------------------- 7. process
  const ASAMA = [
    ['Collected', 'Used bottles are collected from bottle banks.', 'Lorries collect used bottles from bottle banks.'],
    ['Transported', 'They are then taken to a recycling plant.', 'Drivers then take them to a recycling plant.'],
    ['Sorted', 'At the plant, the glass is sorted by colour.', 'At the plant, workers sort the glass by colour.'],
    ['Washed', 'It is washed to remove labels and dirt.', 'Machines wash it to remove labels and dirt.'],
    ['Crushed', 'Next, it is crushed into small pieces called cullet.', 'Next, a crusher breaks it into small pieces called cullet.'],
    ['Melted', 'The cullet is melted in a furnace at 1,500°C.', 'A furnace melts the cullet at 1,500°C.'],
    ['Moulded', 'The liquid glass is moulded into new bottles.', 'Moulds shape the liquid glass into new bottles.'],
    ['Delivered', 'Finally, the new bottles are delivered to shops.', 'Finally, lorries deliver the new bottles to shops.']
  ];
  function surecSvg() {
    const n = ASAMA.length, cx = 260, cy = 165, rx = 205, ry = 120;
    const P = ASAMA.map((_, i) => { const a = -Math.PI / 2 + i / n * Math.PI * 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    let s = `<svg class="grafik" viewBox="0 0 520 330"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--cizgi)" stroke-dasharray="3 6"/>
      <text x="${cx}" y="${cy - 6}" text-anchor="middle" style="font:300 22px var(--serif);fill:var(--yazi)">Glass recycling</text><text x="${cx}" y="${cy + 18}" text-anchor="middle">8 stages · a cycle</text>`;
    P.forEach(([x, y], i) => { s += `<g class="asama" data-i="${i}" style="transition:opacity .4s"><circle cx="${x}" cy="${y}" r="21" fill="var(--kart2)" stroke="var(--cizgi)" style="transition:all .4s"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font:400 14px var(--serif);fill:var(--yazi)">${i + 1}</text>
      <text x="${x}" y="${y + (y < cy ? -30 : 40)}" text-anchor="middle" style="font:500 10.5px var(--sans);letter-spacing:.12em;text-transform:uppercase">${ASAMA[i][0]}</text></g>`; });
    s += `<circle id="tasiyici" r="7" fill="var(--shu)" cx="${P[0][0]}" cy="${P[0][1]}" style="transition:cx .9s var(--kolay), cy .9s var(--kolay)"/></svg>`;
    return { s, P };
  }
  Fude.surecSvg = surecSvg; Fude.ASAMA = ASAMA;
  Fude.ders({ id: 't1-surec', gorev: 1, ad: 'Process diagrams', ozet: 'Stages, sequence and the passive voice, in motion.', dk: 7, sahneler: [
    { baslik: 'Follow the cycle',
      metin: '<p>A process has no numbers, so the language does all the work: <b>passive verbs</b> (the bottles <i>are collected</i>) and <b>sequence words</b> (<i>then, next, after that, finally</i>).</p><p>Watch one bottle travel through all eight stages.</p>',
      gorsel(el, ctx) {
        const { s, P } = surecSvg(); el.innerHTML = `<div style="padding:22px">${s}</div>`;
        ctx.etkilesim.innerHTML = '<div class="canli" id="c" style="font-size:20px;min-height:4em"></div>';
        let i = 0, z; const adim = () => { if (!el.isConnected) return;
          $$('.asama', el).forEach(g => { const k = +g.dataset.i, c = $('circle', g); c.style.stroke = k === i ? 'var(--shu)' : k < i ? 'var(--kul)' : 'var(--cizgi)'; c.style.fill = k === i ? 'color-mix(in srgb, var(--shu) 22%, var(--kart2))' : 'var(--kart2)'; });
          const t = $('#tasiyici', el); t.setAttribute('cx', P[i][0]); t.setAttribute('cy', P[i][1]);
          canliYaz($('#c', ctx.etkilesim), [{ t: `${i + 1}.`, c: 'yapi' }, { t: ASAMA[i][1] }]);
          i = (i + 1) % ASAMA.length; z = setTimeout(adim, 2400); };
        adim(); return () => clearTimeout(z);
      } },
    { baslik: 'Active becomes passive',
      metin: '<p>In a process, <b>what happens</b> matters more than <b>who does it</b>. Tap <b>Transform</b> to move the object to the front.</p><div class="formul"><em>object</em> + <i>am / is / are</i> + <em>past participle</em> (+ by … only if useful)</div>',
      gorsel(el) {
        let i = 0, pasif = false;
        el.innerHTML = `<div style="padding:34px 28px"><span class="etiket" id="et">Active</span><div class="canli" id="c" style="margin:14px 0 26px;font-size:26px"></div>
          <div class="sira"><button class="btn ana" id="don">Transform</button><button class="btn yalin" id="sonr">Next sentence →</button></div><p class="kucuk ince" id="acik" style="margin-top:20px"></p></div>`;
        const yaz = () => { const [ad, p, a] = ASAMA[i]; $('#et', el).textContent = pasif ? 'Passive' : 'Active';
          canliYaz($('#c', el), (pasif ? p : a).split(' ').map(w => ({ t: w })));
          $('#acik', el).textContent = pasif ? `The doer (${a.split(' ').slice(0, 2).join(' ').replace(/,$/, '').toLowerCase()}…) disappears: it is obvious or unimportant. The stage, "${ad.toLowerCase()}", becomes the verb.` : ''; };
        $('#don', el).onclick = () => { pasif = !pasif; $('#don', el).textContent = pasif ? 'Back to active' : 'Transform'; yaz(); };
        $('#sonr', el).onclick = () => { i = (i + 1) % ASAMA.length; pasif = false; $('#don', el).textContent = 'Transform'; $('#c', el)._once = null; yaz(); };
        yaz();
      } },
    { baslik: 'The process overview',
      metin: '<p>A process overview counts the stages and names the beginning and end. Which one works?</p>',
      gorsel(el, ctx) {
        const { s } = surecSvg(); el.innerHTML = `<div style="padding:22px">${s}</div>`;
        soru(ctx.etkilesim, [
          { t: 'Overall, glass recycling is very important for the environment.', neden: 'An opinion, and not in the diagram. Task 1 reports only what is shown.' },
          { t: 'Overall, the process consists of eight stages, beginning with the collection of used bottles and ending with the delivery of new bottles to shops.', dogru: true, neden: 'Counts the stages and frames the whole cycle, start to end, with nominalised verbs (<i>collection</i>, <i>delivery</i>).' },
          { t: 'Overall, first the bottles are collected, then they are taken to a plant, then they are sorted.', neden: 'This is the body, not an overview: it starts listing steps.' }
        ]);
      } }
  ] });

  // ---------------------------------------------------------------- 8. maps
  const DEGISIM = [
    { id: 'orman', ad: 'Forest → housing', c: 'The forest to the north-east of the village was cleared to make way for a housing estate.' },
    { id: 'tarla', ad: 'Farmland → shops', c: 'The farmland in the south was replaced by a supermarket and a car park.' },
    { id: 'yol', ad: 'Road extended', c: 'The main road was extended eastwards, and a new bridge was built across the river.' },
    { id: 'okul', ad: 'School enlarged', c: 'The school in the village centre was enlarged, doubling in size.' },
    { id: 'park', ad: 'New park', c: 'A park was created along the western bank of the river.' }
  ];
  function harita() {
    return `<svg class="grafik" viewBox="0 0 520 340" id="harita">
      <rect x="10" y="10" width="500" height="320" rx="16" fill="var(--kart2)"/>
      <path d="M230 10 C 210 90, 270 140, 240 210 S 230 300, 250 330" fill="none" stroke="var(--ai)" stroke-width="16" opacity=".55" stroke-linecap="round"/>
      <text x="262" y="40" style="font:italic 12px var(--serif)">River</text>
      <g data-yil="0" data-d="orman" class="hg">${Array.from({ length: 9 }, (_, i) => `<circle cx="${340 + (i % 3) * 40}" cy="${50 + Math.floor(i / 3) * 34}" r="15" fill="var(--matcha)" opacity=".75"/>`).join('')}<text x="380" y="160" text-anchor="middle">Forest</text></g>
      <g data-yil="1" data-d="orman" class="hg">${Array.from({ length: 8 }, (_, i) => `<rect x="${318 + (i % 4) * 36}" y="${44 + Math.floor(i / 4) * 44}" width="26" height="26" rx="4" fill="var(--kin)" opacity=".8"/>`).join('')}<text x="378" y="160" text-anchor="middle">Housing estate</text></g>
      <g data-yil="0" data-d="tarla" class="hg"><rect x="300" y="226" width="190" height="86" rx="8" fill="none" stroke="var(--matcha)" stroke-dasharray="2 7" stroke-width="2"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${312 + i * 30}" y1="236" x2="${312 + i * 30}" y2="302" stroke="var(--matcha)" opacity=".5"/>`).join('')}<text x="395" y="330" text-anchor="middle">Farmland</text></g>
      <g data-yil="1" data-d="tarla" class="hg"><rect x="300" y="226" width="96" height="70" rx="6" fill="var(--shu)" opacity=".75"/><text x="348" y="266" text-anchor="middle" style="fill:#fff">Supermarket</text><rect x="404" y="226" width="86" height="70" rx="6" fill="none" stroke="var(--kul)"/>${[0, 1, 2].map(i => `<line x1="${414 + i * 26}" y1="236" x2="${414 + i * 26}" y2="286" stroke="var(--kul)"/>`).join('')}<text x="447" y="314" text-anchor="middle">Car park</text></g>
      <path d="M10 190 L 230 190" stroke="var(--yazi)" stroke-width="6" opacity=".5"/><text x="60" y="180">Main road</text>
      <g data-yil="1" data-d="yol" class="hg"><path d="M230 190 L 510 190" stroke="var(--yazi)" stroke-width="6" opacity=".5"/><rect x="222" y="182" width="36" height="16" rx="3" fill="var(--yazi)" opacity=".8"/><text x="240" y="216" text-anchor="middle">Bridge</text></g>
      <g data-d="okul"><rect x="110" y="215" width="50" height="40" rx="5" fill="var(--fuji)" opacity=".8" id="okul" style="transition:width .9s var(--kolay)"/><text x="135" y="275" text-anchor="middle">School</text></g>
      <g data-yil="1" data-d="park" class="hg">${Array.from({ length: 5 }, (_, i) => `<circle cx="${170 + (i % 2) * 22}" cy="${40 + i * 26}" r="9" fill="var(--matcha)" opacity=".6"/>`).join('')}<text x="160" y="190" text-anchor="end" style="display:none">Park</text><text x="150" y="70" text-anchor="end">Park</text></g>
      <g transform="translate(40 312)"><path d="M0 -18 L5 0 L0 -4 L-5 0 Z" fill="var(--yazi)"/><text y="14" text-anchor="middle">N</text></g>
      <text x="30" y="40" id="yil" style="font:200 30px var(--serif);fill:var(--yazi)">2000</text></svg>`;
  }
  function haritaYil(el, y) {
    $$('.hg', el).forEach(g => { g.style.transition = 'opacity .9s'; g.style.opacity = +g.dataset.yil === y ? 1 : 0; });
    $('#okul', el).setAttribute('width', y ? 100 : 50); $('#yil', el).textContent = y ? 'Today' : '2000';
  }
  Fude.ders({ id: 't1-harita', gorev: 1, ad: 'Maps', ozet: 'Watch a village change and describe what moved, appeared and disappeared.', dk: 7, sahneler: [
    { baslik: 'Then and now',
      metin: '<p>Map questions compare two moments. Slide through time and notice everything that changed.</p><p>The language is mostly <b>passive past simple</b>: <i>was cleared, was replaced by, was built, was extended</i>.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:22px">${harita()}<input type="range" min="0" max="1" step="1" value="0" id="s" style="width:100%;margin-top:12px" aria-label="Year"></div>`;
        haritaYil(el, 0); $('#s', el).oninput = e => haritaYil(el, +e.target.value);
        let y = 0; const z = setInterval(() => { if (!el.isConnected) return; y = 1 - y; $('#s', el).value = y; haritaYil(el, y); }, 3200);
        return () => clearInterval(z);
      } },
    { baslik: 'Tap a change',
      metin: '<p>Each change becomes one precise sentence. Notice the location phrase in every one.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:22px">${harita()}</div>`; haritaYil(el, 1);
        ctx.etkilesim.innerHTML = `<div class="cipler">${DEGISIM.map(d => `<button class="cip" data-d="${d.id}">${d.ad}</button>`).join('')}</div><div class="canli" id="c" style="margin-top:20px;font-size:20px"></div>`;
        ctx.etkilesim.onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; const d = DEGISIM.find(x => x.id === b.dataset.d);
          $$('.cip', ctx.etkilesim).forEach(x => x.classList.toggle('on', x === b));
          $$('#harita > g[data-d]', el).forEach(g => g.style.filter = g.dataset.d === d.id ? 'drop-shadow(0 0 8px var(--shu))' : '');
          $$('#harita > g[data-d]', el).forEach(g => { if (g.dataset.yil !== '0') g.style.opacity = g.dataset.d === d.id || !g.dataset.yil ? 1 : .35; });
          canliYaz($('#c', ctx.etkilesim), d.c.split(' ').map(w => ({ t: w }))); };
      } },
    { baslik: 'Where things are',
      metin: '<div class="formul"><em>to the north / south-east of</em> the village · <i>in the centre</i> · <em>along</em> the river · <i>across</i> the river · <em>next to / opposite</em> the school · <i>on the western bank</i></div><p>Then choose the best overview.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:22px">${harita()}</div>`; haritaYil(el, 1);
        soru(ctx.etkilesim, [
          { t: 'Overall, Ferndale became much more developed, with natural areas giving way to housing, shops and improved transport links.', dogru: true, neden: 'One clear sentence about the direction of change: rural → developed.' },
          { t: 'Overall, a supermarket was built.', neden: 'Only one change. The overview should describe the general transformation.' },
          { t: 'Overall, the changes were bad for nature and the village is worse now.', neden: 'An opinion. Task 1 describes; it does not judge.' }
        ]);
      } }
  ] });
})();
