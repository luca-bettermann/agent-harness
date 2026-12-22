#!/usr/bin/env node
// load: prints the harness principles and the seams of skills into an agent's context.
// Usage: load session [--instructions <file>] [--only principles|seams] [--tested] | load skill [--tested]
// `--only` prints one half: Claude Code shows the model only the start of a hook output above LIMIT characters.
// Hook JSON on stdin; prints one hookSpecificOutput JSON object, or nothing.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// The folder holding the folder `load` was called through; not resolved through
// symlinks, so an install of linked skill folders sees the root it was called in.
const ROOT = path.dirname(path.dirname(process.argv[1]));
const HARNESS = path.join(ROOT, 'harness');
const SETUP = path.join(HARNESS, 'setup.md');
const NOT_HARNESS_FILES = ['SKILL.md', 'setup.md', 'principles.md'];
const BUCKETS = ['Knowledge', 'Tasks', 'Source'];
const SLOT_KINDS = { Names: 'Name', States: 'State', Operations: 'Operation' };
const LIMIT = 10_000;
const USAGE = 'usage: load session [--instructions <file>] [--only principles|seams] [--tested] | load skill [--tested]';

// Frontmatter: top-level `key: value`, block scalars (`>-`), and a `metadata:` map of
// indented `key: string` lines. Anything else under metadata is reported, not skipped.
function parse(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/);
  if (!m) return { meta: {}, metadata: {}, body: text.trim(), unreadable: false };
  const meta = {}, metadata = {};
  let inMetadata = false, metaIndent = null, block = null, unreadable = false;
  for (const line of m[1].split('\n')) {
    const indent = line.match(/^ */)[0].length;
    if (block && (!line.trim() || indent > block.indent)) {
      block.obj[block.key] = `${block.obj[block.key]} ${line.trim()}`.trim();
      continue;
    }
    block = null;
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const kv = line.trim().match(/^([\w.-]+):(?:\s+(.*))?$/);
    if (indent === 0) {
      inMetadata = false;
      if (!kv) continue;
      const [, key, value = ''] = kv;
      if (key === 'metadata') {
        if (value) unreadable = true; // inline map
        else inMetadata = true;
      } else if (!/^[>|]/.test(value)) meta[key] = unquote(value);
      continue;
    }
    if (!inMetadata) continue;
    metaIndent ??= indent;
    const value = kv?.[2] ?? '';
    if (!kv || indent !== metaIndent || !value || /^[[{&*!-]/.test(value)) { unreadable = true; continue; }
    if (/^[>|]/.test(value)) { metadata[kv[1]] = ''; block = { obj: metadata, key: kv[1], indent }; }
    else metadata[kv[1]] = unquote(value);
  }
  return { meta, metadata, body: m[2].trim(), unreadable };
}
const unquote = v => v.replace(/^(["'])(.*)\1$/, '$2');
const words = v => (v ?? '').split(/\s+/).filter(Boolean);

const isDir = p => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const isFile = p => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const real = p => { try { return fs.realpathSync(p); } catch { return null; } };

function installed() {
  const skills = [];
  for (const dir of fs.readdirSync(ROOT).sort()) {
    const file = path.join(ROOT, dir, 'SKILL.md');
    if (!isDir(path.join(ROOT, dir)) || !isFile(file)) continue;
    const { meta, metadata, body, unreadable } = parse(file);
    skills.push({ name: meta.name || dir, file, body, unreadable,
      extends: words(metadata.extends), uses: words(metadata.uses) });
  }
  const harnessFiles = fs.readdirSync(HARNESS)
    .filter(f => f.endsWith('.md') && !NOT_HARNESS_FILES.includes(f) && isFile(path.join(HARNESS, f)))
    .map(f => ({ name: f.slice(0, -3), file: path.join(HARNESS, f) }));
  return { skills, harnessFiles };
}

const tag = (name, attrs, body) =>
  `<${name}${Object.entries(attrs).map(([k, v]) => ` ${k}="${v}"`).join('')}>\n${body}\n</${name}>`;
const seamsOf = (skills, target) => skills.filter(s => s.extends.includes(target));
const codeWord = (event, what) => `code word: ${event}:${what}:${crypto.randomBytes(3).toString('hex')}`;

// Lines with every fenced block, fences included, replaced by a placeholder: an example is content, never a heading.
function linesWithoutFences(text) {
  let fence = null;
  return text.replace(/\r\n/g, '\n').split('\n').map(line => {
    const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (!fence && !mark) return line;
    if (!fence) fence = mark;
    else if (mark?.startsWith(fence) && line.trim() === mark) fence = null;
    return '(fenced)';
  });
}

function headingsOf(body) {
  const lines = linesWithoutFences(body);
  return lines.flatMap((line, i) => {
    const h = line.match(/^(#{1,6})\s+(.*?)\s*$/);
    if (!h) return [];
    let hasContent = false;
    for (const next of lines.slice(i + 1)) {
      const n = next.match(/^(#{1,6})\s/);
      if (n && n[1].length <= h[1].length) break;
      if (!n && next.trim()) hasContent = true;
    }
    return [{ text: h[2].trim().toLowerCase(), hasContent }];
  });
}

// Slot lines in principles.md: `Names: a, b.` etc. under a bucket's `## <Bucket>` section,
// wrapping onto following lines until the period.
function slots(principles) {
  const result = {};
  let bucket = null, pending = null;
  for (const line of linesWithoutFences(principles)) {
    const h = line.match(/^##\s+(.*?)\s*$/);
    if (h) { bucket = BUCKETS.includes(h[1]) ? h[1] : null; pending = null; continue; }
    if (!bucket) continue;
    const start = line.match(/^(Names|States|Operations):\s*(.*)$/);
    if (start) pending = { kind: SLOT_KINDS[start[1]], text: '' };
    if (!pending) continue;
    pending.text += ` ${start ? start[2] : line.trim()}`;
    const end = pending.text.indexOf('.');
    if (end < 0) continue;
    for (const item of pending.text.slice(0, end).split(',').map(s => s.trim()).filter(Boolean))
      (result[bucket] ??= []).push(`${pending.kind}: ${item}`);
    pending = null;
  }
  return result;
}

function bucketsBlock(text) {
  const lines = linesWithoutFences(text);
  const start = lines.findIndex(l => /^##\s+Buckets\s*$/.test(l));
  if (start < 0) return null;
  const entries = {};
  for (const line of lines.slice(start + 1)) {
    if (/^#{1,6}\s/.test(line)) break;
    const m = line.match(/^\s*-\s*(Knowledge|Tasks|Source):.*?(?:\(seams:\s*([^)]*)\))?\s*$/);
    if (m) entries[m[1]] = { seams: (m[2] ?? '').split(',').map(s => s.trim()).filter(Boolean) };
  }
  return entries;
}

function session(hook, opts) {
  const { skills, harnessFiles } = installed();
  const byName = new Map(skills.map(s => [s.name, s]));
  const principlesFile = path.join(HARNESS, 'principles.md');
  const principles = parse(principlesFile).body;
  const warnings = [];

  let buckets = null;
  if (!opts.instructions) warnings.push('no --instructions given');
  else {
    const file = path.resolve(hook.cwd ?? process.cwd(), opts.instructions);
    if (!isFile(file)) warnings.push(`instructions file ${file} not found`);
    else if (!(buckets = bucketsBlock(fs.readFileSync(file, 'utf8')))) warnings.push(`no Buckets block in ${file}`);
  }
  const missing = new Set();
  for (const [bucket, entry] of Object.entries(buckets ?? {}))
    for (const seam of entry.seams.filter(n => !byName.has(n))) {
      missing.add(bucket);
      warnings.push(`seam ${seam} named for ${bucket} in the Buckets block is not installed`);
    }
  const targets = new Set([...byName.keys(), ...harnessFiles.map(h => h.name)]);
  for (const s of skills)
    for (const [key, list] of [['extends', s.extends], ['uses', s.uses]])
      for (const t of list.filter(t => !targets.has(t)))
        warnings.push(`${s.file}: ${key} "${t}" names no skill or harness file`);
  for (const s of skills.filter(s => s.unreadable)) warnings.push(`unreadable metadata in ${s.file}`);
  const bucketSlots = slots(principles);
  for (const bucket of BUCKETS) {
    const entry = buckets?.[bucket];
    if (buckets && !entry) warnings.push(`no line for ${bucket} in the Buckets block`);
    if (!entry || missing.has(bucket)) continue; // no cascade
    const filled = new Set(entry.seams.flatMap(n => headingsOf(byName.get(n).body))
      .filter(h => h.hasContent).map(h => h.text));
    const open = (bucketSlots[bucket] ?? []).filter(slot => !filled.has(slot.toLowerCase()));
    if (open.length) warnings.push(`${bucket}: no selected seam fills ${open.map(s => `"${s}"`).join(', ')}`);
  }
  if (!opts.tested) warnings.push('setup unconfirmed');

  const event = EVENT;
  const out = [];
  const wants = half => !opts.only || opts.only === half;
  if (warnings.length && event !== 'SubagentStart' && wants('principles'))
    out.push(tag('harness-warnings', {}, [...warnings.map(w => `- ${w}`), `See ${SETUP}.`].join('\n')));
  if (wants('principles')) out.push(tag('harness-principles', { path: principlesFile }, principles));
  const printed = new Set();
  for (const bucket of wants('seams') ? BUCKETS : [])
    for (const s of (buckets?.[bucket]?.seams ?? []).map(n => byName.get(n)).filter(s => s && !printed.has(s) && printed.add(s)))
      out.push(tag('seam', { name: s.name, bucket, path: s.file }, s.body));
  if (hook.source === 'compact' && wants('principles'))
    out.push('If you were running a skill and its steps are no longer in your context, read its SKILL.md again.');
  if (!opts.tested) out.push(codeWord(event, hook.source ?? hook.agent_type ?? ''));
  return out.join('\n\n');
}

// Names of installed skills the hook payload calls, reads or types. Only tool_input and
// the typed prompt are read, never tool output.
function calledSkills(hook, skills) {
  const byName = new Map(skills.map(s => [s.name, s]));
  const found = [];
  const add = name => { const s = byName.get(name); if (s && !found.includes(s)) found.push(s); };
  const input = hook.tool_input ?? {};
  if (hook.tool_name === 'Skill' && typeof input.skill === 'string') add(input.skill);
  if (hook.hook_event_name === 'UserPromptExpansion' && typeof hook.command_name === 'string')
    add(hook.command_name.replace(/^\//, ''));
  if (hook.hook_event_name === 'UserPromptSubmit' && typeof hook.prompt === 'string')
    for (const m of hook.prompt.matchAll(/(?<![\w$-])\$([\w-]+)(?![\w-])/g)) add(m[1]);
  // A SKILL.md path in any string of the tool input, absolute or relative to the hook's cwd,
  // that is an installed skill's file, also through another agent's linked skills folder. A shell command
  // counts by the literal paths in it: an echoed path counts, one the shell expands (braces, globs, variables) doesn't.
  const cwd = hook.cwd ?? process.cwd();
  const strings = v => typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];
  for (const str of strings(input).filter(s => s.includes('SKILL.md')))
    for (const token of new Set([str, ...str.split(/['"`]/), ...str.split(/[\s'"`=<>|;&()]+/)])) {
      if (!token.endsWith('SKILL.md')) continue;
      const file = path.resolve(cwd, token), r = real(file);
      const s = skills.find(s => file === s.file || (r !== null && r === real(s.file)));
      if (s) add(s.name);
    }
  return found;
}

function skill(hook, opts) {
  const { skills, harnessFiles } = installed();
  const event = EVENT;
  const printed = new Set(); // one call can reach a seam or harness file through several targets and skills
  const first = x => !printed.has(x) && printed.add(x);
  const seams = target => seamsOf(skills, target).filter(first)
    .map(s => tag('seam', { name: s.name, extends: target, path: s.file }, s.body));
  const out = [];
  for (const s of calledSkills(hook, skills)) {
    const parts = [];
    for (const target of s.uses) {
      const file = harnessFiles.find(h => h.name === target && first(h));
      if (file) parts.push(tag('harness-file', { name: target }, parse(file.file).body));
      parts.push(...seams(target));
    }
    parts.push(...seams(s.name));
    if (parts.length) out.push(tag('skill', { name: s.name }, parts.join('\n\n')));
    if (!opts.tested) out.push(codeWord(event, s.name));
  }
  return out.join('\n\n');
}

function readHook() {
  if (process.stdin.isTTY) return {};
  try {
    const text = fs.readFileSync(0, 'utf8');
    return text.trim() ? JSON.parse(text) : {};
  } catch {
    return {}; // no or malformed stdin: a manual run
  }
}

function options(cmd, args) {
  const opts = { tested: false, instructions: null, only: null };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--tested') opts.tested = true;
    else if (args[i] === '--instructions' && cmd === 'session' && args[i + 1]) opts.instructions = args[++i];
    else if (args[i] === '--only' && cmd === 'session' && ['principles', 'seams'].includes(args[i + 1])) opts.only = args[++i];
    else return null;
  }
  return opts;
}

const [cmd, ...args] = process.argv.slice(2);
const opts = ['session', 'skill'].includes(cmd) ? options(cmd, args) : null;
if (!opts) {
  process.stderr.write(`${USAGE}\n`);
  process.exit(2);
}
const HOOK = readHook();
const EVENT = HOOK.hook_event_name ?? 'SessionStart';
try {
  let text = cmd === 'session' ? session(HOOK, opts) : skill(HOOK, opts);
  if (text.length > LIMIT)
    text = `${tag('harness-warnings', {}, `- ${text.length} characters, over ${LIMIT}: Claude Code cuts off the rest. Shorten the seams, or split session with --only.`)}\n\n${text}`;
  if (text)
    process.stdout.write(`${JSON.stringify({ hookSpecificOutput: { hookEventName: EVENT, additionalContext: text } })}\n`);
} catch (e) {
  // A hook must not fail the agent (exit 0), but the failure must reach the model.
  process.stderr.write(`load: ${e.message}\n`);
  const additionalContext = tag('harness-warnings', {}, `- load failed: ${e.message}\nSee ${SETUP}.`);
  process.stdout.write(`${JSON.stringify({ hookSpecificOutput: { hookEventName: EVENT, additionalContext } })}\n`);
}
