// Content loading, derived progress state, spaced revision and the adaptive daily session.

import { addEvent, allEvents, cfg } from './store.js?v=202611280011';

// A card is checked 1, 3, 7 and 14 days apart; the fourth clean pass finishes it.
export const INTERVALS = [1, 3, 7, 14];
export const MASTERED_AFTER = 4;
export const HOLD_DAYS = 2; // right by Guess or with a hint: same step, checked again this soon
// Revision is budgeted in minutes per calendar date (a failed card costs repairs too).
export const REVIEW_MIN = 45;
export const REVIEW_MIN_BACKLOG = 60; // while more than BACKLOG cards are waiting
export const REVIEW_MIN_FALLBACK = 15;
export const BACKLOG = 20;
// A card that has failed this often is taught again (easy question + its lesson step)
// instead of being tested once more; a few a day.
export const LEECH_FAILS = 3;
export const RELEARN_PER_DAY = 3;
export const REPAIRS_PER_SKILL = 2;
// Question files; a file's "area" field (not its name) decides the subject, so an area can span files.
// Extension files (calc2, py2, ...) add questions to skills defined in the base files.
const AREAS = ['ps', 'ps2', 'ps3', 'ps4', 'ps5', 'ps6', 'la', 'la2', 'la3', 'la4', 'la5',
  'calc', 'calc2', 'calc3', 'py', 'py2', 'dsa', 'dsa2', 'dsa3', 'dsa4', 'dsa5',
  'db', 'db2', 'db3', 'db4', 'ml', 'ml2', 'ml3', 'ml4', 'ml5', 'ml6', 'ml7', 'ml8', 'ai', 'ai2', 'ga'];

export const content = { plan: null, skills: {}, questions: {}, bySkill: {}, theory: new Set() };

// Data URLs carry the build version (stamped on this module's own URL by tools/bump_version.py),
// so browsers and the service worker can cache them; a new deploy changes every URL.
export const VERSION = new URL(import.meta.url).searchParams.get('v') || String(Date.now());
export const dataUrl = (path) => `${path}?v=${VERSION}`;

export async function loadContent() {
  // plan, question files and hint files are all fetched at once, then read in order
  const getJson = async (path) => {
    try {
      const r = await fetch(dataUrl(path));
      return r.ok ? await r.json() : null;
    } catch {
      return null;
    }
  };
  const planP = fetch(dataUrl('data/plan.json')).then((r) => r.json());
  const hintsP = Promise.all(AREAS.map((area) => getJson(`data/hints/${area}.json`)));
  const files = await Promise.all(AREAS.map((area) => getJson(`data/questions/${area}.json`)));
  content.plan = await planP;
  for (const [i, area] of AREAS.entries()) {
    try {
      const j = files[i];
      if (!j) continue;
      for (const [id, s] of Object.entries(j.skills || {})) {
        content.skills[id] = { id, area: j.area || area, ...s };
        if (s.theory) content.theory.add(s.theory);
      }
      for (const q of j.questions || []) {
        content.questions[q.id] = q;
        (content.bySkill[q.skill] ||= []).push(q);
      }
    } catch {
      // a missing or broken area file should not take the whole app down
    }
  }
  // per-question hints (data/hints/<file>.json: {qid: [notice, setup, first step]}) are only
  // needed when "Atak gaye?" is tapped, so the app does not wait for them; until they arrive
  // the generic hints are used
  content.hintsReady = hintsP.then((all) => {
    for (const hints of all) {
      for (const [qid, h] of Object.entries(hints || {})) {
        if (content.questions[qid] && Array.isArray(h) && h.length === 3) content.questions[qid].hints = h;
      }
    }
  });
}

// ---------- dates ----------

export function today() {
  return isoDate(new Date());
}

export function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  return isoDate(new Date(y, m - 1, d + n));
}

export function daysBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

// ---------- derived state ----------

export function derive() {
  const events = allEvents();
  const cards = {};
  const dayLogs = {};
  const logList = [];
  const seen = {};
  const attempts = [];
  const mocks = [];
  const stuck = {}; // latest "Kahan atke?" answer per question
  for (const e of events) {
    if (e.type === 'stuck') { stuck[e.qid] = e; continue; }
    // theory-player tries (older builds recorded them) do not use up practice questions
    if (e.type === 'attempt' && e.sid === 'theory') continue;
    if (e.type === 'attempt') {
      attempts.push(e);
      const s = (seen[e.qid] ||= { n: 0, last: 0 });
      s.n++;
      s.last = e.ts;
    } else if (e.type === 'card') {
      applyCard(cards, e);
    } else if (e.type === 'daylog') {
      // the first completion decides plan progress; re-attempts are kept in logList only
      // a day counts as done at its first non-partial log (partial = topic part left for later)
      if (!dayLogs[e.day] && !e.partial) dayLogs[e.day] = e;
      logList.push(e);
    } else if (e.type === 'mock') {
      mocks.push(e);
    }
  }
  return { cards, dayLogs, logList, seen, attempts, mocks, stuck: Object.values(stuck) };
}

// Status of one plan day for lists: done, fallback, re-attempt count, attempts.
export function dayStatus(state, dayNum) {
  const logs = state.logList.filter((l) => l.day === dayNum);
  const first = state.dayLogs[dayNum];
  return {
    done: !!first || dayNum < 18,
    partial: !first && dayNum >= 18 && logs.some((l) => l.partial),
    fallback: logs.some((l) => l.mode === 'fallback' || l.fallback),
    reattempts: logs.filter((l) => l.mode === 'reattempt').length,
    history: first ? String(first.mode || '').startsWith('history') : dayNum < 18,
    logs,
    attempts: state.attempts.filter((a) => a.day === dayNum),
  };
}

const gapAt = (passes) => INTERVALS[Math.min(passes, INTERVALS.length - 1)];

// A miss costs one step, not the whole ladder, and at most one step a day.
function stepDown(c, date) {
  if (c.slipped !== date) c.passes = Math.max(0, c.passes - 1);
  c.slipped = date;
}

// Card events: open (a miss, or a Guess/hint answer, outside revision), good / again / hold
// (the card's own check: clean pass / wrong / right by Guess or with a hint).
function applyCard(cards, e) {
  let c = cards[e.skill];
  if (e.action === 'open') {
    const due = addDays(e.date, e.dueIn || 1);
    if (!c || c.mastered) {
      c = cards[e.skill] = {
        skill: e.skill, passes: 0, failures: 0, reviews: 0, opened: e.date, since: e.date,
        due, last: null, notes: [], lowconf: !!e.lowconf, mastered: false, slipped: null,
      };
    } else if (e.lowconf) {
      const soon = addDays(e.date, HOLD_DAYS);
      if (c.due <= e.date || soon < c.due) c.due = soon;
      c.since = e.date;
    } else {
      stepDown(c, e.date);
      // a check already planned sooner stays where it is
      if (c.due <= e.date || due < c.due) c.due = due;
      c.since = e.date;
    }
    if (e.note) c.notes.push(e.note);
    c.lowconf = c.lowconf && !!e.lowconf;
  } else if (c && !c.mastered && e.action === 'good') {
    const waited = daysBetween(c.since || c.opened, e.date);
    c.passes++;
    // remembered across a longer wait than the next step asks for (an overdue card): skip that step;
    // the last step is never skipped, and an already-seen question earns no skip
    if (!e.rep && c.passes < MASTERED_AFTER - 1 && waited >= gapAt(c.passes)) c.passes++;
    c.reviews++;
    c.last = c.since = e.date;
    c.lastCheck = 'good';
    if (c.passes >= MASTERED_AFTER) c.mastered = true;
    c.due = addDays(e.date, gapAt(c.passes));
  } else if (c && e.action === 'again') {
    if (c.mastered) {
      c.mastered = false;
      c.passes = MASTERED_AFTER - 1;
    }
    stepDown(c, e.date);
    c.failures++;
    c.reviews++;
    c.last = c.since = e.date;
    c.lastCheck = 'again';
    c.due = addDays(e.date, 1);
  } else if (c && !c.mastered && (e.action === 'hold' || e.action === 'relearn')) {
    // hold: right by Guess or with a hint. relearn: taught again instead of tested.
    // Either way the step stays and a fresh variant checks it in a couple of days.
    c.reviews++;
    c.last = c.since = e.date;
    c.lastCheck = e.action;
    c.due = addDays(e.date, HOLD_DAYS);
  }
}

// A card whose last check failed and that has failed often: testing it again teaches nothing.
export function isLeech(c) {
  return !c.mastered && c.failures >= LEECH_FAILS && c.lastCheck === 'again';
}

// How much a card is worth doing now: a new card's first check comes before everything
// (that is when forgetting is fastest), then exam weight × how late the card is for its step.
function cardScore(c, date) {
  const first = c.reviews === 0 && daysBetween(c.opened, date) <= 2;
  const late = Math.min(3, daysBetween(c.due, date) / gapAt(c.passes));
  return (first ? 100 : 0) + Math.sqrt(subjectWeightPerSkill(c.skill)) * (1 + late);
}

export function dueCards(state, date = today()) {
  return Object.values(state.cards)
    .filter((c) => !c.mastered && c.due <= date && c.last !== date && content.bySkill[c.skill]?.length)
    .map((c) => [c, cardScore(c, date)])
    .sort((a, b) => b[1] - a[1] || a[0].due.localeCompare(b[0].due))
    .map(([c]) => c);
}

export function skillStats(state) {
  const stats = {};
  for (const a of state.attempts) {
    if (a.mode === 'repair' || a.mode === 'learn' || a.mode === 'relearn' || a.repeated || a.skipped) continue;
    const s = (stats[a.skill] ||= { n: 0, ok: 0 });
    s.n++;
    if (a.correct && a.conf !== 'Guess' && !a.hint) s.ok++;
  }
  return stats;
}

export function weakSkills(state) {
  const st = skillStats(state);
  const impact = (id) => (1 - st[id].ok / st[id].n) * subjectWeightPerSkill(id);
  return Object.entries(st)
    .filter(([id, s]) => s.n >= 3 && s.ok / s.n < 0.6 && content.skills[id])
    .map(([id]) => id)
    .sort((a, b) => impact(b) - impact(a));
}

// ---------- target 72 ----------

export const TARGET = 72;
// Average marks per paper in GATE DA 2024–2026 (sums to 100).
export const SUBJECTS = {
  'Probability & Statistics': { areas: ['ps'], marks: 18.3 },
  'Programming, DS & Algorithms': { areas: ['py', 'dsa'], marks: 16 },
  'General Aptitude': { areas: ['ga'], marks: 15 },
  'Machine Learning': { areas: ['ml'], marks: 13.7 },
  'Databases & Warehousing': { areas: ['db'], marks: 12 },
  'Linear Algebra': { areas: ['la'], marks: 10 },
  'Artificial Intelligence': { areas: ['ai'], marks: 8 },
  'Calculus & Optimization': { areas: ['calc'], marks: 7 },
};
const NEG = 0.5 / 3; // about half the marks are MCQ, and a wrong MCQ costs a third
const MIN_N = 10;

function subjectOfArea(area) {
  return Object.keys(SUBJECTS).find((s) => SUBJECTS[s].areas.includes(area));
}

export function subjectWeightPerSkill(skillId) {
  const sk = content.skills[skillId];
  const subj = sk && subjectOfArea(sk.area);
  if (!subj) return 0;
  const n = Object.values(content.skills).filter((s) => SUBJECTS[subj].areas.includes(s.area)).length || 1;
  return SUBJECTS[subj].marks / n;
}

// Expected exam marks per subject from recent first-pass accuracy (last 60 unseen attempts).
export function target72(state) {
  const rows = [];
  const all = state.attempts.filter((a) => a.mode !== 'repair' && a.mode !== 'learn' && a.mode !== 'relearn' && !a.repeated && !a.skipped && content.skills[a.skill]);
  for (const [name, s] of Object.entries(SUBJECTS)) {
    const mine = all.filter((a) => s.areas.includes(content.skills[a.skill].area)).slice(-60);
    const n = mine.length;
    const ok = mine.filter((a) => a.correct && !a.hint).length;
    const acc = n ? ok / n : null;
    const known = n >= 3; // 3–9 attempts give a provisional, low-data value
    const lowData = n < MIN_N;
    const expected = known ? Math.max(0, s.marks * (acc - (1 - acc) * NEG)) : null;
    rows.push({ name, marks: s.marks, n, acc, known, lowData, expected });
  }
  const knownRows = rows.filter((r) => r.known);
  const accAll = knownRows.length ? knownRows.reduce((t, r) => t + r.acc * r.n, 0) / knownRows.reduce((t, r) => t + r.n, 0) : null;
  for (const r of rows) {
    r.assumed = !r.known && accAll !== null;
    if (r.assumed) r.expected = Math.max(0, r.marks * (accAll - (1 - accAll) * NEG));
    // marks recoverable by lifting this subject to 85% accuracy
    // no gain figure without any data of the subject's own
    r.gain = r.n ? Math.max(0, r.marks * (0.85 - (0.15) * NEG) - (r.expected ?? 0)) : null;
  }
  const total = accAll === null ? null : rows.reduce((t, r) => t + (r.expected || 0), 0);
  const nTotal = rows.reduce((t, r) => t + r.n, 0);
  return {
    rows: rows.sort((a, b) => (b.gain ?? -1) - (a.gain ?? -1)),
    total,
    knownMarks: knownRows.reduce((t, r) => t + r.marks, 0),
    accAll,
    lowData: nTotal < 60 || rows.some((r) => r.known && r.lowData),
    band: nTotal ? Math.min(15, Math.round(40 / Math.sqrt(nTotal))) : null,
  };
}

// Skills whose repair would add the most expected marks.
export function focusSkills(state, k = 3) {
  const st = skillStats(state);
  const scored = Object.entries(st)
    .filter(([id, s]) => content.skills[id] && s.n >= 3 && s.ok / s.n < 0.75)
    .map(([id, s]) => ({ id, acc: s.ok / s.n, n: s.n, impact: (1 - s.ok / s.n) * subjectWeightPerSkill(id) }));
  for (const c of Object.values(state.cards)) {
    if (!c.mastered && content.skills[c.skill] && !st[c.skill]) {
      scored.push({ id: c.skill, acc: null, n: 0, impact: subjectWeightPerSkill(c.skill) * (0.5 + 0.1 * c.failures) });
    }
  }
  return scored.sort((a, b) => b.impact - a.impact).slice(0, k);
}

// ---------- plan position ----------

export function planStatus(state, date = today()) {
  const days = content.plan.days;
  const current = days.find((d) => d.day >= 18 && !state.dayLogs[d.day]) || days[days.length - 1];
  const remaining = days.filter((d) => d.seq >= current.seq).length;
  const behind = current.date ? Math.max(0, daysBetween(current.date, date)) : 0;
  const projectedEnd = addDays(date, remaining - 1);
  const exam = cfg.examDate || content.plan.meta.examEarliest;
  return {
    current,
    remaining,
    behind,
    projectedEnd,
    exam,
    daysToExam: daysBetween(date, exam),
    bufferDays: daysBetween(projectedEnd, exam) - 1,
    doneCount: days.filter((d) => d.day < 18 || state.dayLogs[d.day]).length,
    total: days.length,
  };
}

// ---------- session ----------

const LS_SESSION = 'gdc.session';

export function skillsForDays(dayNums) {
  const want = new Set(dayNums);
  return Object.values(content.skills)
    .filter((s) => (s.days || []).some((d) => want.has(d)) && content.bySkill[s.id]?.length)
    .map((s) => s.id);
}

export const PARTS = {
  review: 'Revision cards',
  topic: 'Brush-up + today’s topic',
  mixed: 'Mixed older topics',
  ga: 'General Aptitude',
};
const DEFAULT_ORDER = ['review', 'topic', 'mixed', 'ga'];
const LS_ORDER = 'gdc.order';

export function getOrder() {
  try {
    const o = JSON.parse(localStorage.getItem(LS_ORDER) || 'null');
    if (Array.isArray(o) && o.length === DEFAULT_ORDER.length && DEFAULT_ORDER.every((p) => o.includes(p))) return o;
  } catch {}
  return [...DEFAULT_ORDER];
}

export function setOrder(order) {
  try { localStorage.setItem(LS_ORDER, JSON.stringify(order)); } catch {}
}

// "Seekho": on a new topic day, one easy question per topic skill comes first, and the lesson
// step it needs is shown right after it (question first, theory in small pieces).
// Checkpoint days (many topics at once) and re-attempts skip it.
function learnCount(day, opts, fallback, revisionOnly) {
  if (!opts.learn || revisionOnly || opts.reattempt) return 0;
  const skills = skillsForDays([day.day, ...((day.mergedDays) || [])]);
  const theories = new Set(skills.map((s) => content.skills[s].theory).filter(Boolean));
  if (!skills.length || theories.size > 3) return 0;
  return Math.min(fallback ? 2 : 6, skills.length);
}

function withLearn(order, n) {
  const o = order.filter((p) => p !== 'learn');
  if (!n) return o;
  const i = o.indexOf('topic');
  o.splice(i < 0 ? 0 : i, 0, 'learn');
  return o;
}

export function newSession(day, opts = {}) {
  const fallback = !!opts.fallback;
  const revisionOnly = !!opts.revisionOnly;
  const base = day.questionTarget || 28;
  const ga = revisionOnly || fallback ? 0 : base >= 38 ? 10 : 8;
  const core = Math.max(0, base - ga);
  const session = {
    day: day.day,
    date: today(),
    started: Date.now(),
    activeMs: 0,
    capMin: revisionOnly ? 45 : fallback ? 50 : Math.round(day.plannedHours * 60),
    base: { topic: revisionOnly ? 0 : fallback ? 6 : Math.round(core * 0.7), mixed: revisionOnly || fallback ? 0 : core - Math.round(core * 0.7), ga },
    gaSkill: day.ga,
    topicSkills: skillsForDays([day.day, ...((day.mergedDays) || [])]),
    spacedSkills: skillsForDays(day.spacedDays || []),
    repairQueue: [],
    served: [],
    mode: revisionOnly ? 'revision' : fallback ? 'fallback' : 'normal',
    reattempt: !!opts.reattempt,
    order: withLearn(opts.order || getOrder(), learnCount(day, opts, fallback, revisionOnly)),
    sid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    ended: false,
  };
  session.base.learn = learnCount(day, opts, fallback, revisionOnly);
  // continuing an unfinished day: the time already spent counts against today's cap
  if (opts.carryMs) session.activeMs = Math.min(opts.carryMs, session.capMin * 60000);
  saveSession(session);
  return session;
}

// Work already done on an unfinished day (all sessions and devices), for "continue" and the time cap.
export function dayCarry(state, dayNum) {
  const reSids = new Set(state.logList.filter((l) => l.mode === 'reattempt').map((l) => l.sid));
  const prev = state.attempts.filter((a) => a.day === dayNum && !a.re && !reSids.has(a.sid));
  return {
    n: prev.length,
    ms: prev.reduce((s, a) => s + Math.min(a.ms || 0, 10 * 60000), 0),
  };
}

const STALE_MS = 3 * 86400000;

export function loadSession() {
  try {
    const s = JSON.parse(localStorage.getItem(LS_SESSION) || 'null');
    if (!s || s.ended) return null;
    // a session left open past midnight continues; new attempts get today's date
    if (s.date !== today()) {
      if (Date.now() - s.started > STALE_MS) return null;
      s.date = today();
      saveSession(s);
    }
    return s;
  } catch {
    return null;
  }
}

export function saveSession(s) {
  try {
    localStorage.setItem(LS_SESSION, JSON.stringify(s));
  } catch {
    // ignore
  }
}

export function sessionAttempts(session, state) {
  // sessions before ids existed are matched by date and day
  if (!session.sid) return state.attempts.filter((a) => a.date === session.date && a.day === session.day);
  // re-attempts and revision-only runs stand alone
  if (session.reattempt || session.mode === 'revision') return state.attempts.filter((a) => a.sid === session.sid);
  // a normal run counts every non-re-attempt attempt of its day, from any session or device,
  // so a refresh, a new date or another device continues the day instead of restarting it
  const reSids = new Set(state.logList.filter((l) => l.mode === 'reattempt').map((l) => l.sid));
  return state.attempts.filter((a) => a.sid === session.sid
    || (a.day === session.day && !a.re && !reSids.has(a.sid)));
}

export function sessionCounts(session, state) {
  const mine = sessionAttempts(session, state);
  const count = (m) => mine.filter((a) => a.mode === m).length;
  const firstPass = mine.filter((a) => ['diag', 'topic', 'mixed'].includes(a.mode) && !a.repeated);
  // "own" = right without Guess and without a hint; this drives the adaptive targets
  const fpOk = firstPass.filter((a) => a.correct && a.conf !== 'Guess' && !a.hint).length;
  // plain right/answered per part, for the accuracy ring (Seekho is learning, not scored)
  const partOf = (a) => (a.mode === 'diag' ? 'topic' : a.mode);
  const scored = mine.filter((a) => a.mode !== 'learn' && a.mode !== 'relearn');
  const byPart = {};
  for (const a of scored) {
    const b = (byPart[partOf(a)] ||= { ok: 0, n: 0 });
    b.n++;
    if (a.correct) b.ok++;
  }
  // a card is looked at once a day, as a check ("review") or as a re-teach ("relearn")
  const isCard = (a) => a.mode === 'review' || a.mode === 'relearn';
  const todays = state.attempts.filter((a) => a.date === session.date);
  const reviewedToday = new Set(todays.filter(isCard).map((a) => a.skill));
  // revision is counted per calendar date, not per plan day: a day that runs over several
  // dates gets its revision on each of them. A revision-only run counts its own cards.
  const revPool = session.mode === 'revision' ? mine : todays;
  const revMs = revPool.filter((a) => isCard(a) || (a.mode === 'repair' && a.from === 'review'))
    .reduce((s, a) => s + Math.min(a.ms || 0, 8 * 60000), 0);
  return {
    attempts: mine.length,
    correct: mine.filter((a) => a.correct).length,
    review: revPool.filter(isCard).length,
    reviewMs: revMs,
    relearn: todays.filter((a) => a.mode === 'relearn').length,
    learn: count('learn'),
    diag: count('diag'),
    topic: count('topic') + count('diag'),
    mixed: count('mixed'),
    ga: count('ga'),
    repair: count('repair'),
    firstPass: firstPass.length,
    firstPassOk: fpOk,
    firstPassGuessed: firstPass.filter((a) => a.correct && (a.conf === 'Guess' || a.hint)).length,
    scored: scored.length,
    scoredOk: scored.filter((a) => a.correct).length,
    byPart,
    reviewedToday,
    repairsBySkill: mine.filter((a) => a.mode === 'repair').reduce((m, a) => ((m[a.skill] = (m[a.skill] || 0) + 1), m), {}),
    // repairs per part they came from; repairs recorded before "from" existed are placed by skill
    repairFrom: mine.filter((a) => a.mode === 'repair').reduce((m, a) => {
      const p = a.from
        || ((session.topicSkills || []).includes(a.skill) ? 'topic'
          : String(a.skill).startsWith('ga.') ? 'ga'
            : mine.some((x) => x.mode === 'review' && x.skill === a.skill) ? 'review' : 'mixed');
      m[p] = (m[p] || 0) + 1;
      return m;
    }, {}),
  };
}

const PART_OF = { review: 'review', relearn: 'review', diag: 'topic', topic: 'topic', mixed: 'mixed', ga: 'ga', learn: 'learn' };

// Minutes of revision for today: more while a backlog is waiting. Cards already checked
// today are counted in, so the figure does not drop in the middle of a day.
export function reviewBudgetMin(session, state) {
  if (session.mode === 'fallback') return REVIEW_MIN_FALLBACK;
  const checked = Object.values(state.cards).filter((c) => c.last === session.date).length;
  return dueCards(state).length + checked > BACKLOG ? REVIEW_MIN_BACKLOG : REVIEW_MIN;
}

// Roughly how many more cards fit into what is left of today's revision time.
export function reviewLeft(session, state, counts) {
  const waiting = dueCards(state).filter((c) => !counts.reviewedToday.has(c.skill));
  const leeches = waiting.filter(isLeech).length;
  const due = waiting.length - leeches + Math.min(leeches, Math.max(0, RELEARN_PER_DAY - counts.relearn));
  const leftMs = session.mode === 'revision'
    ? session.capMin * 60000 - session.activeMs
    : reviewBudgetMin(session, state) * 60000 - counts.reviewMs;
  if (!due || leftMs <= 0) return 0;
  // time per card so far (its repairs included), eased in from a 4-minute guess
  const perCard = (3 * 4 * 60000 + counts.reviewMs) / (3 + counts.review);
  return Math.min(due, Math.max(1, Math.round(leftMs / perCard)));
}

// Targets move with first-pass accuracy instead of staying fixed at the plan's number.
export function targets(session, counts) {
  const t = { ...session.base, note: '' };
  if (session.mode !== 'normal' || counts.firstPass < 6) return t;
  const acc = counts.firstPassOk / counts.firstPass;
  if (acc < 0.6) {
    // a fixed, smaller target (never below what is already done) — it must not move
    // ahead with every answer, or the part never ends
    t.topic = Math.max(counts.topic, Math.round(t.topic * 0.75));
    t.mixed = Math.round(t.mixed * 0.5);
    t.note = `Naye Topic/Mixed sawaal pehli baar me khud se sahi: ${counts.firstPassOk}/${counts.firstPass} (${Math.round(acc * 100)}%)${counts.firstPassGuessed ? ` — ${counts.firstPassGuessed} sahi the par Guess/ishara se, wo isme nahi gine` : ''}. Isliye aaj naye sawaal thode kam, repair zyada.`;
  } else if (acc >= 0.8) {
    t.mixed = t.mixed + 4;
    t.note = `Naye Topic/Mixed sawaal pehli baar me khud se sahi: ${counts.firstPassOk}/${counts.firstPass} (${Math.round(acc * 100)}%). Isliye purane topics ke 4 extra mixed sawaal.`;
  }
  return t;
}

export function timeUp(session) {
  return session.activeMs >= session.capMin * 60000;
}

function pickQuestion(skill, session, state, level) {
  const pool = content.bySkill[skill] || [];
  const served = new Set(session.served);
  const unseen = pool.filter((q) => !state.seen[q.id] && !served.has(q.id));
  let cands = unseen;
  if (level) {
    const atLevel = unseen.filter((q) => (q.level || 1) === level);
    if (atLevel.length) cands = atLevel;
  }
  if (cands.length) return { q: cands[Math.floor(Math.random() * cands.length)], repeated: false };
  const old = pool.filter((q) => !served.has(q.id)).sort((a, b) => (state.seen[a.id]?.last || 0) - (state.seen[b.id]?.last || 0));
  return old.length ? { q: old[0], repeated: true } : null;
}

// Re-teaching wants an easy question, new or not: unseen level-1 first, then the level-1
// question seen longest ago, then whatever the skill has.
function pickEasy(skill, session, state) {
  const served = new Set(session.served);
  const easy = (content.bySkill[skill] || []).filter((q) => (q.level || 1) === 1 && !served.has(q.id))
    .sort((a, b) => (state.seen[a.id]?.last || 0) - (state.seen[b.id]?.last || 0));
  return easy.length ? { q: easy[0], repeated: !!state.seen[easy[0].id] } : pickQuestion(skill, session, state, 1);
}

// Last resort when a skill has no fresh question left today: an already-seen one (even from
// this session), wrong ones first, then the longest ago; never one of the last 6 shown.
// It is flagged as a repeat, so it does not count as fresh evidence.
function pickRepeat(skill, session, state) {
  const recent = new Set(session.served.slice(-6));
  const wrong = new Set(state.attempts.filter((a) => a.skill === skill && !a.correct).map((a) => a.qid));
  const pool = (content.bySkill[skill] || []).filter((q) => !recent.has(q.id));
  pool.sort((a, b) => Number(wrong.has(b.id)) - Number(wrong.has(a.id)) || (state.seen[a.id]?.last || 0) - (state.seen[b.id]?.last || 0));
  return pool.length ? { q: pool[0], repeated: true } : null;
}

function rotate(list, n) {
  return list.length ? list[n % list.length] : null;
}

export function nextItem(session, state) {
  if (session.ended || session.stopped) return null;
  const counts = sessionCounts(session, state);
  const t = targets(session, counts);
  const parts = makeParts(session, state, counts, t);

  // a part the student switched to stays first until it runs out; only its own repairs
  // come in between, repairs from other parts wait until then
  if (session.forcePart && !parts[session.forcePart]?.()) session.forcePart = null;
  const force = session.forcePart;
  for (let i = 0; i < session.repairQueue.length;) {
    const r = session.repairQueue[i];
    if (force && r.from && r.from !== force) { i++; continue; }
    const picked = pickQuestion(r.skill, session, state);
    if (picked) {
      // the picked repair moves to the front, so submit() removes the right entry
      if (i) session.repairQueue.unshift(...session.repairQueue.splice(i, 1));
      return { ...picked, skill: r.skill, mode: 'repair', from: r.from, label: 'Fresh variant · repair' };
    }
    session.repairQueue.splice(i, 1);
  }
  if (timeUp(session)) return null;

  const order = session.mode === 'revision' ? ['review'] : session.order || DEFAULT_ORDER;
  for (const part of order) {
    const item = parts[part]?.();
    if (item) return item;
  }
  return null;
}

// Whether a part can serve a question right now (used before switching to it).
export function partHasItem(session, state, part) {
  const counts = sessionCounts(session, state);
  return !!makeParts(session, state, counts, targets(session, counts))[part]?.();
}

function makeParts(session, state, counts, t) {
  // a re-attempted day may reuse questions already seen (they are flagged as repeats)
  const ok = (picked) => picked && (!picked.repeated || session.reattempt);
  const topic = session.topicSkills;
  const parts = {
    review() {
      const due = dueCards(state).filter((c) => !counts.reviewedToday.has(c.skill));
      if (!due.length) return null;
      // a revision-only run ends on its own time cap; a day has a revision budget
      if (session.mode !== 'revision' && counts.reviewMs >= reviewBudgetMin(session, state) * 60000) return null;
      // cards that keep failing are taught again first, a few a day; the rest of them wait
      const leech = counts.relearn < RELEARN_PER_DAY
        ? due.filter(isLeech).sort((a, b) => b.failures - a.failures)[0] : null;
      if (leech) {
        const picked = pickEasy(leech.skill, session, state);
        if (picked) return { ...picked, skill: leech.skill, mode: 'relearn', label: `Dobara seekho · ye card ${leech.failures} baar atka — try karo, phir theory ka tukda` };
      }
      const c = due.find((x) => !isLeech(x));
      if (!c) return null;
      const picked = pickQuestion(c.skill, session, state);
      return picked ? { ...picked, skill: c.skill, mode: 'review', label: 'Delayed revision · fresh variant' } : null;
    },
    learn() {
      const n = session.base.learn || 0;
      if (counts.learn >= n || !topic.length) return null;
      for (let i = 0; i < topic.length; i++) {
        const skill = rotate(topic, counts.learn + i);
        const picked = pickQuestion(skill, session, state, 1);
        if (ok(picked)) return { ...picked, skill, mode: 'learn', label: 'Seekho · pehle khud try karo, phir theory ka tukda' };
      }
      return null;
    },
    topic() {
      if (counts.topic >= t.topic || !topic.length) return null;
      // after a Seekho part the brush-up is not closed-book any more
      const mode = counts.diag < 3 && session.mode === 'normal' && !session.base.learn ? 'diag' : 'topic';
      for (let i = 0; i < topic.length; i++) {
        const skill = rotate(topic, counts.topic + i);
        const level = mode === 'diag' ? 1 : counts.topic < t.topic / 2 ? 1 : 2;
        const picked = pickQuestion(skill, session, state, level);
        if (ok(picked)) return { ...picked, skill, mode, label: mode === 'diag' ? 'Closed-book brush-up' : 'Today’s topic' };
      }
      // today's bank is used up: practise again on seen questions (wrong ones first)
      for (let i = 0; i < topic.length; i++) {
        const skill = rotate(topic, counts.topic + i);
        const picked = pickRepeat(skill, session, state);
        if (picked) return { ...picked, skill, mode: 'topic', label: 'Today’s topic · dobara (naye sawaal khatam)' };
      }
      return null;
    },
    mixed() {
      if (counts.mixed >= t.mixed) return null;
      // older topics whose revision card is due come first: the answer is that card's check
      for (const c of dueCards(state)) {
        if (topic.includes(c.skill) || c.skill.startsWith('ga.') || isLeech(c)) continue;
        const picked = pickQuestion(c.skill, session, state, 2);
        if (picked && !picked.repeated) return { ...picked, skill: c.skill, mode: 'mixed', label: 'Mixed · older topic · revision card due' };
      }
      const pool = [...new Set([...weakSkills(state), ...session.spacedSkills])].filter((s) => !topic.includes(s));
      if (!pool.length) return null;
      for (let i = 0; i < pool.length; i++) {
        const skill = rotate(pool, counts.mixed + i);
        const picked = pickQuestion(skill, session, state, 2);
        if (ok(picked)) return { ...picked, skill, mode: 'mixed', label: 'Mixed · older topic' };
      }
      for (let i = 0; i < pool.length; i++) {
        const skill = rotate(pool, counts.mixed + i);
        const picked = pickRepeat(skill, session, state);
        if (picked) return { ...picked, skill, mode: 'mixed', label: 'Mixed · older topic · dobara' };
      }
      return null;
    },
    ga() {
      if (counts.ga >= t.ga) return null;
      const gaSkills = Object.keys(content.skills).filter((s) => s.startsWith('ga.'));
      // every third question leaves the day's GA skill: a due GA card first, else the next skill in turn
      const dueGa = dueCards(state).find((c) => c.skill.startsWith('ga.'));
      const skill = counts.ga % 3 === 2 ? dueGa?.skill || rotate(gaSkills, counts.ga) : session.gaSkill;
      const picked = pickQuestion(skill, session, state) || pickQuestion(session.gaSkill, session, state);
      return picked ? { ...picked, skill: picked.q.skill, mode: 'ga', label: 'General Aptitude' } : null;
    },
  };
  return parts;
}

// ---------- grading ----------

// How a NAT answer should be entered, worked out from the key's tolerance.
export function natHint(q) {
  const { value, tol = 0 } = q.answer;
  if (Number.isInteger(value) && tol < 0.5) return 'Integer answer';
  if (!tol) return 'Exact value (decimal me)';
  const places = Math.max(0, Math.ceil(-Math.log10(tol * 2)));
  return places ? `${places} decimal tak (jaise ${(0.123456).toFixed(places)})` : 'Integer tak round karo';
}

export function parseNat(raw) {
  const s = String(raw).trim();
  if (s.includes(',')) return null;
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  return Number(s);
}

export function grade(q, response) {
  if (q.type === 'NAT') {
    const v = parseNat(response);
    if (v === null) return { valid: false };
    const tol = (q.answer?.tol || 0) + 1e-9 * Math.max(1, Math.abs(q.answer.value));
    const correct = Math.abs(v - q.answer.value) <= tol;
    const trap = correct ? null : (q.traps || []).find((t) => Math.abs(v - t.value) <= Math.max(tol, 1e-6 * Math.max(1, Math.abs(t.value))));
    return { valid: true, correct, value: v, trap };
  }
  const chosen = new Set(response);
  if (!chosen.size) return { valid: false };
  const right = new Set(q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0));
  const correct = chosen.size === right.size && [...chosen].every((i) => right.has(i));
  return { valid: true, correct, chosen: [...chosen], right: [...right] };
}

export const TRAP_CLASSES = {
  C1: 'Converse / missing condition / over-claim',
  C2: 'Swapped paired concepts',
  C3: 'Wrong neighbouring formula',
  C4: 'Square / scale',
  C5: 'Boundary / strictness / endpoints',
  C6: 'Counting / off-by-one / partial step',
  C7: 'Independence / prior / conditional inversion',
  C8: 'Structural impossibility / "always"',
  C9: 'Property misapplied',
  C10: 'Surface look-alike',
  C11: 'Sign / direction',
};

// Trap classes behind a wrong response: chosen wrong options, or the matched NAT trap.
export function trapsOf(q, g) {
  if (g.correct) return [];
  if (q.type === 'NAT') return g.trap?.trap ? [g.trap.trap] : [];
  return g.chosen.map((i) => q.options[i]).filter((o) => !o.correct && o.trap).map((o) => o.trap);
}

// Records the attempt, updates revision cards and queues repair variants.
export function submit(session, item, response, conf, ms) {
  const q = item.q;
  const g = grade(q, response);
  if (!g.valid) return { ...g };
  const skill = content.skills[q.skill];
  const date = session.date;
  const traps = trapsOf(q, g);
  addEvent('attempt', {
    qid: q.id, skill: q.skill, subject: skill?.subject || '', day: session.day, date,
    mode: item.mode, resp: response, correct: g.correct, conf, repeated: item.repeated, ms, sid: session.sid,
    ...(item.hints ? { hint: item.hints } : {}),
    ...(item.mode === 'repair' && item.from ? { from: item.from } : {}),
    ...(session.reattempt ? { re: true } : {}),
    ...(traps.length ? { traps } : {}),
  });

  const state = derive();
  const counts = sessionCounts(session, state);
  const repairsDone = counts.repairsBySkill[q.skill] || 0;
  const out = { ...g, traps, repairQueued: false, showTheory: false, stopSkill: false, cardOpened: false };
  // Seekho questions are for learning: no cards, no repair, no accuracy
  if (item.mode === 'learn') {
    session.served.push(q.id);
    saveSession(session);
    return { ...out, learn: true };
  }
  // a re-taught card is not graded either: its step stays and a fresh variant checks it later
  if (item.mode === 'relearn') {
    addEvent('card', { skill: q.skill, action: 'relearn', date });
    session.served.push(q.id);
    saveSession(session);
    return { ...out, learn: true, relearn: true };
  }
  const guessed = conf === 'Guess' || item.hints > 0; // solved with a hint = not yet yours

  // A new question on a skill whose card is due is that card's check, whichever part asked it,
  // so the same skill is not tested twice in a day and a clean answer anywhere moves the card on.
  const card = state.cards[q.skill];
  const cardDue = card && !card.mastered && card.due <= date && card.last !== date;
  if (item.mode === 'review' || (cardDue && item.mode !== 'repair' && !item.repeated)) {
    const action = !g.correct ? 'again' : guessed ? 'hold' : 'good';
    addEvent('card', {
      skill: q.skill, action, date,
      ...(item.mode !== 'review' ? { via: item.mode } : {}),
      ...(item.repeated ? { rep: true } : {}),
    });
    const now = derive().cards[q.skill];
    out.card = { action, passes: now.passes, due: now.due, mastered: now.mastered, via: item.mode !== 'review' };
  } else if (!g.correct && item.mode !== 'repair') {
    addEvent('card', { skill: q.skill, action: 'open', date, note: q.id });
    out.cardOpened = true;
    out.cardWas = card && !card.mastered ? 'down' : 'new';
  } else if (g.correct && guessed && item.mode !== 'repair') {
    addEvent('card', { skill: q.skill, action: 'open', date, lowconf: true, note: q.id });
    out.cardOpened = true;
    out.cardWas = card && !card.mastered ? 'held' : 'new';
  }

  if (item.mode === 'repair') session.repairQueue.shift();
  if (!g.correct) {
    if (repairsDone < REPAIRS_PER_SKILL) {
      // remember which part the mistake came from, so the bar can show "Topic 7/11 · +3 repair"
      session.repairQueue.unshift({ skill: q.skill, from: item.mode === 'repair' ? item.from : PART_OF[item.mode] });
      out.repairQueued = true;
      out.showTheory = repairsDone >= 1;
    } else {
      out.stopSkill = true;
      out.showTheory = true;
    }
  }
  session.served.push(q.id);
  saveSession(session);
  return out;
}

// True when the day's topic part is clearly unfinished (less than half of its target).
export function topicShort(session, state) {
  if (session.mode === 'revision' || !session.topicSkills.length) return false;
  const c = sessionCounts(session, state);
  return c.topic < Math.ceil(session.base.topic / 2);
}

export function endSession(session, { hours, anxiety, notes, partial = false }) {
  const state = derive();
  const c = sessionCounts(session, state);
  addEvent('daylog', {
    day: session.day, date: session.date, hours, anxiety, notes, mode: session.reattempt ? 'reattempt' : session.mode,
    fallback: session.mode === 'fallback', sid: session.sid, order: session.order,
    partial: !!partial && !session.reattempt, stopped: !!session.stopped, topicDone: c.topic, topicTarget: session.base.topic,
    attempts: c.attempts, correct: c.correct, firstPass: c.firstPass, firstPassOk: c.firstPassOk,
  });
  session.ended = true;
  saveSession(session);
}
