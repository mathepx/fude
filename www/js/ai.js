/* Optional AI feedback. The key is the learner's own; the request goes straight from the device to Anthropic. */
const AI = (() => {
  'use strict';
  const URL_ = 'https://api.anthropic.com/v1/messages';
  const OLCUT = g => ({ TR: g === 1 ? 'Task Achievement' : 'Task Response', CC: 'Coherence and Cohesion', LR: 'Lexical Resource', GRA: 'Grammatical Range and Accuracy' });
  const SEMA = {
    type: 'object', additionalProperties: false, required: ['bandlar', 'genel', 'gucler', 'oneriler', 'cumleler'],
    properties: {
      bandlar: { type: 'object', additionalProperties: false, required: ['TR', 'CC', 'LR', 'GRA'], properties: { TR: { type: 'number' }, CC: { type: 'number' }, LR: { type: 'number' }, GRA: { type: 'number' } } },
      genel: { type: 'number' },
      gucler: { type: 'array', items: { type: 'string' } },
      oneriler: { type: 'array', items: { type: 'string' } },
      cumleler: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['once', 'sonra', 'neden'], properties: { once: { type: 'string' }, sonra: { type: 'string' }, neden: { type: 'string' } } } }
    }
  };
  function govde(gorev, soru, metin) {
    const o = OLCUT(gorev);
    return {
      model: 'claude-opus-5-5',
      max_tokens: 8000,
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: SEMA } },
      fallbacks: 'default',
      system: 'You are an experienced IELTS Writing examiner and teacher. Score strictly against the public IELTS Writing band descriptors, in half bands. Be honest rather than encouraging: the learner is preparing alone and needs an accurate estimate. Write feedback in clear English a Band 5–6 learner can follow, and quote the learner\'s words exactly when you point to something.',
      messages: [{ role: 'user', content:
        `Assess this IELTS Academic Writing Task ${gorev} response.\n\nCriteria: TR = ${o.TR}; CC = ${o.CC}; LR = ${o.LR}; GRA = ${o.GRA}.\n\nTask:\n${soru}\n\nLearner's response:\n"""\n${metin}\n"""\n\n` +
        'Return: "bandlar" with a band for each criterion; "genel" as the overall band (mean of the four, rounded to the nearest half band); "gucler" as two specific strengths; "oneriler" as exactly three highest-impact improvements, each naming a concrete example from the response; "cumleler" as three of the learner\'s own sentences rewritten about one band higher ("once" = their exact sentence, "sonra" = the upgrade, "neden" = what changed, in one short line).' }]
    };
  }
  const basliklar = k => ({ 'content-type': 'application/json', 'x-api-key': k, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'anthropic-dangerous-direct-browser-access': 'true' });
  async function geriBildirim(anahtar, gorev, soru, metin) {
    let r; const iptal = new AbortController(), z = setTimeout(() => iptal.abort(), 90000);
    try { r = await fetch(URL_, { method: 'POST', headers: basliklar(anahtar), body: JSON.stringify(govde(gorev, soru, metin)), signal: iptal.signal }); }
    catch (e) { return { ok: false, hata: e.name === 'AbortError' ? 'The request took too long. Try again.' : 'No connection. Check your internet.' }; }
    finally { clearTimeout(z); }
    if (r.status === 401) return { ok: false, hata: 'The API key is not valid. Check it in Settings.' };
    if (r.status === 429) return { ok: false, hata: 'Too many requests. Wait a little and try again.' };
    if (!r.ok) { let m = ''; try { m = (await r.json()).error.message; } catch (e) {} return { ok: false, hata: /credit/i.test(m) ? 'Your API account has no credit.' : `The request failed (${r.status}).` }; }
    const y = await r.json();
    if (y.stop_reason === 'refusal') return { ok: false, hata: 'The model declined this request.' };
    try { const s = JSON.parse((y.content || []).filter(b => b.type === 'text').map(b => b.text).join('')); if (typeof s.genel !== 'number' || !s.bandlar) throw 0; return { ok: true, sonuc: s }; }
    catch (e) { return { ok: false, hata: y.stop_reason === 'max_tokens' ? 'The answer was cut off. Try again.' : 'The answer could not be read. Try again.' }; }
  }
  return { geriBildirim, govde };
})();
