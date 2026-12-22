// Tests for skills/harness/load.mjs. Each test builds a temporary skills root from this repo's harness
// folder plus small fixture skills, and replays recorded hook payloads (test/fixtures/).
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TESTS = path.dirname(fileURLToPath(import.meta.url));
const HARNESS = path.join(path.dirname(TESTS), 'skills', 'harness');
const FIXTURES = path.join(TESTS, 'fixtures');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'load-test-'));
after(() => fs.rmSync(TMP, { recursive: true, force: true }));

// The slots principles.md names, per bucket: the signed inventory.
const SLOTS = {
  Knowledge: ['Name: entry point'],
  Tasks: ['Name: what one outcome is here',
    ...['backlog', 'to scope', 'ready', 'in progress', 'closed', 'retired'].map(s => `State: ${s}`),
    ...['create', 'log entry', 'tick a criterion', 'close', 'retire'].map(o => `Operation: ${o}`)],
  Source: ['open', 'add a version', 'post a verdict', 'accept'].map(o => `Operation: ${o}`),
};

const skillMd = (name, { extendz, uses, metadata, body }) => [
  '---', `name: ${name}`, 'description: >-', `  Fixture skill ${name}.`, '  Folded onto a second line.',
  ...(metadata ?? (extendz || uses ? ['metadata:', ...(extendz ? [`  extends: ${extendz}`] : []),
    ...(uses ? [`  uses: ${uses}`] : [])] : [])),
  '---', '', `# ${name}`, '', body ?? `Marker: MK-${name.toUpperCase()}.`, '',
].join('\n');
const fills = (slots, marker) => [`Marker: ${marker}.`, '',
  ...slots.flatMap(s => [`## ${s}`, '', `How ${s.toLowerCase()} works here.`, ''])].join('\n');

const PACKAGE = { // the harness package's workflows (fixtures for the real ones)
  triage: { uses: 'refactor' }, garden: { uses: 'refactor' }, audit: { uses: 'refactor' },
  verify: { uses: 'implement' }, implement: {}, scope: {}, demo: {},
};
const BASE = { // seams from a base package
  'refactor-style': { extendz: 'refactor' }, 'triage-labels': { extendz: 'triage' },
  tdd: { extendz: 'implement' }, 'fresh-eyes': { extendz: 'verify' },
  tracker: { body: fills(SLOTS.Tasks, 'MK-TASKS') },
};
const PROJECT = { // the project's own seams
  wiki: { body: fills(SLOTS.Knowledge, 'MK-KNOWLEDGE') },
  'git-flow': { body: fills(SLOTS.Source, 'MK-SOURCE') },
  'demo-notes': { extendz: 'demo' },
};
const BUCKETS = ['# Project', '', '## Buckets', '- Knowledge: docs/ (seams: wiki)',
  '- Tasks: the tracker (seams: tracker)', '- Source: this repository (seams: git-flow)', '', '## Other', ''].join('\n');

const write = (dir, skills) => {
  for (const [name, spec] of Object.entries(skills)) {
    if (spec === null) continue;
    fs.mkdirSync(path.join(dir, name), { recursive: true });
    fs.writeFileSync(path.join(dir, name, 'SKILL.md'), typeof spec === 'string' ? spec : skillMd(name, spec));
  }
};
const copyHarness = dest => fs.cpSync(HARNESS, dest, { recursive: true });

// layout "flat": real folders in .agents/skills and .claude/skills.
// layout "linked": the installer's chain .claude/skills/x -> .agents/skills/x -> node_modules/<pkg>/skills/x,
// with the project's seams as real folders in .agents/skills.
let count = 0;
function project({ layout = 'linked', pkg = {}, base = {}, own = {}, instructions = BUCKETS } = {}) {
  const proj = path.join(TMP, `p${count++}`);
  const sets = { 'agent-harness': { ...PACKAGE, ...pkg }, 'base-package': { ...BASE, ...base } };
  const ownSkills = { ...PROJECT, ...own };
  for (const agent of ['.agents', '.claude']) fs.mkdirSync(path.join(proj, agent, 'skills'), { recursive: true });
  if (layout === 'flat') {
    for (const agent of ['.agents', '.claude']) {
      const root = path.join(proj, agent, 'skills');
      copyHarness(path.join(root, 'harness'));
      for (const skills of [...Object.values(sets), ownSkills]) write(root, skills);
    }
  } else {
    for (const [name, skills] of Object.entries(sets)) {
      const dir = path.join(proj, 'node_modules', name, 'skills');
      write(dir, skills);
      if (name === 'agent-harness') copyHarness(path.join(dir, 'harness'));
      for (const s of fs.readdirSync(dir)) fs.symlinkSync(`../../node_modules/${name}/skills/${s}`, path.join(proj, '.agents/skills', s));
    }
    write(path.join(proj, '.agents/skills'), ownSkills);
    for (const s of fs.readdirSync(path.join(proj, '.agents/skills')))
      fs.symlinkSync(`../../.agents/skills/${s}`, path.join(proj, '.claude/skills', s));
  }
  if (instructions !== null) fs.writeFileSync(path.join(proj, 'AGENTS.md'), instructions);
  return proj;
}

// A recorded payload with its cwd ("/project") moved to the temp project, then changed by `edit`.
function payload(name, proj, edit = {}) {
  const text = fs.readFileSync(path.join(FIXTURES, `${name}.json`), 'utf8').replaceAll('/project', proj);
  return { ...JSON.parse(text), ...edit };
}

// Runs load through <proj>/<agent>/skills/harness/load.mjs; returns the parsed output.
function run(proj, args, hook, { agent = '.claude' } = {}) {
  const script = path.join(proj, agent, 'skills', 'harness', 'load.mjs');
  const r = spawnSync(process.execPath, [script, ...args], {
    cwd: proj, input: hook === undefined ? '' : typeof hook === 'string' ? hook : JSON.stringify(hook), encoding: 'utf8',
  });
  const result = { status: r.status, stdout: r.stdout, stderr: r.stderr, text: '', event: undefined };
  if (r.stdout) {
    const out = JSON.parse(r.stdout); // must be valid JSON
    assert.deepEqual(Object.keys(out), ['hookSpecificOutput']);
    result.event = out.hookSpecificOutput.hookEventName;
    result.text = out.hookSpecificOutput.additionalContext;
  }
  return result;
}
const session = (proj, extra = [], hook, opts) => run(proj, ['session', '--instructions', 'AGENTS.md', ...extra], hook, opts);
// The warning lines of a warnings block, after checking that it ends by naming setup.md once.
const warningsOf = text => {
  const lines = text.match(/<harness-warnings>\n([\s\S]*?)\n<\/harness-warnings>/)?.[1].split('\n') ?? [];
  if (lines.length) assert.match(lines.pop(), /^See .*\/harness\/setup\.md\.$/);
  return lines;
};
const seamNames = text => [...text.matchAll(/<seam name="([^"]+)"/g)].map(m => m[1]);
const lastLine = text => text.split('\n').at(-1);
const CODE = /^code word: [\w]+:[\w:-]*:[0-9a-f]{6}$/;

for (const layout of ['flat', 'linked']) {
  test(`${layout}: session start prints principles and the selected seams, in order`, () => {
    const proj = project({ layout });
    for (const [name, agent] of [['claude-session-startup', '.claude'], ['claude-session-resume', '.claude'],
      ['codex-session-resume', '.agents']]) {
      const r = session(proj, ['--tested'], payload(name, proj), { agent });
      assert.equal(r.status, 0);
      assert.equal(r.event, 'SessionStart');
      const root = path.join(proj, agent, 'skills');
      assert.ok(r.text.startsWith(`<harness-principles path="${root}/harness/principles.md">\n# Principles`));
      assert.match(r.text, /Operations: create, log entry, tick a criterion/);
      assert.deepEqual(seamNames(r.text), ['wiki', 'tracker', 'git-flow']);
      assert.ok(r.text.includes(`<seam name="tracker" bucket="Tasks" path="${root}/tracker/SKILL.md">\n# tracker`));
      assert.ok(!r.text.includes('description:'), 'seam body without frontmatter');
      assert.ok(!r.text.includes('<harness-warnings>'));
      assert.ok(!r.text.includes('code word'));
      assert.ok(!r.text.includes('read its SKILL.md again'));
    }
  });

  test(`${layout}: skill paths bring what they should`, () => {
    const proj = project({ layout });
    const cases = [
      ['claude-posttooluse-skill', {}, '.claude', 'triage', ['refactor-style', 'triage-labels']],
      ['claude-userpromptexpansion', {}, '.claude', 'triage', ['refactor-style', 'triage-labels']],
      ['claude-userpromptexpansion', { command_name: '/triage' }, '.claude', 'triage', ['refactor-style', 'triage-labels']],
      ['claude-posttooluse-skill', { tool_input: { skill: 'verify' } }, '.claude', 'verify', ['tdd', 'fresh-eyes']],
      ['claude-posttooluse-read', {}, '.claude', 'implement', ['tdd']],
      ['codex-userpromptsubmit', {}, '.agents', 'demo', ['demo-notes']],
      ['codex-pretooluse-bash', {}, '.agents', 'demo', ['demo-notes']],
      ['codex-posttooluse-bash', {}, '.agents', 'demo', ['demo-notes']],
    ];
    for (const [name, edit, agent, skill, seams] of cases) {
      const r = run(proj, ['skill', '--tested'], payload(name, proj, edit), { agent });
      assert.equal(r.status, 0, name);
      assert.equal(r.event, payload(name, proj).hook_event_name);
      assert.ok(r.text.startsWith(`<skill name="${skill}">\n`), `${name}: ${r.text.slice(0, 80)}`);
      assert.ok(r.text.endsWith('</skill>'));
      assert.deepEqual(seamNames(r.text), seams, name);
      assert.ok(!r.text.includes('code word'));
    }
  });
}

test('triage brings the refactor body, then refactor seams, then its own seams', () => {
  const proj = project();
  const { text } = run(proj, ['skill', '--tested'], payload('claude-posttooluse-skill', proj));
  const refactor = fs.readFileSync(path.join(HARNESS, 'refactor.md'), 'utf8').trim();
  assert.ok(text.includes(`<harness-file name="refactor">\n${refactor}\n</harness-file>`));
  const root = path.join(proj, '.claude/skills');
  assert.ok(text.includes(`<seam name="refactor-style" extends="refactor" path="${root}/refactor-style/SKILL.md">`));
  assert.ok(text.includes(`<seam name="triage-labels" extends="triage" path="${root}/triage-labels/SKILL.md">`));
  assert.ok(text.indexOf('<harness-file') < text.indexOf('refactor-style') && text.indexOf('refactor-style') < text.indexOf('triage-labels'));
  assert.ok(!text.includes('MK-TRIAGE.'), 'not the triage body itself');
});

test('verify brings implement\'s seams, not implement\'s body', () => {
  const proj = project();
  const { text } = run(proj, ['skill', '--tested'], payload('claude-posttooluse-skill', proj, { tool_input: { skill: 'verify' } }));
  assert.ok(text.includes('<seam name="tdd" extends="implement"'));
  assert.ok(!text.includes('MK-IMPLEMENT'));
  assert.ok(!text.includes('<harness-file'));
});

test('several skills in one tool input are each printed once', () => {
  const proj = project();
  const command = 'cat .agents/skills/triage/SKILL.md ./.agents/skills/triage/SKILL.md "$PWD"/x && cat .agents/skills/verify/SKILL.md';
  const { text } = run(proj, ['skill', '--tested'], payload('codex-pretooluse-bash', proj, { tool_input: { command } }), { agent: '.agents' });
  assert.deepEqual([...text.matchAll(/<skill name="(\w+)">/g)].map(m => m[1]), ['triage', 'verify']);
});

test('mentions that are not calls or reads of an installed skill print nothing', () => {
  const proj = project();
  const read = payload('claude-posttooluse-read', proj);
  const bash = payload('codex-posttooluse-bash', proj);
  const triagePath = path.join(proj, '.claude/skills/triage/SKILL.md');
  const cases = [
    ['unrelated path', { ...read, tool_input: { file_path: path.join(proj, 'README.md') } }],
    ['path outside the root', { ...read, tool_input: { file_path: '/tmp/other/triage/SKILL.md' } }],
    ['same name in another root', { ...bash, tool_input: { command: 'cat home/skills/demo/SKILL.md' } }],
    ['quoted mention in tool output', { ...bash, tool_input: { command: 'echo one' }, tool_response: `${triagePath} triage` }],
    ['quoted mention in Read output', { ...read, tool_input: { file_path: path.join(proj, 'notes.md') } }],
    ['other plugin\'s skill', payload('claude-posttooluse-skill', proj, { tool_input: { skill: 'other:triage' } })],
    ['unknown typed command', payload('claude-userpromptexpansion', proj, { command_name: 'compact' })],
    ['$name not a word', payload('codex-userpromptsubmit', proj, { prompt: 'cost is US$demo' })],
    ['non-skill tool call', payload('codex-pretooluse-bash', proj, { tool_input: { command: 'echo one' } })],
  ];
  for (const [what, hook] of cases) {
    for (const extra of [['--tested'], []]) {
      const r = run(proj, ['skill', ...extra], hook);
      assert.equal(r.status, 0, what);
      assert.equal(r.stdout, '', `${what} ${extra}: ${r.stdout}`);
    }
  }
});

test('a skill with no seams and no uses prints nothing, or only the code word when unconfirmed', () => {
  const proj = project();
  for (const skill of ['scope', 'tdd']) { // a workflow, and a seam called directly
    const hook = payload('claude-posttooluse-skill', proj, { tool_input: { skill } });
    assert.equal(run(proj, ['skill', '--tested'], hook).stdout, '');
    assert.match(run(proj, ['skill'], hook).text, new RegExp(`^code word: PostToolUse:${skill}:[0-9a-f]{6}$`));
  }
});

test('code word: present without --tested, absent with it, different each run', () => {
  const proj = project();
  const s1 = session(proj, [], payload('claude-session-startup', proj)).text;
  const s2 = session(proj, [], payload('claude-session-startup', proj)).text;
  assert.match(lastLine(s1), /^code word: SessionStart:startup:[0-9a-f]{6}$/);
  assert.notEqual(lastLine(s1), lastLine(s2));
  assert.match(lastLine(session(proj, [], payload('codex-session-compact', proj), { agent: '.agents' }).text),
    /^code word: SessionStart:compact:[0-9a-f]{6}$/);
  assert.match(lastLine(session(proj, [], payload('claude-subagent-start', proj)).text), /^code word: SubagentStart:[\w-]+:[0-9a-f]{6}$/);
  const k = run(proj, ['skill'], payload('claude-userpromptexpansion', proj)).text;
  assert.match(lastLine(k), /^code word: UserPromptExpansion:triage:[0-9a-f]{6}$/);
  assert.ok(k.startsWith('<skill name="triage">'));
  assert.ok(!session(proj, ['--tested'], payload('claude-session-startup', proj)).text.includes('code word'));
});

test('the compaction line comes only on compact, before the code word', () => {
  const proj = project();
  const line = 'If you were running a skill and its steps are no longer in your context, read its SKILL.md again.';
  for (const [name, agent] of [['claude-session-compact', '.claude'], ['codex-session-compact', '.agents']]) {
    assert.ok(session(proj, ['--tested'], payload(name, proj), { agent }).text.endsWith(`</seam>\n\n${line}`), name);
    const lines = session(proj, [], payload(name, proj), { agent }).text.split('\n');
    assert.equal(lines.at(-3), line);
    assert.match(lines.at(-1), CODE);
  }
  for (const name of ['claude-session-startup', 'claude-session-resume', 'codex-session-resume', 'claude-subagent-start', 'codex-subagent-start'])
    assert.ok(!session(proj, [], payload(name, proj)).text.includes(line), name);
});

test('subagent start gets principles and seams but no warnings', () => {
  const proj = project({ own: { bad: { extendz: 'nowhere' } } });
  for (const [name, agent] of [['claude-subagent-start', '.claude'], ['codex-subagent-start', '.agents']]) {
    const r = run(proj, ['session'], payload(name, proj), { agent });
    assert.equal(r.event, 'SubagentStart');
    assert.ok(r.text.startsWith('<harness-principles'));
    assert.ok(!r.text.includes('<harness-warnings>'));
    const full = session(proj, [], payload(name, proj), { agent });
    assert.deepEqual(seamNames(full.text), ['wiki', 'tracker', 'git-flow']);
  }
});

test('a manual run with empty or malformed stdin acts as a session start', () => {
  const proj = project();
  for (const input of [undefined, 'not json']) {
    const r = session(proj, ['--tested'], input);
    assert.equal(r.status, 0);
    assert.equal(r.event, 'SessionStart');
    assert.deepEqual(seamNames(r.text), ['wiki', 'tracker', 'git-flow']);
  }
  assert.equal(run(proj, ['skill', '--tested'], undefined).stdout, '');
});

test('usage errors exit 2 with a message on stderr', () => {
  const proj = project();
  for (const args of [[], ['help'], ['session', '--instructions'], ['session', '--bogus'], ['skill', '--instructions', 'AGENTS.md']]) {
    const r = run(proj, args, '');
    assert.equal(r.status, 2, args.join(' '));
    assert.equal(r.stdout, '');
    assert.match(r.stderr, /^usage: load session/);
  }
});

// Warnings: each fires on a broken fixture and is gone once fixed; the block names setup.md once.
const warns = (proj, args = ['--instructions', 'AGENTS.md']) =>
  warningsOf(run(proj, ['session', ...args, '--tested'], payload('claude-session-startup', proj)).text);

test('a sound setup prints no warnings, and the warnings block names setup.md', () => {
  assert.deepEqual(warns(project()), []);
  const proj = project();
  const lines = warningsOf(session(proj, [], payload('claude-session-startup', proj)).text);
  assert.deepEqual(lines, ['- setup unconfirmed']);
});

test('warning: no --instructions, missing file, no Buckets block', () => {
  const proj = project();
  assert.match(warns(proj, [])[0], /^- no --instructions given$/);
  assert.match(warns(proj, ['--instructions', 'MISSING.md'])[0], new RegExp(`instructions file ${proj}/MISSING.md not found`));
  const none = project({ instructions: '# Project\n\nNo buckets here.\n' });
  assert.deepEqual(warns(none).map(w => w.replace(/ \(see .*\)$/, '')), [`- no Buckets block in ${none}/AGENTS.md`]);
  assert.deepEqual(seamNames(session(none, ['--tested'], payload('claude-session-startup', none)).text), []);
});

test('the instructions path is taken relative to the hook cwd', () => {
  const proj = project();
  fs.mkdirSync(path.join(proj, 'sub'));
  fs.writeFileSync(path.join(proj, 'sub', 'AGENTS.md'), '# Sub\n');
  const hook = payload('claude-session-startup', proj, { cwd: path.join(proj, 'sub') });
  assert.match(warningsOf(session(proj, ['--tested'], hook).text)[0], /no Buckets block in .*\/sub\/AGENTS\.md/);
});

test('warning: a seam named in the Buckets block is not installed, without a slot cascade', () => {
  const broken = BUCKETS.replace('(seams: tracker)', '(seams: tracker, ghost)').replace('(seams: wiki)', '(seams: gone)');
  const lines = warns(project({ instructions: broken }));
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^- seam gone named for Knowledge in the Buckets block is not installed/);
  assert.match(lines[1], /^- seam ghost named for Tasks in the Buckets block is not installed/);
  assert.deepEqual(warns(project()), []);
});

test('a bucket without a line warns once; a line without seams leaves every slot open', () => {
  const noLine = BUCKETS.replace('- Source: this repository (seams: git-flow)\n', '');
  const a = warns(project({ instructions: noLine }));
  assert.equal(a.length, 1);
  assert.match(a[0], /^- no line for Source in the Buckets block/);
  const noSeams = BUCKETS.replace(' (seams: tracker)', '');
  const b = warns(project({ instructions: noSeams }));
  assert.equal(b.length, 1);
  assert.match(b[0], /^- Tasks: no selected seam fills "Name: what one outcome is here"/);
});

test('warning: extends or uses that names nothing', () => {
  const proj = project({ own: { 'bad-seam': { extendz: 'trackers principles' }, 'bad-flow': { uses: 'nothing' } } });
  const lines = warns(proj);
  const root = path.join(proj, '.claude/skills');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith(`- ${root}/bad-flow/SKILL.md: uses "nothing" names no skill or harness file`));
  assert.ok(lines[1].startsWith(`- ${root}/bad-seam/SKILL.md: extends "trackers" names no skill or harness file`));
  assert.ok(lines[2].includes('extends "principles"'), 'principles.md is not a harness file');
  // A seam on a harness file or a workflow is fine.
  assert.deepEqual(warns(project({ own: { 'ok-seam': { extendz: 'refactor scope' } } })), []);
});

test('warning: unreadable metadata, never a silent skip', () => {
  const variants = {
    'inline-map': ['metadata: {extends: implement}'],
    list: ['metadata:', '  extends:', '    - implement'],
    'flow-list': ['metadata:', '  extends: [implement]'],
    'nested-map': ['metadata:', '  extends:', '    target: implement'],
  };
  for (const [name, metadata] of Object.entries(variants)) {
    const proj = project({ own: { [name]: { metadata } } });
    assert.deepEqual(warns(proj), [`- unreadable metadata in ${path.join(proj, '.claude/skills', name, 'SKILL.md')}`], name);
  }
  const ok = ['metadata:', '  extends: "implement"', '  version: 1.0.0', '  note: >-', '    folded', '    text'];
  const proj = project({ own: { quoted: { metadata: ok } } });
  assert.deepEqual(warns(proj), []);
  const r = run(proj, ['skill', '--tested'], payload('claude-posttooluse-skill', proj, { tool_input: { skill: 'implement' } }));
  assert.deepEqual(seamNames(r.text), ['quoted', 'tdd']);
});

test('warning: unfilled slots, per bucket; a heading without content does not fill', () => {
  const partial = SLOTS.Tasks.filter(s => s !== 'State: retired' && s !== 'Operation: retire');
  const tracker = { body: `${fills(partial, 'MK-TASKS')}\n## Operation: retire\n\n### Note\n` };
  const lines = warns(project({ base: { tracker } }));
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^- Tasks: no selected seam fills "State: retired", "Operation: retire"$/);
  // An unselected seam that fills them does not count; a selected one does.
  const extra = { 'tracker-extra': { body: fills(['state: Retired', 'OPERATION: RETIRE'], 'MK-EXTRA') } };
  assert.equal(warns(project({ base: { tracker }, own: extra })).length, 1);
  const instructions = BUCKETS.replace('(seams: tracker)', '(seams: tracker, tracker-extra)');
  assert.deepEqual(warns(project({ base: { tracker }, own: extra, instructions })), []);
});

test('slots read from principles.md match the signed inventory', () => {
  const empty = { body: 'Nothing here yet.' };
  const lines = warns(project({ base: { tracker: empty }, own: { wiki: empty, 'git-flow': empty } }));
  const listed = lines.map(l => l.match(/^- (\w+): no selected seam fills (.*)$/)).map(m => [m[1], m[2]]);
  assert.deepEqual(listed, Object.entries(SLOTS).map(([b, slots]) => [b, slots.map(s => `"${s}"`).join(', ')]));
});

test('warning order follows the specification', () => {
  const instructions = BUCKETS.replace('(seams: git-flow)', '(seams: ghost)');
  const proj = project({ instructions, base: { tracker: { body: 'empty' } },
    own: { bad: { extendz: 'nowhere' }, odd: { metadata: ['metadata: {a: b}'] } } });
  const kinds = warningsOf(run(proj, ['session', '--instructions', 'AGENTS.md'], payload('claude-session-startup', proj)).text)
    .map(l => l.match(/not installed|names no skill|unreadable metadata|no selected seam|setup unconfirmed/)[0]);
  assert.deepEqual(kinds, ['not installed', 'names no skill', 'unreadable metadata', 'no selected seam', 'setup unconfirmed']);
});

test('the symlinked install finds base and project seams through both agent folders', () => {
  const proj = project({ layout: 'linked' });
  assert.ok(fs.lstatSync(path.join(proj, '.claude/skills/harness')).isSymbolicLink());
  for (const agent of ['.claude', '.agents']) {
    const { text } = session(proj, ['--tested'], payload('claude-session-startup', proj), { agent });
    assert.ok(text.includes(`path="${path.join(proj, agent, 'skills', 'git-flow', 'SKILL.md')}"`), 'project seam, unresolved path');
    const k = run(proj, ['skill', '--tested'], payload('codex-userpromptsubmit', proj), { agent }).text;
    assert.deepEqual(seamNames(k), ['demo-notes']);
    const t = run(proj, ['skill', '--tested'], payload('claude-posttooluse-skill', proj), { agent }).text;
    assert.deepEqual(seamNames(t), ['refactor-style', 'triage-labels'], 'base seams');
  }
});

test('a Claude read of .claude/skills/<x>/SKILL.md counts when load is called through .agents', () => {
  const proj = project({ layout: 'linked' });
  const hook = payload('claude-posttooluse-read', proj);
  hook.tool_input.file_path = path.join(proj, '.claude/skills/implement/SKILL.md');
  const r = run(proj, ['skill', '--tested'], hook, { agent: '.agents' });
  assert.deepEqual(seamNames(r.text), ['tdd']);
});

test('a path that only starts like a SKILL.md, such as a backup, prints nothing', () => {
  const proj = project();
  const hook = payload('claude-posttooluse-read', proj);
  hook.tool_input.file_path = path.join(proj, '.claude/skills/implement/SKILL.md.bak');
  assert.equal(run(proj, ['skill', '--tested'], hook).stdout, '');
});

test('a failing load still tells the model, in a warnings block, and exits 0', () => {
  const proj = project({ layout: 'flat' });
  fs.rmSync(path.join(proj, '.claude/skills/harness/principles.md'));
  const r = session(proj, ['--tested'], payload('claude-session-startup', proj));
  assert.equal(r.status, 0);
  assert.match(r.text, /^<harness-warnings>\n- load failed: /);
});

test('a heading inside a fenced example fills no slot, and a fenced Buckets block is no block', () => {
  const body = ['Marker: MK-SOURCE.', '', ...SLOTS.Source.filter(s => s !== 'Operation: accept').flatMap(s => [`## ${s}`, '', '```sh', 'run it', '```', '']),
    'An example:', '', '````md', '```', '## Operation: accept', '', 'How.', '```', '````', ''].join('\n');
  assert.deepEqual(warns(project({ own: { 'git-flow': { body } } })), ['- Source: no selected seam fills "Operation: accept"']);
  const fenced = project({ instructions: `# Project\n\n\`\`\`\n${BUCKETS}\n\`\`\`\n` });
  assert.deepEqual(warns(fenced), [`- no Buckets block in ${fenced}/AGENTS.md`]);
});

test('a seam selected twice, or reached twice by one skill, is printed once', () => {
  const instructions = BUCKETS.replace('(seams: git-flow)', '(seams: git-flow, git-flow, wiki)');
  const proj = project({ instructions, own: { both: { extendz: 'implement verify' } } });
  assert.deepEqual(seamNames(session(proj, ['--tested'], payload('claude-session-startup', proj)).text), ['wiki', 'tracker', 'git-flow']);
  const { text } = run(proj, ['skill', '--tested'], payload('claude-posttooluse-skill', proj, { tool_input: { skill: 'verify' } }));
  assert.deepEqual(seamNames(text), ['both', 'tdd', 'fresh-eyes']);
});

test('a shell command counts by the literal paths in it: an echoed one does, a brace-expanded one does not', () => {
  const proj = project();
  const names = command => seamNames(run(proj, ['skill', '--tested'],
    payload('codex-pretooluse-bash', proj, { tool_input: { command } }), { agent: '.agents' }).text);
  assert.deepEqual(names('echo .agents/skills/implement/SKILL.md'), ['tdd']);
  assert.deepEqual(names('cat .agents/skills/{implement,demo}/SKILL.md'), []);
});

test('a fenced example in principles.md declares no slot', () => {
  const proj = project({ layout: 'flat' });
  const file = path.join(proj, '.claude/skills/harness/principles.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('## Source\n', '## Source\n\n```\nOperations: imaginary.\n```\n'));
  assert.deepEqual(warns(proj), []);
});

test('two skills in one prompt bring a common seam or harness file once; separate calls bring it each time', () => {
  const proj = project();
  const typed = prompt => run(proj, ['skill', '--tested'], payload('codex-userpromptsubmit', proj, { prompt }), { agent: '.agents' }).text;
  assert.deepEqual(seamNames(typed('$implement $verify')), ['tdd', 'fresh-eyes']);
  assert.equal(typed('$garden $triage').match(/<harness-file name="refactor">/g).length, 1);
  assert.deepEqual(seamNames(typed('$implement')), ['tdd']);
  assert.deepEqual(seamNames(typed('$verify')), ['tdd', 'fresh-eyes']);
});

test('session --only: the two halves hold the whole, warnings with the principles', () => {
  const proj = project();
  const hook = payload('claude-session-startup', proj);
  const half = name => session(proj, ['--tested', '--only', name], hook).text;
  assert.equal(`${half('principles')}\n\n${half('seams')}`, session(proj, ['--tested'], hook).text);
  assert.ok(half('principles').includes('<harness-principles') && !half('principles').includes('<seam'));
  assert.ok(half('seams').startsWith('<seam'));
});

test('an output Claude Code would cut off says so first', () => {
  const proj = project({ own: { wiki: { body: fills(SLOTS.Knowledge, 'x'.repeat(10_000)) } } });
  assert.match(session(proj, ['--tested'], payload('claude-session-startup', proj)).text, /^<harness-warnings>\n- \d+ characters, over 10000/);
});
