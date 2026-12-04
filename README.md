# agent-harness

Give your agents rules, memory, a clear task and eyes. A starting point for teams of people and coding agents: four buckets, six arrows, one skill per arrow.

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

Without structure, more people create **context silos**: what one person knows often stays with that person. More agent use widens the **intent gap**: agents guess what you meant, and drift from it over time. The harness answers both with **a single, shared source of truth** and **an explicit, verifiable intent**. Work is transient, knowledge persists: what lasts is promoted to `docs/`, merged code stays in Git, the rest is removed.

## Start

1. Click **Use this template** and create your team's repository. It can be private.
2. Open it in your agent. Every agent reads `AGENTS.md` (Claude Code through `CLAUDE.md`) and the skills in `.agents/skills/` (Claude Code through the link `.claude/skills`). Nothing to install.
3. Write your mission at the top of `AGENTS.md`, choose where tasks live in [`tasks/README.md`](tasks/README.md) (files in `tasks/` by default, or Linear), and open `docs/` in [Obsidian](https://obsidian.md).

<details>
<summary><strong>Windows: Claude Code doesn't list the skills</strong></summary>

Git on Windows checks out the link `.claude/skills` as a plain text file unless symbolic links are enabled. Either turn on Developer Mode and clone with `git clone -c core.symlinks=true …`, or replace the file with a junction from the repository root:

```bat
del .claude\skills
mklink /J .claude\skills .agents\skills
```

</details>

## The arrows

| Arrow | From → to | Skill |
| --- | --- | --- |
| plan | Knowledge → Tasks | [`plan`](.agents/skills/plan/SKILL.md) |
| implement | Tasks → Code | [`implement`](.agents/skills/implement/SKILL.md) |
| verify | Code ⟲ | [`verify`](.agents/skills/verify/SKILL.md) |
| close | Code → Tasks | [`close`](.agents/skills/close/SKILL.md) |
| promote | Tasks → Knowledge | [`promote`](.agents/skills/promote/SKILL.md) |
| retro | Instructions ⟲ | [`retro`](.agents/skills/retro/SKILL.md) |

A person starts each arrow by typing its skill, and the work can be done by a person or an agent: a skill says how, not who. Only `verify` runs on its own, in every iteration. [`.agents/skills/README.md`](.agents/skills/README.md) shows what each skill is built from.

## Layout

```
AGENTS.md        mission, principles, the arrow map
CLAUDE.md        one line: @AGENTS.md
.agents/skills/  one skill per arrow; .claude/skills links here
docs/            Obsidian vault: index.md, raw/, personal/ (gitignored)
tasks/           README.md says where tasks live; one file per issue when local
verify/          gitignored: verify/<issue>/, removed by close
```

Your code goes wherever your language puts it; tests are the checks `verify` runs.

## Credits

`plan`, `implement` and `retro` are built from [Matt Pocock's skills](https://github.com/mattpocock/skills) (MIT), and so is the tracker design in `tasks/README.md`. If the harness helps your team, a star helps others find it.

## License

MIT, see [LICENSE](LICENSE).
