// Regression: a correct answer must not reopen an already reduced Topic target.
import assert from 'node:assert/strict';
globalThis.window = { addEventListener() {} };
const { sessionCounts, targets, nextItem, content } = await import('../js/engine.js');
const skill = 'test.topic';
const session = { sid: 'original', date: '2027-01-01', mode: 'normal', day: 32,
  base: {topic: 14, mixed: 6, learn: 4}, topicSkills: [skill], order: ['topic'], repairQueue: [],
  activeMs: 0, capMin: 100, served: [] };
const state = {logList: [], attempts: [], seen: {}, cards: {}};
content.bySkill[skill] = [{id: 'unseen', skill, level: 2}];
const counts = (s = session) => sessionCounts(s, state);
const limits = (s = session) => targets(s, counts(s));
const answer = (correct, mode = 'topic', extra = {}) => state.attempts.push({sid: session.sid, day: session.day,
  date: session.date, skill, mode, correct, conf: 'Sure', ...extra});

for (const ok of [false, false, true, true, true, true]) answer(ok);
assert.equal(limits().topic, 14); // a poor start before six samples doesn't latch
answer(false); // 4/7 triggers the cut
assert.deepEqual([limits().topic, limits().mixed], [11, 3]);
answer(false); answer(true);
for (let i = 0; i < 5; i++) answer(true, 'repair', {from: 'topic'});
assert.equal(limits().topic - counts().topic, 2);
answer(true); // 6/10, exactly 60%
assert.equal(limits().topic - counts().topic, 1);
assert.equal(counts().repairFrom.topic, 5);
// No local flag required: continuing from synced attempts reconstructs the same cut.
const resume = {...session, sid: 'another-device', date: '2027-01-02'};
assert.equal(limits(resume).topic, 11);
assert.equal(nextItem(resume, state).mode, 'topic');
answer(true, 'topic', {sid: resume.sid, date: resume.date});
assert.equal(nextItem(resume, state), null);
assert.equal(limits({...resume, reattempt: true, sid: 'fresh-run'}).topic, 14);
assert.equal(limits({...resume, mode: 'fallback', base: {topic: 6, mixed: 0}}).topic, 6);
state.attempts.length = 0;
for (let i = 0; i < 6; i++) answer(true);
assert.equal(limits().mixed, 10); // original strong-day behaviour
console.log('Adaptive targets: 2 → 1 → done, repairs separate, same cut after resume.');
