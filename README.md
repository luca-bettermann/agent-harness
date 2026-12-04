# agent-harness

Give your agents rules, memory, a clear task and eyes. A starting point for teams of people and coding agents: four buckets, six arrows, and three skills that close the loop.

```mermaid
flowchart TB
  subgraph rules[" "]
    I["<b>Instructions</b><br/>how work is done"]
    I -- retro --> I
  end
  subgraph work[" "]
    direction LR
    K["<b>Knowledge</b><br/>what is known"]
    T["<b>Tasks</b><br/>what is planned"]
    C["<b>Code</b><br/>what is built"]
    K -- plan --> T
    T -- promote --> K
    T -- implement --> C
    C -- close --> T
    C -- verify --> C
  end
  rules -. instruct .-> work
  style rules fill:none,stroke-dasharray:4 4
  style work fill:none,stroke-dasharray:4 4
```

Without structure, more people create **context silos**: what the team knows is split across heads. More agents create **context drift**: what an agent works from moves away from what the team intends and what is true, because the intent never reached it, its output went unchecked, it read leftovers as current, or its session ran too long. The harness answers both: one home for what the team knows, and agents that start from a clear task, check their own work, and leave nothing behind. Nothing outlives its task unless you promote it.

## Start

1. Click **Use this template** and create your team's repository.
2. Install [Matt Pocock's skills](https://github.com/mattpocock/skills) and this repository's skills in your agent (below).
3. Write your mission at the top of `AGENTS.md`, set your Linear team in `docs/agents/issue-tracker.md`, and open `knowledge/` in Obsidian.

Every agent reads `AGENTS.md`; `CLAUDE.md` only points Claude Code to it.

### Install the skills

Both plugins update themselves. Install each once per agent.

<details open>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin install mattpocock-skills@claude-plugins-official
claude plugin marketplace add luca-bettermann/agent-harness
claude plugin install agent-harness@agent-harness
```

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock
codex plugin marketplace add luca-bettermann/agent-harness
codex plugin add agent-harness@agent-harness
```

</details>

<details>
<summary><strong>Any other agent</strong> (Cursor, Copilot, Windsurf, OpenCode, …)</summary>

```bash
npx skills@latest add mattpocock/skills -a <agent>
npx skills@latest add luca-bettermann/agent-harness -a <agent>
```

These are copies: update them with `npx skills@latest update`.

</details>

## The arrows

| Arrow | From → to | Skill | Started by |
| --- | --- | --- | --- |
| plan | Knowledge → Tasks | `grilling`, then `to-tickets` (Matt Pocock) | you |
| implement | Tasks → Code | `implement` (Matt Pocock) | you |
| verify | Code ⟲ | [`verify`](skills/verify/SKILL.md) | the agent, in every iteration |
| close | Code → Tasks | [`close`](skills/close/SKILL.md) | you |
| promote | Tasks → Knowledge | [`promote`](skills/promote/SKILL.md) | you |
| retro | Instructions ⟲ | `retro` (Matt Pocock) | you |

You start every arrow; the agent checks its own work. Every skill is a short checklist a person can follow too.

## Layout

```
AGENTS.md        mission, rules, the arrow map
knowledge/       Obsidian vault: index.md, glossary.md, raw/, personal/ (gitignored)
docs/agents/     where the tracker and the domain docs live, for the skills
verify/          gitignored: plots, renders and logs the agent looks at
skills/          verify, close, promote
```

Your code goes wherever your language puts it; tests are the checks `verify` runs.

## Credits

Built on [Matt Pocock's skills](https://github.com/mattpocock/skills), which run plan, implement and retro. If the harness helps your team, a star helps others find it.

## License

MIT, see [LICENSE](LICENSE).
