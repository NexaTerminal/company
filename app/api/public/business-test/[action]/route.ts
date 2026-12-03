// „Каков бизнис ми одговара?" — public founder self-assessment (/mk/test-biznis).
// Port of nexa.v1 server/routes/publicBusinessTest.js. Scoring is strictly server-side: the browser
// receives question and answer texts only, never the weights. Nothing is stored (no database).
//
//   GET  /questions    → core questions
//   POST /start        → { src } → { sid }
//   POST /branch       → { answers: core } → „day in the life" duels + „what we see so far"
//   POST /preview      → { answers } → mid-test guess
//   POST /submit       → { answers, sid, ai } → { result, share }
//   POST /ai-questions → { answers } → up to 6 AI-written pairs + signed token (needs OPENAI_API_KEY)
//   GET  /labels       → label lists used to render a shared link
//   POST /event        → click counters (no-op here: no database)
import { DAY, HOUR, envInt, fail, limited, newSid, ok, readBody, tooMany } from '@/lib/biznis/http';

/* eslint-disable @typescript-eslint/no-var-requires */
const T: any = require('@/lib/biznis/data/businessFitTest');
const engine: any = require('@/lib/biznis/services/businessFitEngine');
const ai: any = require('@/lib/biznis/services/businessFitAI');

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60; // the AI questions may take up to ~30 s

// Texts only — never weights, models or flags.
const publicQuestion = (q: any) => ({
  ...(q.kind === 'pair'
    ? { id: q.id, kind: 'pair', section: q.section, a: q.a.t, b: q.b.t }
    : {
      id: q.id, kind: q.kind, multi: !!q.multi, section: q.section, text: q.text, options: q.options.map((o: any) => o.t),
      ...(q.multi ? { max: q.max || q.options.length, exclusive: q.exclusive || [] } : {}),
    }),
  ...(q.showIf ? { showIf: q.showIf } : {}),
  ...(q.group ? { group: q.group } : {}),
  ...(q.slot ? { slot: q.slot } : {}),
});

// Valid answer for this question, or undefined
function validAnswer(q: any, a: any) {
  if (q.kind === 'pair') return Number.isInteger(a) && a >= 0 && a <= 4 ? a : undefined;
  const okIdx = (i: any) => Number.isInteger(i) && i >= 0 && i < q.options.length;
  if (q.multi) {
    if (Number.isInteger(a)) a = [a];
    return Array.isArray(a) && a.length && a.every(okIdx) ? Array.from(new Set(a)).slice(0, q.max || q.options.length) : undefined;
  }
  return okIdx(a) ? a : undefined;
}
const SLOT_VERSIONS: Record<string, any[]> = {};
for (const q of T.CORE) (SLOT_VERSIONS[q.slot] ||= []).push(q);

/** Every applicable question needs exactly one answered version (each test shows one version per slot). */
function cleanDetailed(answers: any, questions: any[]): { out: any; missing: string | null; missingSlot?: string } {
  if (!answers || typeof answers !== 'object') return { out: null, missing: null };
  const out: any = {};
  const taken = new Set();
  for (const q of questions) {
    if (q.slot && taken.has(q.slot)) continue;
    if (!engine.applies(q, out)) continue;
    const v = validAnswer(q, answers[q.id]);
    if (v !== undefined) { out[q.id] = v; if (q.slot) taken.add(q.slot); continue; }
    const other = q.slot && (SLOT_VERSIONS[q.slot] || []).find((x) => x.id !== q.id && validAnswer(x, answers[x.id]) !== undefined);
    if (other) continue;
    return { out: null, missing: q.id, missingSlot: q.slot || q.id };
  }
  return { out, missing: null };
}
const clean = (answers: any, questions: any[]) => cleanDetailed(answers, questions).out;
const missingReply = (missing: string | null, missingSlot?: string) =>
  fail(400, { missing, missingSlot, message: 'Едно прашање остана без одговор — одговорете го за да продолжите.' });

// Label lists — their ORDER defines the indexes used in a share code. Append only, never reorder.
const LISTS: Record<string, string[]> = {
  archetypes: Object.keys(T.ARCHETYPES),
  spec: Object.keys(T.SPEC_AXIS),
  verdicts: Object.keys(T.VERDICTS),
  models: Object.keys(T.MODELS),
  talents: Object.keys(T.TALENTS),
  risk: Object.keys(T.RISK_PROFILES),
};

/** Share code: the summary as numbers inside the URL — nothing stored. Same format as nexa.mk. */
function shareCode(r: any) {
  const i = (list: string, key: string) => LISTS[list].indexOf(key);
  return [
    1,
    i('archetypes', r.archetype.key), i('spec', r.spec.key), i('verdicts', r.verdict.key), r.fit.entrepreneur,
    ...r.models.flatMap((m: any) => [i('models', m.key), m.fit]),
    ...r.strengths.map((s: any) => i('talents', s.key)),
    i('risk', r.riskProfile.key),
  ].join('.');
}

export async function GET(req: Request, { params }: { params: { action: string } }) {
  if (params.action === 'questions') {
    return ok({ questions: T.CORE.map(publicQuestion), branchCount: T.DUEL_COUNT + T.FOCUS_COUNT, midCheckAt: T.MID_CHECK_AT, disclaimer: T.DISCLAIMER });
  }
  if (params.action === 'labels') {
    const pick = (obj: any, keys: string[], fields: string[]) => keys.map((k) => Object.fromEntries([['key', k], ...fields.map((f) => [f, obj[k][f]])]));
    const res = ok({
      archetypes: pick(T.ARCHETYPES, LISTS.archetypes, ['label', 'short']),
      spec: pick(T.SPEC_AXIS, LISTS.spec, ['label']),
      verdicts: pick(T.VERDICTS, LISTS.verdicts, ['label']),
      models: pick(T.MODELS, LISTS.models, ['label']),
      talents: pick(T.TALENTS, LISTS.talents, ['label']),
      risk: pick(T.RISK_PROFILES, LISTS.risk, ['label']),
    });
    res.headers.set('Cache-Control', 'public, max-age=3600');
    return res;
  }
  return fail(404, { message: 'Not found' });
}

export async function POST(req: Request, { params }: { params: { action: string } }) {
  const body = await readBody(req);
  switch (params.action) {
    case 'start':
      if (limited(req, 'bt-start', 20, DAY)) return tooMany();
      return ok({ sid: newSid() });

    case 'branch': {
      if (limited(req, 'bt-branch', 60, HOUR)) return tooMany();
      const { out: core, missing, missingSlot } = cleanDetailed(body.answers, T.CORE);
      if (!core) return missingReply(missing, missingSlot);
      const { models, questions } = engine.questionsFor(core);
      return ok({ models, preview: engine.preview(core), questions: questions.map(publicQuestion) });
    }

    case 'preview': {
      if (limited(req, 'bt-preview', 60, HOUR)) return tooMany();
      const raw = body.answers;
      if (!raw || typeof raw !== 'object') return fail(400, { message: 'Недостасуваат одговори.' });
      const partial = {};
      for (const q of T.CORE) { const v = clean({ [q.id]: raw[q.id] }, [q]); if (v) Object.assign(partial, v); }
      return ok(engine.preview(partial));
    }

    case 'ai-questions': {
      // Over the limit the test simply continues without them — no error for the person.
      if (limited(req, 'bt-ai', envInt('BUSINESS_TEST_AI_PER_DAY', 3), DAY)) return ok({ questions: [], token: null });
      const raw = body.answers;
      if (!raw || typeof raw !== 'object') return fail(400, { message: 'Недостасуваат одговори.' });
      const partial: any = {};
      for (const q of T.CORE) {
        if (!engine.applies(q, partial)) continue;
        const v = clean({ [q.id]: raw[q.id] }, [q]);
        if (v) Object.assign(partial, v);
      }
      const examples = T.CORE.filter((q: any) => q.kind === 'pair' && q.id.startsWith('P')).slice(0, 8).map((q: any) => q.a.t);
      const out = await ai.generate(partial, { examples });
      return ok({ questions: out.questions, token: out.token || null });
    }

    case 'submit': {
      if (limited(req, 'bt-submit', envInt('BUSINESS_TEST_SUBMITS_PER_DAY', 5), DAY)) {
        return tooMany('Од оваа мрежа денес се направени повеќе тестови од дозволеното — обидете се повторно утре. Вашите одговори остануваат зачувани.');
      }
      try {
        const { answers, website, ai: aiToken } = body;
        if (website) return fail(400, { message: 'Неважечко барање.' }); // honeypot
        const { out: core, missing, missingSlot } = cleanDetailed(answers, T.CORE);
        if (!core) return missingReply(missing, missingSlot);
        // The adaptive questions are recomputed here — the client cannot choose its own branch.
        const { questions } = engine.questionsFor(core);
        const { out: branch, missing: missingB } = cleanDetailed(answers, questions);
        if (!branch) return missingReply(missingB);
        const aiDefs = ai.readToken(aiToken).filter((d: any) => Number.isInteger(answers[d.id]) && answers[d.id] >= 0 && answers[d.id] <= 4);
        const aiAnswers = Object.fromEntries(aiDefs.map((d: any) => [d.id, answers[d.id]]));
        const { debug, ...result } = engine.score({ ...core, ...branch, ...aiAnswers }, { aiDefs }); // eslint-disable-line @typescript-eslint/no-unused-vars
        return ok({ result, share: shareCode(result) });
      } catch (e: any) {
        console.error('business-test submit:', e?.message);
        return fail(500, { message: 'Резултатот не може да се пресмета. Обидете се повторно.' });
      }
    }

    case 'event':
      if (limited(req, 'bt-event', 120, HOUR)) return tooMany();
      return ok(); // click counters are not kept here (no database)

    default:
      return fail(404, { message: 'Not found' });
  }
}
