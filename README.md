# agent-harness

Give your agents rules, memory, a clear task and eyes. A starting point for teams of people and coding agents: four buckets, six arrows, and three skills that close the loop.

```mermaid
flowchart LR
  I["Instructions<br/>how work is done"]
  K["Knowledge<br/>what is known"]
  T["Tasks<br/>what is planned"]
  C["Code<br/>what is built"]
  I -. instruct .-> K & T & C
  I -- learn --> I
  K -- plan --> T
  T -- implement --> C
  C -- verify --> C
  C -- close --> T
  T -- promote --> K
```

Without structure, more people create **silos** (knowledge split across heads) and more agents create **graveyards** (output piling up faster than anyone can check it). The harness answers both: share what the team needs in one home, and harness what agents produce with clear rules, small issues and checks.

## Start

1. Click **Use this template** and create your team's repository.
2. Install [Matt Pocock's skills](https://github.com/mattpocock/skills) and this repository's skills in your agent (see below).
3. Write your mission at the top of `AGENTS.md`, set your Linear team in `docs/agents/issue-tracker.md`, and open `knowledge/` in Obsidian.

## The arrows

| Arrow | From → to | Skill |
| --- | --- | --- |
| plan | Knowledge → Tasks | `grilling`, then `to-tickets` (Matt Pocock) |
| implement | Tasks → Code | `implement` (Matt Pocock) |
| verify | Code ⟲ | [`verify`](skills/verify/SKILL.md) |
| close | Code → Tasks | [`close`](skills/close/SKILL.md) |
| promote | Tasks → Knowledge | [`promote`](skills/promote/SKILL.md) |
| learn | Instructions ⟲ | `retro` (Matt Pocock) |

Every skill is a short checklist a person can follow too; an agent only makes the loop faster.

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

Built on [Matt Pocock's skills](https://github.com/mattpocock/skills), which run plan, implement and learn. If the harness helps your team, a star helps others find it.

## License

MIT, see [LICENSE](LICENSE).
