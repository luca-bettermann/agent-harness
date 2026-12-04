# AGENTS

<!-- Mission: one short paragraph on what this team builds, for whom, and what "done" means for the whole project. -->

Read this file at the start of every session. A person starts each arrow by typing its skill; the work can be done by a person or an agent.

## Map

| Bucket | Lives in |
| --- | --- |
| Instructions | this file; the skills in `.agents/skills/` |
| Knowledge | `docs/`, an Obsidian vault: start at `docs/index.md` |
| Tasks | where `tasks/README.md` says: files in `tasks/`, or Linear |
| Code | this repository; what you generate to look at goes to `verify/<issue>/` (gitignored) |

## Arrows

| Arrow | From → to | Skill |
| --- | --- | --- |
| plan | Knowledge → Tasks | [`plan`](.agents/skills/plan/SKILL.md) |
| implement | Tasks → Code | [`implement`](.agents/skills/implement/SKILL.md) |
| verify | Code ⟲ | [`verify`](.agents/skills/verify/SKILL.md), run by whoever does the work |
| close | Code → Tasks | [`close`](.agents/skills/close/SKILL.md) |
| promote | Tasks → Knowledge | [`promote`](.agents/skills/promote/SKILL.md) |
| retro | Instructions ⟲ | [`retro`](.agents/skills/retro/SKILL.md) |

## Principles

- **A single, shared source of truth.** Every fact has one home that everyone can reach. Pull before you start, push when you finish; link to the page that holds a fact, and write to `docs/` only through `promote`.
- **An explicit, verifiable intent.** Work starts from an issue with acceptance criteria: one issue, one branch, one fresh session. Done means every criterion has a check you ran and looked at.
- **Tasks are transient.** Everything you create carries its issue's id. When the issue closes, `promote` moves what lasts to its one home, and `close` removes the rest.

Secrets stay in your password manager or environment, never in files, issues or commits.
