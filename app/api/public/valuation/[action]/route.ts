// „Колку вреди мојот бизнис?" — public indicative valuation (/mk/procenka-biznis).
// Port of nexa.v1 server/routes/publicValuation.js. Deterministic server-side calculation (no AI).
// PRIVACY: financial answers are NOT stored — and here nothing at all is stored (no database).
//
//   GET  /questions → question texts (+ brackets, conditions) — no points or formulas
//   POST /start     → { src } → { sid }
//   POST /submit    → { answers, sid } → { result }
import { DAY, envInt, fail, limited, newSid, ok, readBody, tooMany } from '@/lib/biznis/http';

/* eslint-disable @typescript-eslint/no-var-requires */
const D: any = require('@/lib/biznis/data/valuationData');
const engine: any = require('@/lib/biznis/services/valuationEngine');

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Texts only — never points, flags or formulas.
const publicQuestion = (q: any) => ({
  id: q.id, kind: q.kind, section: q.section, text: q.text,
  ...(q.kind === 'choice' ? { options: q.options.map((o: any) => o.t), multi: !!q.multi, ...(q.multi ? { max: q.max || q.options.length, exclusive: q.exclusive || [] } : {}) } : {}),
  ...(q.kind === 'number' ? { brackets: q.brackets.map((b: any) => b.t), required: !!q.required, negative: !!q.negative } : {}),
  ...(q.showIf ? { showIf: q.showIf } : {}),
});

/** Validate every applicable question; returns { out } or { missing }. */
function clean(answers: any): { out: any; missing: string | null } {
  if (!answers || typeof answers !== 'object') return { out: null, missing: null };
  const out: any = {};
  for (const q of D.QUESTIONS) {
    if (!engine.applies(q, out)) continue;
    const a = answers[q.id];
    if (q.kind === 'number') {
      if (a && Number.isFinite(a.x) && (q.negative || a.x >= 0) && Math.abs(a.x) < 1e10) { out[q.id] = { x: a.x }; continue; }
      if (a && Number.isInteger(a.b) && a.b >= 0 && a.b < q.brackets.length) { out[q.id] = { b: a.b }; continue; }
      if (a && a.u === true && !q.required) { out[q.id] = { u: true }; continue; }
      return { out: null, missing: q.id };
    }
    const okIdx = (i: any) => Number.isInteger(i) && i >= 0 && i < q.options.length;
    if (q.multi) {
      const arr = Number.isInteger(a) ? [a] : a;
      if (!Array.isArray(arr) || !arr.length || !arr.every(okIdx)) return { out: null, missing: q.id };
      out[q.id] = Array.from(new Set(arr)).slice(0, q.max || q.options.length);
    } else {
      if (!okIdx(a)) return { out: null, missing: q.id };
      out[q.id] = a;
    }
  }
  return { out, missing: null };
}

export async function GET(req: Request, { params }: { params: { action: string } }) {
  if (params.action === 'questions') return ok({ questions: D.QUESTIONS.map(publicQuestion), legal: D.LEGAL });
  return fail(404, { message: 'Not found' });
}

export async function POST(req: Request, { params }: { params: { action: string } }) {
  const body = await readBody(req);
  if (params.action === 'start') {
    if (limited(req, 'val-start', 20, DAY)) return tooMany();
    return ok({ sid: newSid() });
  }
  if (params.action === 'submit') {
    if (limited(req, 'val-submit', envInt('VALUATION_PER_DAY', 5), DAY)) {
      return tooMany('Од оваа мрежа денес се направени повеќе проценки од дозволеното — обидете се повторно утре. Вашите одговори остануваат зачувани.');
    }
    try {
      const { answers, website } = body;
      if (website) return fail(400, { message: 'Неважечко барање.' }); // honeypot
      const { out, missing } = clean(answers);
      if (!out) return fail(400, { missing, message: 'Едно прашање остана без одговор — одговорете го за да продолжите.' });
      const result = engine.compute(out);
      delete result.facts; // not needed by the browser
      return ok({ result });
    } catch (e: any) {
      console.error('valuation submit:', e?.message);
      return fail(500, { message: 'Проценката не може да се пресмета. Обидете се повторно.' });
    }
  }
  return fail(404, { message: 'Not found' });
}
