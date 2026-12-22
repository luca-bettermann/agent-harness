# agent-harness

A minimal, agent-agnostic structure for work done by people and coding agents together: three buckets, one page of principles, eight workflows, and seams for everything that is taste. Plain Markdown skills in the [Agent Skills](https://agentskills.io) format, plus one small script that loads them. Tested with Claude Code and Codex only.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/environment-dark.svg">
  <img alt="Knowledge, Tasks and Source around the agentic session. distill writes Knowledge, scope writes Tasks, implement writes Source in a change request that is accepted, verify loops on implement. Loops: retro on the session, garden on Knowledge, triage on Tasks, audit on Source." src=".github/environment-light.svg">
</picture>

**Owns** the principles, the eight workflows and how they load. **Links to** nothing it needs: tools and taste come from your seams.

## The buckets

| Bucket | Holds | More |
| --- | --- | --- |
| Knowledge | what is known: references and pages | [docs/knowledge.md](docs/knowledge.md) |
| Tasks | what is planned: tickets, transient | [docs/tasks.md](docs/tasks.md) |
| Source | what is built and versioned, changed through change requests that are accepted, by a person or by a rule they set | [docs/source.md](docs/source.md) |

The rules for all three are in [`skills/harness/principles.md`](skills/harness/principles.md).

## The skills

| Skill | Does |
| --- | --- |
| `scope` | Plan as deep as asked: settle the decisions, map the work into outcomes, or cut tickets with criteria and checks. |
| `implement` | Build one ready ticket in its own change request, checks first, and hand it over with a verdict. |
| `verify` | Check a change request against its ticket, the principles and the standards: one verdict per version. |
| `distill` | Move what lasts from tickets, the conversation or a source into Knowledge; retire the tickets. |
| `triage` | Tidy the tickets and decide what comes next. |
| `garden` | Evolve Knowledge with the work: consolidate concepts, find gaps, repair unreachable pages, broken links and outdated claims. |
| `audit` | Review part of Source: requirements first, then what is unmet, unrequested or too complex, then standards. |
| `retro` | Look back at a session and send each lesson to its home. |

The eight are the workflows you call. Beside them, the installer also places a `harness` folder. It is packaged as a skill only so that installers copy it; you never call it. It holds the principles, the loop `triage`, `garden` and `audit` share, the `load` script and `setup.md`.

## Seams

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/layers-dark.svg">
  <img alt="agent-harness defines the bottom layer; the layer above it, your seams and instructions, is yours and not defined here." src=".github/layers-light.svg">
</picture>

Seams tailor the harness. The core skills decide *what* happens and are the same for everyone; a seam says *how* a step is done in the tools and with the work preferences of a person or a team. For example, a seam could:

- have `implement` work test-first;
- say how Linear maps the ticket states;
- say how Git carries a change request.

A seam is an ordinary skill. It never adds or skips a step. Seams come from any package you install, or from the folder itself.

- A **workflow seam** names the skills (or the shared `refactor` loop) it extends, separated by spaces, in its frontmatter:

  ```yaml
  metadata:
    extends: implement
  ```
- A **bucket seam** is picked by the folder's Buckets block: `- Tasks: team ENG (seams: linear)`. It fills the slots the principles list for its bucket, such as `## Operation: close`.
- No skill takes a core skill's name.

## How it loads

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/load-dark.svg">
  <img alt="Hooks call load at two moments. At every fresh context it prints the principles and the bucket seams the Buckets block picks. When a skill is called, typed or read, it prints that skill's seams, plus the refactor loop for triage, garden and audit and implement's seams for verify." src=".github/load-light.svg">
</picture>

`skills/harness/load.mjs` (Node 20 or later, no dependencies, no state) runs from the agent's hooks.

Output comes in tagged blocks, warnings first. Until setup is confirmed, each output ends with a code word, which is how the self-test proves every path.

Another agent needs hooks at those moments whose input carries the same fields and whose `hookSpecificOutput.additionalContext` reaches the model.

## Set up

Pick one folder for the harness: your home folder, so every session gets it wherever it starts; or a workspace folder above your repositories, if your sessions always start there. Everything below stays in that folder; your repositories stay self-contained, each with only its own `AGENTS.md` about itself.

1. In that folder, install the skills with the [skills CLI](https://github.com/vercel-labs/skills):

   ```sh
   npx skills@1.11.0 add luca-bettermann/agent-harness -p -s '*'
   ```

   Install any package of seams the same way.
2. Once, for each agent you use: start a session in that folder and ask it to read `.agents/skills/harness/setup.md`. With you, it:
   - registers `load` in that folder's hook settings;
   - writes the folder's `AGENTS.md`, with the Buckets block: where Knowledge, Tasks and Source live, and which seams each uses;
   - fills the bucket seams for your tools;
   - runs the self-test, then confirms it.

[docs/example.md](docs/example.md) shows a minimal result: Obsidian, Linear and Git as the three buckets, and one workflow seam.

After that, nothing is asked for: every session started in that folder loads the principles and your seams by itself, and each skill brings its seams when it is used.

To upgrade, run `npx skills@1.11.0 update -p --source luca-bettermann/agent-harness --discover` in the same folder; the folder's own seams stay. Coming from the earlier `agent-harness-v0`, which installed globally, remove its old skills first.

## Develop

```sh
npm test
```

runs the `load` tests in `test/` against recorded Claude Code and Codex hook payloads.

Why it is built this way, and what was dropped: [docs/decisions.md](docs/decisions.md).

## Concepts and sources

The harness builds on:

- the [Agent Skills specification](https://agentskills.io);
- Andrej Karpathy's LLM wiki and his notes on LLM coding pitfalls;
- Fred Brooks, *No Silver Bullet*;
- digital gardens;
- Matt Pocock's [skills](https://github.com/mattpocock/skills), from which `scope`, `implement`, `triage`, `audit` and `retro` are built (his licence travels with them);
- Architecture Decision Records;
- the [skills CLI](https://github.com/vercel-labs/skills).

## Licence

MIT. See [LICENSE](LICENSE) and, for the skills built from Matt Pocock's, `LICENSE-mattpocock-skills`.
