export const STORAGE_KEY = 'aot5121-v1';
export const emptyProgress = () => ({ version: 1, history: [], questions: {}, session: null });
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
}
export function correctAnswer(question, selected = []) {
  return selected.length === question.correct.length && new Set(selected).size === selected.length && selected.every(i => question.correct.includes(i));
}
export function filterQuestions(questions, config, progress = {}) {
  return questions.filter(q => (config.mode === 'transversal' ? q.transversal : !q.transversal && config.chapters.includes(q.chapter)) && config.levels.includes(q.level) && (config.type === 'all' || (config.type === 'single' ? q.correct.length === 1 : q.correct.length > 1)) && (!config.errorsOnly || progress[q.id]?.lastCorrect === false));
}
/** @param {any[]} questions @param {string} kind @param {string} title @param {string|null} caseId */
export function createSession(questions, kind = 'quiz', title = 'Ma séance', caseId = null) {
  return { id: crypto.randomUUID(), kind, title, caseId, started: new Date().toISOString(), index: 0, items: questions.map(q => ({ id: q.id, order: shuffle(q.options.map((_, i) => i)), selected: [] })) };
}
export function finishSession(progress, session, lookup) {
  if (progress.history.some(h => h.id === session.id)) return progress;
  const answers = session.items.map(item => ({ ...item, correct: correctAnswer(lookup[item.id], item.selected) }));
  const score = answers.filter(a => a.correct).length;
  const result = { ...session, answers, score, total: answers.length, finished: new Date().toISOString() };
  const stats = { ...progress.questions };
  for (const a of answers) { const prev = stats[a.id] || { attempts: 0, successes: 0 }; stats[a.id] = { attempts: prev.attempts + 1, successes: prev.successes + Number(a.correct), lastCorrect: a.correct, lastSeen: result.finished }; }
  return { ...progress, history: [result, ...progress.history].slice(0, 200), questions: stats, session: null };
}
export function validateProgress(value, lookup) {
  const fail = () => { throw new Error('Ce fichier ne contient pas une sauvegarde compatible.'); };
  if (!value || value.version !== 1 || !Array.isArray(value.history) || value.history.length > 200 || !value.questions || typeof value.questions !== 'object' || Array.isArray(value.questions)) fail();
  const validItems = items => Array.isArray(items) && items.length > 0 && items.length <= 100 && items.every(i => {
    const q = lookup[i.id];
    return q && Array.isArray(i.order) && i.order.length === q.options.length && new Set(i.order).size === q.options.length && i.order.every(n => Number.isInteger(n) && n >= 0 && n < q.options.length) && Array.isArray(i.selected) && new Set(i.selected).size === i.selected.length && i.selected.every(n => Number.isInteger(n) && n >= 0 && n < q.options.length);
  });
  for (const h of value.history) if (!h || typeof h.id !== 'string' || typeof h.title !== 'string' || !['quiz','case'].includes(h.kind) || !Number.isFinite(Date.parse(h.finished)) || !validItems(h.answers) || h.total !== h.answers.length || !Number.isInteger(h.score) || h.score !== h.answers.filter(i => correctAnswer(lookup[i.id], i.selected)).length) fail();
  for (const [id, q] of Object.entries(value.questions)) if (!lookup[id] || !q || !Number.isInteger(q.attempts) || q.attempts < 1 || !Number.isInteger(q.successes) || q.successes < 0 || q.successes > q.attempts || typeof q.lastCorrect !== 'boolean') fail();
  if (value.session && (!validItems(value.session.items) || !Number.isInteger(value.session.index) || value.session.index < 0 || value.session.index >= value.session.items.length || !['quiz','case'].includes(value.session.kind) || typeof value.session.id !== 'string' || typeof value.session.title !== 'string' || !Number.isFinite(Date.parse(value.session.started)))) fail();
  return { version: 1, history: value.history, questions: value.questions, session: value.session || null };
}
