/* Sentence Forge: build high-band sentence patterns from tiles. Each tile carries a grammatical role and its colour. */
(() => {
  'use strict';
  const { D, kaydet, h, $, $$, ust, karistir, toast } = Fude;
  const ROL = { o: ['Subject', 'var(--ai)'], v: ['Verb', 'var(--shu)'], a: ['Modifier', 'var(--kin)'], n: ['Data / object', 'var(--matcha)'], z: ['Time / place', 'var(--fuji)'], b: ['Linker', 'var(--kul)'] };
  // [pattern, task, tiles "text|role" separated by " / ", note]
  const K = [
    ['Trend: verb + adverb', 1, 'The number of visitors|o / rose|v / steadily|a / from 2,000|n / to 5,000|n / between 2010 and 2015.|z', 'Direction in the verb, size in the adverb, proof in the numbers.'],
    ['Trend: there was + noun', 1, 'There was|v / a sharp fall|a / in unemployment|o / in 2009.|z', 'The noun form lets you vary your sentences: rose sharply → a sharp rise.'],
    ['Key moment: peak', 1, 'Sales|o / reached a peak of|v / 40,000|n / in July.|z', 'Peak, low point, overtook, levelled off: name the key moments.'],
    ['Multiples', 1, "Eastport's figure|o / was|v / three times as high as|a / Lowmoor's.|n", 'X times as high as: one of the clearest comparison structures.'],
    ['Contrast with whereas', 1, 'Men preferred football,|o / whereas|b / women|o / favoured|v / tennis.|n', 'Whereas joins two contrasting facts in one sentence.'],
    ['Proportion', 1, 'Just over a quarter|n / of the budget|o / was spent|v / on housing.|z', 'Fractions with just over / nearly show control of numbers.'],
    ['Process: passive', 1, 'The cullet|o / is|v / melted|v / in a furnace.|z', 'Present simple passive: the normal tense for processes.'],
    ['Process: sequence', 1, 'After being washed,|b / the glass|o / is crushed|v / into small pieces.|n', 'After being + past participle links two stages in one sentence.'],
    ['Map: change', 1, 'The forest|o / was cleared|v / to make way for|b / a housing estate.|n', 'Make way for, be replaced by, be converted into: map verbs.'],
    ['Overview with "with"', 1, 'Overall,|b / the proportion of cyclists|o / rose|v / in most cities,|z / with Eastport|o / remaining|v / the highest.|n', 'With + noun + -ing adds a second main feature without a new sentence.'],
    ['Thesis', 2, 'In my view,|b / the benefits|o / of remote work|o / outweigh|v / its drawbacks.|n', 'Answer the question directly, in one sentence.'],
    ['Concession', 2, 'Although|b / technology|o / saves time,|v / it|o / can also|a / increase|v / stress.|n', 'Although + one side, + the other side: balance with control.'],
    ['Cause and result', 2, 'Since|b / many students|o / graduate with debt,|v / they|o / expect|v / well-paid jobs.|n', 'Since puts the reason first, which is natural in explanations.'],
    ['Second conditional', 2, 'If|b / governments|o / invested more in cycling,|v / fewer people|o / would|v / drive to work.|n', 'Imagined policy → result. Useful for solutions.'],
    ['Nominalisation', 2, 'The rapid growth of|a / online shopping|o / has led to|v / the closure of|a / many local stores.|n', 'Turning verbs into nouns (grow → growth) makes writing academic.'],
    ['Defining relative clause', 2, 'Children|o / who read regularly|a / tend to|v / develop|v / wider vocabularies.|n', 'Who / which / that narrows the subject precisely.'],
    ['Hedging', 2, 'It|o / could be argued|v / that|b / exams|o / do not reflect|v / real ability.|n', 'Present a claim without over-committing to it.'],
    ['Example: a case in point', 2, 'A case in point is|b / Finland,|o / where|b / children|o / start school|v / at seven.|z', 'A specific example with a where-clause adds detail naturally.'],
    ['Inversion: not only', 2, 'Not only|b / does|v / exercise|o / improve health,|v / but it|o / also|a / reduces stress.|v', 'Not only does … but also: a confident complex structure. Use it once, not five times.'],
    ['Purpose', 2, 'In order to|b / reduce congestion,|n / cities|o / should|v / invest|v / in public transport.|z', 'In order to + verb: the purpose comes first, the action follows.']
  ].map(([ad, gorev, t, not], i) => ({ id: 'f' + i, ad, gorev, not, parca: t.split(' / ').map(x => { const [m, r] = x.split('|'); return { m, r }; }) }));
  Fude.FORGE = K;

  Fude.sayfalar['/forge'] = (app, [id]) => {
    if (!id) {
      const n = K.filter(k => D.dovme[k.id]).length;
      app.innerHTML = Fude.ust('/') + `<span class="etiket">Sentence Forge</span><h1 style="margin:10px 0 12px">Build sentences<br>that score.</h1>
        <p class="ince">Twenty patterns examiners reward. Put the tiles in order. Colours show each tile's job in the sentence.</p>
        <div class="lejant" style="margin:18px 0 4px">${Object.values(ROL).map(([ad, r]) => `<span style="--r:${r}">${ad}</span>`).join('')}</div>
        ${[1, 2].map(g => `<div class="bolum-bas"><h3>Task ${g}</h3><span class="ince kucuk">${K.filter(k => k.gorev === g && D.dovme[k.id]).length} / ${K.filter(k => k.gorev === g).length}</span></div>
        <ul class="satirlar">${K.filter(k => k.gorev === g).map(k => `<li><a class="satir" href="#/forge/${k.id}"><span class="n">${+k.id.slice(1) + 1}</span><span><b>${h(k.ad)}</b></span><span class="tik${D.dovme[k.id] ? ' tamam' : ''}">${D.dovme[k.id] ? '✓' : ''}</span></a></li>`).join('')}</ul>`).join('')}
        <p class="ince kucuk" style="margin-top:24px">${n} of ${K.length} forged.</p>`;
      return;
    }
    const i = K.findIndex(k => k.id === id); if (i < 0) return Fude.git('/forge');
    const k = K[i], tas = karistir(k.parca.map((p, j) => ({ ...p, j }))), dizi = [];
    app.innerHTML = Fude.ust('/forge', `<span class="etiket">${i + 1} / ${K.length}</span>`) + `<span class="etiket">Task ${k.gorev} · Pattern</span><h2 style="margin:10px 0 22px">${h(k.ad)}</h2>
      <div class="tezgah" id="tez" aria-label="Your sentence"></div><div class="havuz" id="hav"></div>
      <div class="sira"><button class="btn" id="sil">Clear</button><button class="btn yalin" id="ipucu">Hint</button><span style="flex:1"></span><button class="btn ana gizli" id="sonr">Next pattern →</button></div>
      <div id="sonuc" style="margin-top:22px"></div>`;
    const tez = $('#tez'), hav = $('#hav');
    const tasH = p => `<button class="tas" data-j="${p.j}" data-rol="${p.r}" style="--renk:${ROL[p.r][1]}">${h(p.m)}</button>`;
    function ciz() {
      tez.innerHTML = dizi.map(j => tasH(k.parca[j] && { ...k.parca[j], j })).join('') || '<span class="ince kucuk" style="padding:8px">Tap the tiles in order.</span>';
      hav.innerHTML = tas.filter(p => !dizi.includes(p.j)).map(tasH).join('');
      if (dizi.length === k.parca.length) kontrol();
    }
    function kontrol() {
      const metin = dizi.map(j => k.parca[j].m).join(' '), dogru = k.parca.map(p => p.m).join(' ');
      if (metin === dogru) {
        tez.classList.add('dogru'); D.dovme[k.id] = true; kaydet();
        $('#sonuc').innerHTML = `<div class="giris"><p class="serif" style="font-size:20px">${h(dogru)}</p><div class="yapi-satir">${k.parca.map(p => `<span class="on" style="--renk:${ROL[p.r][1]}">${ROL[p.r][0]}</span>`).join('')}</div><p class="not yesil" style="margin-top:16px">${h(k.not)}</p></div>`;
        $('#sonr').classList.remove('gizli');
      } else { tez.classList.remove('yanlis'); void tez.offsetWidth; tez.classList.add('yanlis'); toast('Not quite. Check the order and try again.'); }
    }
    hav.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; dizi.push(+b.dataset.j); ciz(); };
    tez.onclick = e => { const b = e.target.closest('[data-j]'); if (!b || tez.classList.contains('dogru')) return; dizi.splice(dizi.indexOf(+b.dataset.j), 1); tez.classList.remove('yanlis'); ciz(); };
    $('#sil').onclick = () => { if (tez.classList.contains('dogru')) return; dizi.length = 0; tez.classList.remove('yanlis'); ciz(); };
    $('#ipucu').onclick = () => { if (tez.classList.contains('dogru')) return; const ilk = k.parca.findIndex((_, j) => dizi[j] !== j); dizi.length = ilk; dizi.push(ilk); tez.classList.remove('yanlis'); ciz(); };
    $('#sonr').onclick = () => Fude.git(i + 1 < K.length ? '/forge/' + K[i + 1].id : '/forge');
    ciz();
  };
})();
