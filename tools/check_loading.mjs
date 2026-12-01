// Run with Node 22+: verify that lazy loading preserves every practice pool and answer key.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

globalThis.window = { addEventListener() {} };
const data = new URL('../data/', import.meta.url);
const read = file => readFile(new URL(file, data), 'utf8').then(JSON.parse);
const requests = [];
let failOnce;
globalThis.fetch = async url => {
  const file = new URL(url, 'http://localhost/').pathname.slice('/data/'.length);
  requests.push(file);
  if (file === failOnce) { failOnce = null; return new Response(null, { status: 503 }); }
  return { ok: true, json: () => read(file) };
};
const { content, loadContent, loadQuestions, loadHints, skillsForDays, grade } = await import('../js/engine.js');
await Promise.all([loadContent(), loadContent()]);
assert.deepEqual(requests.sort(), ['catalog.json', 'plan.json']);
const daySkills = skillsForDays([32]);
assert.ok(daySkills.includes('dsa.sort-mix'));
const q = content.bySkill['dsa.sort-mix'][0];
assert.equal(q.stem, undefined);
assert.equal(content.questions[q.id], q);
const file = `questions/${q.bank}.json`;
failOnce = file;
await assert.rejects(loadQuestions([q]));
await Promise.all([loadQuestions([q]), loadQuestions([q])]);
assert.equal(requests.filter(r => r === file).length, 2, 'one failed request, one shared retry');
assert.ok(q.stem && !q.hints);
await Promise.all([loadHints(q), loadHints(q)]);
assert.equal(requests.filter(r => r.startsWith('hints/')).length, 1);
assert.equal(q.hints.length, 3);

const expected = new Set();
for (const f of await readdir(new URL('questions/', data))) {
  if (!f.endsWith('.json')) continue;
  for (const source of (await read('questions/' + f)).questions) {
    expected.add(source.id);
    const item = content.questions[source.id];
    assert.ok(content.bySkill[source.skill].includes(item));
    assert.deepEqual([item.bank, item.level, item.marks, item.type], [f.slice(0, -5), source.level, source.marks, source.type]);
    await loadQuestions([item]);
    const answer = source.type === 'NAT' ? String(source.answer.value) : source.options.flatMap((o, i) => o.correct ? [i] : []);
    assert.ok(grade(item, answer).correct, source.id);
  }
}
assert.equal(expected.size, Object.keys(content.questions).length);
console.log(`Lazy selection, request sharing, retry, hints and grading OK for ${expected.size} questions.`);
