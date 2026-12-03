'use strict';
// Trimmed copy of nexa.v1 server/config/aiModels.js — only what the business test's AI questions need.
const DEFAULT_MODEL = 'gpt-5-mini';
const OPENAI_UTILITY_MODEL = process.env.OPENAI_UTILITY_MODEL || DEFAULT_MODEL;
const EFFORT_UTILITY = process.env.AI_EFFORT_UTILITY || 'minimal';
const FLOOR_UTILITY = 2000;
const FLOOR_MAIN = 8000;

const isReasoningModel = (name) => /^(gpt-5|o\d)/i.test(name || '');
const floorForEffort = (effort) => (effort === 'minimal' ? FLOOR_UTILITY : FLOOR_MAIN);

/** Reasoning model → drop temperature, max_tokens → max_completion_tokens (floored), add reasoning_effort. */
function completionParams(params = {}, { effort } = {}) {
  const out = { ...params };
  const m = out.model || OPENAI_UTILITY_MODEL;
  out.model = m;
  if (isReasoningModel(m)) {
    const eff = effort || EFFORT_UTILITY;
    const requested = out.max_completion_tokens || out.max_tokens || 0;
    out.max_completion_tokens = Math.max(requested, floorForEffort(eff));
    delete out.max_tokens;
    delete out.temperature;
    out.reasoning_effort = eff;
  }
  return out;
}

module.exports = { DEFAULT_MODEL, OPENAI_UTILITY_MODEL, isReasoningModel, completionParams };
