# AGENTS

<!-- Mission: one short paragraph on what this team builds, for whom, and what "done" means for the whole project. -->

A person starts each arrow by typing its skill; the work can be done by a person or an agent. `implement` and `close` also run `verify` themselves.

## Map

| Bucket | Lives in |
| --- | --- |
| Instructions | this file; the skills in `.agents/skills/` |
| Knowledge | `docs/`, an Obsidian vault: start at `docs/index.md` |
| Tasks | where `tasks/README.md` says; files in `tasks/` by default |
| Code | this repository; what you generate to look at goes to `verify/<issue>/` (gitignored) |

## Arrows

| Arrow | From → to | Skill |
| --- | --- | --- |
| plan | Knowledge → Tasks | [`plan`](.agents/skills/plan/SKILL.md) |
| implement | Tasks → Code | [`implement`](.agents/skills/implement/SKILL.md) |
| verify | Code ⟲ | [`verify`](.agents/skills/verify/SKILL.md), in every iteration and on the pull request |
| close | Code → Tasks | [`close`](.agents/skills/close/SKILL.md) |
| promote | Tasks → Knowledge | [`promote`](.agents/skills/promote/SKILL.md) |
| retro | Instructions ⟲ | [`retro`](.agents/skills/retro/SKILL.md) |

## Principles

- **A single, shared source of truth.** Every fact has one home that everyone can reach. Pull before you start, push when you finish; link to the page that holds a fact, and write to `docs/` only through `promote` (standards also through `retro`).
- **An explicit, verifiable intent.** Work starts from an issue with acceptance criteria: one issue, one branch, one fresh session. Done means every criterion has a check you ran and looked at.
- **Work is transient, knowledge persists.** Everything you create while working (branches, `verify/` output, the issue itself) carries its issue's id and ends with it. What lasts is promoted to `docs/` before its source goes; merged code stays in Git.

Secrets stay in your password manager or environment, never in files, issues or commits.
