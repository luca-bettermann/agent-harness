# AGENTS

<!-- Mission: one short paragraph on what this team builds, for whom, and what "done" means for the whole project. -->

Read this file at the start of every session. A person starts each arrow by typing its skill; the work can be done by a person or an agent. Run `verify` yourself, in every iteration, before you call anything done.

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

- **Sync.** Pull before you start; commit and push when you finish.
- **One issue, one branch, one fresh session.** Work outside the issue's scope becomes a new issue.
- **Done means verified.** Every acceptance criterion has a check you ran and looked at; the proof goes on the issue.
- **Nothing outlives its task.** Everything you create belongs to an issue and carries its id; `close` removes it, `promote` keeps what lasts.
- **One home per fact.** Link to the page that holds it; write to `docs/` only through `promote`.
- **Mature tools first.** Write your own code for the domain, and use an existing library for the rest.
- **Fix the source.** A mistake that repeats changes this file or a skill (`retro`); keep this file short.
- **Secrets** stay in your password manager or environment, never in files, issues or commits.
