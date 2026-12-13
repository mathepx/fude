/* Task 2: seven lessons. Model essay and examples are original, written for teaching. */
(() => {
  'use strict';
  const { h, $, $$, R, canliYaz, soru } = Fude;

  const SORU = 'Some people believe that universities should mainly prepare students for employment, while others think their main role is to provide knowledge for its own sake. Discuss both views and give your own opinion.';
  const M = {
    giris: ['Universities have long been seen as places of learning, but there is growing debate about their purpose.', 'While some argue that higher education should focus on equipping students for the job market, others believe it should value knowledge for its own sake.', 'In my view, the best universities do both, although employability should not come at the expense of intellectual depth.'],
    b1: ['Those who favour a career-focused approach point to the rising cost of a degree.', 'Since many students graduate with considerable debt, they reasonably expect their studies to lead to stable, well-paid employment.', 'Courses that include work placements, such as engineering degrees with a year in industry, often produce graduates who find jobs more quickly.', 'From this perspective, a university that ignores the labour market is failing the very people who fund it.'],
    b2: ['On the other hand, there are strong reasons to protect learning that has no obvious commercial value.', 'Subjects such as philosophy and history develop the ability to question assumptions and analyse complex problems, skills that employers themselves increasingly seek.', 'Moreover, many scientific breakthroughs, including the theoretical foundations of computing, grew out of curiosity-driven research rather than any immediate practical goal.', 'I would therefore argue that pursuing knowledge for its own sake is not a luxury but an investment whose returns are simply harder to predict.'],
    son: ['In conclusion, although preparing students for work is a legitimate aim of higher education, it should not be the only one.', 'Universities serve society best when they combine practical training with the freedom to explore ideas.']
  };
  Fude.MAKALE = { SORU, M };
  const PEEL = (dizi, renk, ek) => [
    { id: 'ts', ad: 'Topic sentence', pim: 'Point', renk: renk[0], metin: dizi[0], ne: 'One sentence that states the paragraph\'s single main idea. Everything after it serves this sentence.', formul: '<em>Signal</em> + <i>whose view / which idea</i> + <em>the main reason</em>.', sinav: 'Coherence and Cohesion: "each paragraph has a clear central topic" is part of the Band 7 description.' },
    { id: 'ex', ad: 'Explanation', pim: 'Explain', renk: renk[1], metin: dizi[1], ne: 'Answer the reader\'s silent question: <b>why?</b> This is where you extend the idea, and extension is what separates Band 6 from Band 7.', formul: '<i>Since / because / as</i> + cause, + <em>result</em>.' },
    { id: 'ornek', ad: 'Example', pim: 'Evidence', renk: renk[2], metin: dizi[2], ne: 'Make the idea concrete. A specific, believable example beats a vague one. It does not need statistics; it needs to be <b>specific</b>.', formul: '<em>such as / for instance / a case in point is</em> + specific case.' },
    { id: 'baglan', ad: ek || 'Link', pim: ek ? 'Your view' : 'Link back', renk: renk[3], metin: dizi[3], ne: ek ? 'The paragraph ends by connecting back to your own position. This keeps your opinion clear throughout, as the question asks.' : 'Close the loop: show how the paragraph answers the question.', formul: '<i>From this perspective, / I would therefore argue that</i> + consequence for the question.' }
  ];
  const KATMAN2 = [
    { id: 'giris', ad: 'Introduction', pim: 'Frame + position', renk: R.ai, metin: M.giris.join(' '),
      ne: 'Three moves: a sentence of <b>background</b>, a <b>paraphrase</b> of both views, and your <b>thesis</b>: the answer to the question in one sentence.',
      formul: '<i>Background</i> → <em>While some argue …, others believe …</em> → <i>In my view,</i> + clear position.', sinav: 'Task Response: "presents a clear position throughout" starts here. Answer the question in the first paragraph.',
      alt: [
        { id: 'arka', ad: 'Background', pim: 'Context', renk: R.kul, metin: M.giris[0], ne: 'A general but relevant opening. Avoid memorised openers like "Nowadays, this is a hot topic".', formul: '<i>X has long been seen as …, but</i> + current debate.' },
        { id: 'para', ad: 'Paraphrase', pim: 'Both views', renk: R.ai, metin: M.giris[1], ne: 'Restate the two views in your own words, joined with <i>while</i>.', formul: '<em>While some argue that</em> …, <em>others believe</em> ….' },
        { id: 'tez', ad: 'Thesis', pim: 'Your answer', renk: R.shu, metin: M.giris[2], ne: 'Your position, stated early and clearly. A balanced position is fine if it is <b>specific</b>: here, "both, but not at the expense of depth".', formul: '<em>In my view,</em> + position + <i>although</i> + condition.' }
      ] },
    { id: 'b1', ad: 'Body paragraph 1', pim: 'View A', renk: R.kin, metin: M.b1.join(' '), ne: 'The first view, explained fairly and fully. Four moves: <b>point, explain, example, link</b>.', formul: 'P → E → E → L', sinav: 'Task Response: main ideas are "extended and supported". One idea developed well beats three ideas listed.', alt: PEEL(M.b1, [R.kin, R.ai, R.matcha, R.fuji]) },
    { id: 'b2', ad: 'Body paragraph 2', pim: 'View B + you', renk: R.fuji, metin: M.b2.join(' '), ne: 'The second view, and here the writer\'s own opinion comes in, because the question asks for it.', formul: '<em>On the other hand,</em> + P → E → E → <i>I would therefore argue</i>', alt: PEEL(M.b2, [R.fuji, R.ai, R.matcha, R.shu], 'Opinion') },
    { id: 'son', ad: 'Conclusion', pim: 'Close', renk: R.matcha, metin: M.son.join(' '), ne: 'Restate your position in fresh words and leave a final thought. <b>No new arguments.</b>',
      formul: '<em>In conclusion,</em> + <i>although</i> + concession, + position. + final thought.', sinav: 'A conclusion that contradicts the introduction breaks the "clear position throughout" requirement.',
      alt: [
        { id: 'k1', ad: 'Position restated', pim: 'Answer again', renk: R.shu, metin: M.son[0], ne: 'The same position as the thesis, in different words.' },
        { id: 'k2', ad: 'Final thought', pim: 'Last word', renk: R.matcha, metin: M.son[1], ne: 'A wider, memorable closing sentence that follows from everything above.' }
      ] }
  ];

  // ---------------------------------------------------------------- 1. anatomy
  Fude.ders({ id: 't2-anatomi', gorev: 2, ad: 'Anatomy of an essay', ozet: 'An essay in 3D. Open a paragraph and look inside.', dk: 10, sahneler: [
    { baslik: 'Four chambers, one argument',
      metin: `<p class="serif ince" style="font-size:14.5px">${SORU}</p><p>This high-band answer has four paragraphs, and each one has an internal structure. Tap a layer, then <b>open it</b> to see the sentences inside, the way you would open a chamber of the heart.</p>`,
      gorsel(el, ctx) {
        ctx.etkilesim.innerHTML = '<div id="panel"></div>';
        const panel = $('#panel', ctx.etkilesim);
        const a = Fude.anatomi(el, { katmanlar: KATMAN2, ipucu: 'Drag to turn · tap a paragraph', secince(k, ebeveyn, f) {
          panel.innerHTML = k ? Fude.parcaPaneli(k, k.alt ? '<button class="btn" id="ac">Open the paragraph →</button>' : '') : ebeveyn ? `<p class="ince giris">Inside <b>${h(ebeveyn.ad)}</b>. Tap each sentence to see what it does.</p>` : '';
          $('#ac', panel)?.addEventListener('click', f.ac);
        } });
        return a.temizle;
      } },
    { baslik: 'Forty minutes, five moves',
      metin: '<p>Task 2 is worth <b>twice as much</b> as Task 1, so give it 40 minutes and at least <b>250 words</b>. Most Band 7+ essays are 270–320 words.</p><p>The five minutes of planning are not lost time. They are where the band is decided.</p>',
      gorsel(el) {
        const P = [[5, 'Decode the question, choose position, plan 2 ideas', R.kul], [5, 'Introduction', R.ai], [11, 'Body 1: P–E–E–L', R.kin], [11, 'Body 2: P–E–E–L', R.fuji], [4, 'Conclusion', R.matcha], [4, 'Check: articles, agreement, spelling', R.shu]];
        let t = 0;
        el.innerHTML = `<div style="padding:28px 26px"><span class="etiket">40 minutes</span><div style="display:grid;gap:14px;margin-top:22px">${P.map(([dk, ad, r], i) => { const s = t; t += dk;
          return `<div style="display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center"><span class="serif ince">${s}′</span><div style="position:relative;height:42px;border-radius:12px;background:var(--kart2);overflow:hidden"><div style="position:absolute;inset:0 auto 0 0;width:0;background:color-mix(in srgb, ${r} 30%, transparent);border-left:3px solid ${r};transition:width 1s var(--kolay) ${i * .25}s" data-w="${dk / 11 * 100}%"></div><span style="position:relative;line-height:42px;padding-left:14px;font-size:14px">${ad} · ${dk} min</span></div></div>`; }).join('')}</div></div>`;
        requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-w]', el).forEach(d => d.style.width = d.dataset.w)));
      } }
  ] });

  // ---------------------------------------------------------------- 2. decode
  const TIPLER = [
    { id: 'gorus', ad: 'Opinion', s: 'Some people think that [t:governments should make public transport free]. [i:To what extent do you agree or disagree?]', plan: [['Intro + your position', R.ai], ['Reason 1', R.kin], ['Reason 2 (or concession)', R.fuji], ['Conclusion: same position', R.matcha]], not: 'Your opinion must be clear from the introduction to the conclusion. "To what extent" lets you partly agree, but say how far.' },
    { id: 'tartis', ad: 'Discussion', s: 'Some people believe that [t:children should start school at four], while others think [t:they should wait until seven]. [i:Discuss both views and give your own opinion.]', plan: [['Intro: both views + your view', R.ai], ['View A', R.kin], ['View B', R.fuji], ['Conclusion', R.matcha]], not: 'Three jobs: explain A, explain B, give your opinion. Missing any one limits Task Response.' },
    { id: 'avantaj', ad: 'Advantages / Disadvantages', s: 'More people are [t:working from home]. [i:Do the advantages of this outweigh the disadvantages?]', plan: [['Intro + which outweighs', R.ai], ['The weaker side', R.kin], ['The stronger side', R.fuji], ['Conclusion', R.matcha]], not: '"Outweigh" asks for a judgement. Saying "there are pros and cons" does not answer it.' },
    { id: 'sorun', ad: 'Problem / Solution', s: '[t:Many city centres are losing their shops]. [i:What are the causes of this problem, and what can be done to solve it?]', plan: [['Intro', R.ai], ['Causes', R.kin], ['Solutions (linked to causes)', R.fuji], ['Conclusion', R.matcha]], not: 'Best essays match each solution to a cause they explained.' },
    { id: 'iki', ad: 'Two-part question', s: '[t:Young people today often change jobs]. [i:Why is this? Is it a positive or negative development?]', plan: [['Intro: answer both', R.ai], ['Question 1: why', R.kin], ['Question 2: positive or negative', R.fuji], ['Conclusion', R.matcha]], not: 'Two questions, two answers. Give each its own paragraph.' }
  ];
  const isaretle = s => h(s).replace(/\[t:(.*?)\]/g, '<mark style="--renk:var(--ai)">$1</mark>').replace(/\[i:(.*?)\]/g, '<mark style="--renk:var(--shu)">$1</mark>');
  Fude.ders({ id: 't2-coz', gorev: 2, ad: 'Decode the question', ozet: 'Five question types, five blueprints.', dk: 7, sahneler: [
    { baslik: 'Every question tells you its shape',
      metin: '<p>Underline the <b style="color:var(--ai)">topic</b> and the <b style="color:var(--shu)">instruction</b>. The instruction decides the plan.</p>',
      gorsel(el, ctx) {
        ctx.etkilesim.innerHTML = `<div class="cipler">${TIPLER.map((t, i) => `<button class="cip${i ? '' : ' on'}" data-i="${i}">${t.ad}</button>`).join('')}</div>`;
        function goster(i) { const t = TIPLER[i];
          el.innerHTML = `<div style="padding:30px 26px"><p class="serif giris" style="font-size:19px;line-height:1.6">${isaretle(t.s)}</p>
            <span class="etiket" style="display:block;margin:28px 0 12px">Blueprint</span><div style="display:grid;gap:8px">${t.plan.map(([ad, r], k) => `<div class="giris" style="animation-delay:${.15 + k * .12}s;padding:14px 16px;border-radius:12px;background:color-mix(in srgb, ${r} 14%, var(--kart2));border-left:3px solid ${r}">${ad}</div>`).join('')}</div>
            <p class="not giris" style="animation-delay:.7s;margin-top:20px">${t.not}</p></div>`; }
        ctx.etkilesim.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; $$('.cip', ctx.etkilesim).forEach(x => x.classList.toggle('on', x === b)); goster(+b.dataset.i); };
        goster(0);
      } },
    { baslik: 'Quick check',
      metin: '<p>What type is this question?</p><p class="serif" style="font-size:17px">"Some people say that <b>social media has made people less sociable</b>. <b>To what extent do you agree or disagree?</b>"</p>',
      gorsel: null,
      etkilesim: true }
  ] });
  // the quiz scene has no visual; its choices go into the narration
  Fude.dersBul('t2-coz').sahneler[1].gorsel = (el, ctx) => { el.parentElement && (el.style.display = 'none');
    soru(ctx.etkilesim, [{ t: 'Discussion', neden: 'Discussion questions present two views. This one presents one claim.' }, { t: 'Opinion', dogru: true, neden: '"To what extent do you agree" = opinion essay. Decide how far you agree and keep that position throughout.' }, { t: 'Problem / Solution', neden: 'No solutions are asked for.' }]); return null; };

  // ---------------------------------------------------------------- 3. position
  const KONUM = [
    { ad: 'Completely disagree', t: 'I completely disagree with the idea that public transport should be free, as the costs would fall on taxpayers who may never use it.' },
    { ad: 'Mostly disagree', t: 'Although free public transport might reduce congestion, I largely disagree with the proposal, since the money would be better spent on improving services.' },
    { ad: 'Partly agree', t: 'I agree with this proposal to some extent: free travel would benefit low-income groups, but making it free for everyone would be an inefficient use of public funds.' },
    { ad: 'Mostly agree', t: 'I largely agree that public transport should be free, because the environmental and social benefits would outweigh the financial cost.' },
    { ad: 'Completely agree', t: 'I fully agree that governments should make public transport free, as it is one of the most effective ways to cut traffic and pollution in cities.' }
  ];
  Fude.ders({ id: 't2-konum', gorev: 2, ad: 'Find your position', ozet: 'Slide from disagree to agree and watch your thesis change.', dk: 6, sahneler: [
    { baslik: 'Slide to your position',
      metin: '<p class="serif">"Governments should make public transport free. To what extent do you agree or disagree?"</p><p>Every point on the line is a valid answer. What matters is that your thesis says <b>exactly where you stand</b>, and <b>why</b>, in one sentence.</p>',
      gorsel(el) {
        el.innerHTML = `<div style="padding:34px 28px"><div class="etiket" id="ad" style="color:var(--shu)"></div><input type="range" min="0" max="4" step="1" value="2" id="s" style="width:100%;margin:18px 0 6px">
          <div style="display:flex;justify-content:space-between" class="kucuk ince"><span>disagree</span><span>agree</span></div><div class="canli" id="c" style="margin-top:28px;font-size:21px"></div>
          <div class="yapi-satir"><span class="on" style="--renk:var(--shu)">position</span><span class="on" style="--renk:var(--ai)">reason</span></div></div>`;
        const yaz = () => { const k = KONUM[+$('#s', el).value]; $('#ad', el).textContent = k.ad; const [p, r] = k.t.split(/(?<=,|:) (?=as |since |because |but |free travel)/);
          canliYaz($('#c', el), [{ t: p, renk: 'var(--yazi)' }, { t: r || '', renk: 'var(--ai)' }]); };
        $('#s', el).oninput = yaz; yaz();
      } },
    { baslik: 'Hedging: how strong is your claim?',
      metin: '<p>Hedging words let you be precise about how sure you are. Over-strong claims ("always", "everyone") are easy to attack; vague ones ("maybe it is good") say nothing.</p><div class="formul"><em>fully · completely</em> → <i>largely · to a large extent</i> → <em>to some extent · partly</em> → <i>largely disagree</i> → <em>completely disagree</em></div><div class="formul"><i>This</i> <em>may / is likely to / tends to</em> <i>…</i> · <em>In many cases,</em> … · <i>It could be argued that</i> …</div>' },
    { baslik: 'Hold the line',
      metin: '<p>An introduction says: <i>"I largely agree that public transport should be free."</i></p><p>Which conclusion keeps the position clear?</p>',
      gorsel(el, ctx) { el.style.display = 'none';
        soru(ctx.etkilesim, [
          { t: 'In conclusion, there are many advantages and disadvantages, and it is difficult to decide.', neden: 'The position disappears. This is the most common Task Response problem at Band 6.' },
          { t: 'In conclusion, despite the cost, I believe free public transport is a policy worth paying for, given its benefits for the environment and for lower-income families.', dogru: true, neden: 'Same position (largely agree), new words, acknowledges the cost.' },
          { t: 'In conclusion, public transport should not be free because it is too expensive.', neden: 'This contradicts the introduction.' }
        ]); return null; } }
  ] });

  // ---------------------------------------------------------------- 4. paragraph engine
  const ADIM = [
    { ad: 'Point', renk: R.kin, s: [
      { t: 'One major benefit of working from home is the time it saves.', dogru: true, neden: 'One clear idea, which can be explained and supported.' },
      { t: 'Working from home has many benefits such as time, money, family and health.', neden: 'A list. You cannot develop four ideas properly in one paragraph.' },
      { t: 'Nowadays, working from home is a very hot topic around the world.', neden: 'Not a point, just a generic opener. It says nothing.' }] },
    { ad: 'Explain', renk: R.ai, s: [
      { t: 'Without a daily commute, employees can gain an hour or more each day, which they can spend resting, exercising or with their families.', dogru: true, neden: 'Answers "why is that a benefit?" with a clear chain of cause and result.' },
      { t: 'Time is very important for everyone in their life.', neden: 'Too general. It could be in any essay on any topic.' },
      { t: 'Also, working from home is cheaper because people do not buy lunch.', neden: 'A new idea (money). The paragraph loses its focus.' }] },
    { ad: 'Example', renk: R.matcha, s: [
      { t: 'For instance, someone who used to spend ninety minutes travelling to an office in a large city could instead use that time to prepare a proper breakfast with their children.', dogru: true, neden: 'Specific and believable, and it shows the explanation working in real life.' },
      { t: 'For example, a study proves that 100% of people are happier at home.', neden: 'An invented, over-strong statistic. Examiners do not reward fake data.' },
      { t: 'For example, I like working from home.', neden: 'Personal preference is not evidence for a general claim.' }] },
    { ad: 'Link', renk: R.fuji, s: [
      { t: 'In this way, remote work can improve not only productivity but also employees\' overall quality of life.', dogru: true, neden: 'Draws the consequence and connects back to the question of advantages.' },
      { t: 'In conclusion, working from home is good.', neden: '"In conclusion" belongs in the conclusion, and "good" is vague.' },
      { t: 'However, there are also disadvantages of working from home.', neden: 'Turns to the next paragraph too early.' }] }
  ];
  Fude.ders({ id: 't2-paragraf', gorev: 2, ad: 'Build a body paragraph', ozet: 'Point, Explain, Example, Link. Assemble a Band 7 paragraph.', dk: 8, sahneler: [
    { baslik: 'Assemble it, one move at a time',
      metin: '<p class="serif ince">Question: "More people now work from home. Do the advantages outweigh the disadvantages?"</p><p>Choose the best sentence for each move. Wrong choices explain themselves.</p>',
      gorsel(el, ctx) {
        let i = 0; const secilen = [];
        el.innerHTML = `<div style="padding:30px 26px"><span class="etiket">Your paragraph</span><div class="model" id="p" style="margin-top:14px;font-size:18px;line-height:1.8"></div></div>`;
        function sonraki() {
          if (i >= ADIM.length) { ctx.etkilesim.innerHTML = '<p class="matcha giris">✓ One idea, fully developed: that is what "extended and supported" means in the band descriptors.</p>'; return; }
          const a = ADIM[i];
          ctx.etkilesim.innerHTML = `<span class="etiket" style="color:${a.renk}">Move ${i + 1} · ${a.ad}</span><div id="q"></div>`;
          soru($('#q', ctx.etkilesim), Fude.karistir(a.s), { sonra: () => { secilen.push([a, a.s.find(x => x.dogru).t]); yaz(); i++; setTimeout(sonraki, 1100); } });
        }
        function yaz() { $('#p', el).innerHTML = secilen.map(([a, t], k) => `<span class="${k === secilen.length - 1 ? 'giris' : ''}" style="display:inline;border-bottom:1.5px solid ${a.renk};padding-bottom:1px">${h(t)}</span>`).join(' ') + `<div class="yapi-satir" style="margin-top:16px">${ADIM.map((a, k) => `<span class="${k < secilen.length ? 'on' : ''}" style="--renk:${a.renk}">${a.ad}</span>`).join('')}</div>`; }
        yaz(); sonraki();
      } }
  ] });

  // ---------------------------------------------------------------- 5. upgrade ladder
  const MERDIVEN = [
    { konu: 'Cause and effect', b: [
      [5, 'Many people use cars. This is bad for the environment.', []],
      [6, 'Many people use cars, {which is bad} for the environment {because} cars make pollution.', ['relative clause', 'because clause']],
      [7, 'The {heavy reliance on} private cars has a {damaging effect on} the environment, {as vehicle emissions} are a major source of air pollution.', ['nominalisation', 'collocation', 'precise noun']],
      [8, 'Our heavy reliance on private cars {takes a considerable toll on} the environment, since vehicle emissions {remain one of the principal sources} of {urban} air pollution.', ['idiomatic collocation', 'hedged precision', 'specific detail']]] },
    { konu: 'Giving an opinion', b: [
      [5, 'I think online learning is good and bad.', []],
      [6, 'In my opinion, online learning has {both advantages and disadvantages}.', ['fixed phrase']],
      [7, '{While} online learning offers {unprecedented flexibility}, I believe it {cannot fully replace} the {social dimension} of classroom education.', ['concession', 'strong adjective', 'clear position']],
      [8, '{Although} online learning offers {a degree of flexibility that traditional courses rarely match}, I {would argue that} it {is no substitute for} the {face-to-face interaction through which} much genuine learning occurs.', ['complex noun phrase', 'academic hedge', 'preposition + which']]] },
    { konu: 'Giving an example', b: [
      [5, 'For example, my friend learned English with games.', []],
      [6, 'For example, {many children} learn English {by playing} online games.', ['generalised', 'by + -ing']],
      [7, '{For instance, a growing number of} children {acquire} English {informally} through online games, {often without any formal instruction}.', ['academic verb', 'adverb of manner', 'extra detail']],
      [8, '{A case in point is} the large number of children who {pick up} English {almost incidentally} through online gaming, {frequently reaching a level of fluency that years of classroom study fail to produce}.', ['cleft-style opener', 'natural phrasal verb', 'participle clause']]] }
  ];
  const yuksek = s => h(s).replace(/\{(.*?)\}/g, '<ins>$1</ins>');
  Fude.ders({ id: 't2-merdiven', gorev: 2, ad: 'The upgrade ladder', ozet: 'One idea climbs from Band 5 to Band 8. See exactly what changes.', dk: 8, sahneler: MERDIVEN.map(m => ({
    baslik: m.konu,
    metin: '<p>Same idea, four bands. Tap <b>Climb</b> to go up one step. <ins style="text-decoration:none;background:color-mix(in srgb, var(--matcha) 22%, transparent);border-radius:4px;padding:0 3px">Highlighted</ins> words are the upgrade.</p><p class="not">Notice that the higher bands are not just longer words. They are more <b>precise</b>, more <b>connected</b>, more <b>natural</b>.</p>',
    gorsel(el) {
      let n = 1;
      el.innerHTML = `<div style="padding:22px 26px"><div id="m"></div><div class="sira" style="margin-top:18px"><button class="btn ana" id="t">Climb ↑</button></div></div>`;
      const yaz = () => { $('#m', el).innerHTML = m.b.slice(0, n).reverse().map(([b, s, et], k) => `<div class="basamak${k === 0 ? ' on giris' : ''}"><span class="b">${b}</span><div><div class="c">${yuksek(s)}</div>${et.length ? `<div class="etiketler">${et.map(e => `<span>${e}</span>`).join('')}</div>` : ''}</div></div>`).join('');
        $('#t', el).disabled = n >= m.b.length; };
      $('#t', el).onclick = () => { n++; yaz(); }; yaz();
    } })) });

  // ---------------------------------------------------------------- 6. cohesion web
  const AG = 'Those who favour a <a data-id="a">career-focused approach</a> point to the rising cost of a degree. Since many <a data-id="b">students</a> graduate with considerable debt, <r data-to="b">they</r> reasonably expect <r data-to="b">their</r> studies to lead to stable, well-paid employment. <a data-id="d">Courses that include work placements</a>, such as engineering degrees with a year in industry, often produce graduates who find jobs more quickly. From <r data-to="a">this perspective</r>, <a data-id="c">a university</a> that ignores the labour market is failing <r data-to="b">the very people</r> who fund <r data-to="c">it</r>.';
  // one thread at a time: the reference word and the word it points back to light up together
  function agCiz(kap, i) {
    const svg = $('svg', kap), r0 = kap.getBoundingClientRect(), R_ = $$('r', kap), r = R_[i % R_.length]; svg.innerHTML = '';
    svg.setAttribute('width', r0.width); svg.setAttribute('height', r0.height);
    $$('r, a', kap).forEach(x => { x.style.background = ''; x.style.borderRadius = ''; });
    const a = $(`a[data-id="${r.dataset.to}"]`, kap); if (!a) return;
    [r, a].forEach(x => { x.style.background = 'color-mix(in srgb, var(--shu) 18%, transparent)'; x.style.borderRadius = '4px'; });
    const p = r.getClientRects()[0], q = a.getClientRects()[0]; if (!p || !q) return;
    const x1 = p.left + p.width / 2 - r0.left, y1 = p.top - r0.top, x2 = q.left + q.width / 2 - r0.left, y2 = q.top - r0.top;
    const yuk = Math.min(y1, y2) - 22 - Math.min(30, Math.abs(x1 - x2) / 10), uz = Math.abs(x1 - x2) + Math.abs(y1 - y2) + 160;
    svg.innerHTML = `<path d="M${x1} ${y1} C ${x1} ${yuk}, ${x2} ${yuk}, ${x2} ${y2}" fill="none" stroke="var(--shu)" stroke-width="1.6" stroke-dasharray="${uz}" stroke-dashoffset="${uz}" style="animation:ciz .9s var(--kolay) forwards"/>
      <circle cx="${x2}" cy="${y2}" r="3.5" fill="var(--shu)" opacity="0" style="animation:belir .3s .8s forwards"/>`;
    const k = $('#kim', kap.parentElement); if (k) k.innerHTML = `<span class="shu">${h(r.textContent)}</span> → ${h(a.textContent)}`;
  }
  Fude.ders({ id: 't2-baglam', gorev: 2, ad: 'The cohesion web', ozet: 'See the invisible threads that hold a paragraph together.', dk: 6, sahneler: [
    { baslik: 'Threads, not glue',
      metin: '<p>Good cohesion is mostly invisible: <b>pronouns</b> and <b>reference phrases</b> (<i>they, this perspective, it</i>) that point back to earlier words. Watch each thread connect a word to the one it refers to.</p><p>Linking words like <i>moreover</i> are only a small part of cohesion.</p>',
      gorsel(el) {
        el.innerHTML = `<div style="padding:60px 26px 30px;position:relative" id="kap"><svg style="position:absolute;left:0;top:0;pointer-events:none;overflow:visible"></svg>
          <p class="model" style="font-size:18px;line-height:2.4">${AG.replace(/<a /g, '<a style="text-decoration:none;color:var(--yazi);border-bottom:1.5px solid var(--ai)" ').replace(/<r /g, '<r style="color:var(--shu)" ')}</p></div>`;
        el.insertAdjacentHTML('beforeend', '<p class="canli" id="kim" style="padding:0 26px 24px;font-size:20px;min-height:0"></p>');
        const kap = $('#kap', el); let i = 0; const f = () => agCiz(kap, i), z = setTimeout(f, 400), t = setInterval(() => { i++; f(); }, 2600);
        addEventListener('resize', f); return () => { clearTimeout(z); clearInterval(t); removeEventListener('resize', f); };
      } },
    { baslik: 'Mechanical vs natural',
      metin: '<p>Toggle between the two versions. The first uses five linking words and still feels disconnected. The second uses one structure and flows.</p><p class="not">At Band 6, linking is often "mechanical". At Band 7, you use a range of devices, with only occasional over-use.</p>',
      gorsel(el) {
        const A = '<mark>Firstly</mark>, cars are convenient. <mark>Moreover</mark>, they are fast. <mark>Furthermore</mark>, they are comfortable. <mark>In addition</mark>, they offer privacy. <mark>Finally</mark>, this is why they are popular.';
        const B = 'Cars remain popular largely because of their convenience: they are fast, comfortable and private, <mark style="--renk:var(--matcha)">which</mark> is something public transport often struggles to match.';
        let x = 0;
        el.innerHTML = `<div style="padding:34px 28px"><div class="cipler"><button class="cip on" data-x="0">Mechanical</button><button class="cip" data-x="1">Natural</button></div><p class="model giris" id="m" style="font-size:20px;margin-top:26px"></p><p class="kucuk ince" id="say"></p></div>`;
        const yaz = () => { $('#m', el).innerHTML = x ? B : A; $('#m', el).classList.remove('giris'); void $('#m', el).offsetWidth; $('#m', el).classList.add('giris'); $('#say', el).textContent = x ? '1 linking device · 1 sentence · reads as one idea' : '5 linking words · 6 sentences · reads as a list'; };
        el.onclick = e => { const b = e.target.closest('[data-x]'); if (!b) return; x = +b.dataset.x; $$('.cip', el).forEach(c => c.classList.toggle('on', c === b)); yaz(); }; yaz();
      } }
  ] });

  // ---------------------------------------------------------------- 7. scoring
  const OLCUT = [
    { k: 'TR', ad: 'Task Response', renk: R.shu, alti: 'You answer all parts of the question, but your position may be unclear at times, and ideas are not always developed.', yedi: 'You answer every part with a <b>clear position throughout</b>; main ideas are <b>extended and supported</b>.', ipucu: 'Decide your position before writing. Develop two ideas well instead of listing four.' },
    { k: 'CC', ad: 'Coherence & Cohesion', renk: R.ai, alti: 'Overall progression is clear, but linking can be mechanical or faulty, and reference is not always clear.', yedi: 'Logical organisation with <b>clear progression</b>; a range of linking devices; <b>each paragraph has a clear central topic</b>.', ipucu: 'One idea per paragraph. Use reference (this, such, these) more, and "moreover" less.' },
    { k: 'LR', ad: 'Lexical Resource', renk: R.kin, alti: 'An adequate range of vocabulary; attempts at less common words sometimes go wrong.', yedi: 'Enough range for <b>flexibility and precision</b>; less common words used with awareness of <b>style and collocation</b>.', ipucu: 'Learn words in collocations (have a damaging effect on), not alone.' },
    { k: 'GRA', ad: 'Grammatical Range & Accuracy', renk: R.matcha, alti: 'A mix of simple and complex sentences; some errors, though they rarely stop communication.', yedi: 'A <b>variety of complex structures</b> and <b>frequent error-free sentences</b>.', ipucu: 'Use relative clauses, concession (although, while) and conditionals, and check articles and agreement.' }
  ];
  Fude.OLCUT = OLCUT;
  Fude.ders({ id: 't2-puan', gorev: 2, ad: 'How you are scored', ozet: 'Four criteria, equal weight. What moves you from 6 to 7.', dk: 6, sahneler: [
    { baslik: 'Four quarters',
      metin: '<p>Each essay is scored on four criteria, each worth a quarter of the band. Tap a quarter to see the difference between Band 6 and Band 7 in plain words.</p><p class="kucuk ince">Descriptions paraphrased from the public IELTS band descriptors.</p>',
      gorsel(el, ctx) {
        el.innerHTML = `<div style="padding:26px;display:grid;grid-template-columns:1fr 1fr;gap:12px">${OLCUT.map((o, i) => `<button data-i="${i}" class="giris" style="animation-delay:${i * .1}s;text-align:left;border:1px solid transparent;border-radius:20px;padding:22px 18px;min-height:150px;background:color-mix(in srgb, ${o.renk} 12%, var(--kart2));color:var(--yazi);display:flex;flex-direction:column;justify-content:space-between;transition:border-color .3s">
          <span style="font:200 44px/1 var(--serif);color:${o.renk}">${o.k}</span><span style="font-size:14px">${o.ad}<br><span class="ince kucuk">25%</span></span></button>`).join('')}</div>`;
        el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const o = OLCUT[+b.dataset.i];
          $$('[data-i]', el).forEach(x => x.style.borderColor = x === b ? o.renk : 'transparent');
          ctx.etkilesim.innerHTML = `<div class="giris"><span class="etiket" style="color:${o.renk}">${o.ad}</span><div style="display:grid;grid-template-columns:44px 1fr;gap:10px 14px;margin:14px 0">
            <span class="serif ince" style="font-size:28px">6</span><p>${o.alti}</p><span class="serif" style="font-size:28px;color:${o.renk}">7</span><p>${o.yedi}</p></div><p class="not">${o.ipucu}</p></div>`; };
      } }
  ] });
})();
