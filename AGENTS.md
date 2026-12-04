# AGENTS

<!-- Mission: one short paragraph on what this team builds, for whom, and what "done" means for the whole project. -->

Read this file at the start of every session. A person starts each arrow by typing its skill; run `verify` yourself, inside your work, before you call anything done.

## Map

| Bucket | Lives in |
| --- | --- |
| Instructions | this file; the skills below |
| Knowledge | `knowledge/`, an Obsidian vault: start at `knowledge/index.md` |
| Tasks | the issue tracker in `docs/agents/issue-tracker.md` |
| Code | this repository; anything you generate to look at goes to `verify/` (gitignored) |

## Arrows

| Arrow | From → to | Skill | Started by |
| --- | --- | --- | --- |
| plan | Knowledge → Tasks | `grilling`, then `to-tickets` | person |
| implement | Tasks → Code | `implement` | person |
| verify | Code ⟲ | `verify` | agent, in every iteration |
| close | Code → Tasks | `close` | person |
| promote | Tasks → Knowledge | `promote` | person |
| retro | Instructions ⟲ | `retro` | person |

`grilling`, `to-tickets`, `implement` and `retro` come from [Matt Pocock's skills](https://github.com/mattpocock/skills); `verify`, `close` and `promote` from [agent-harness](https://github.com/luca-bettermann/agent-harness).

## Rules

- **Sync.** Pull before you start; commit and push when you finish.
- **One issue, one branch, one fresh session.** Work outside the issue's scope becomes a new issue.
- **Done means verified.** Every output has a check you ran and looked at; the proof goes on the issue.
- **One home per fact.** Link to the page that holds it; write to `knowledge/` only through `promote`.
- **Mature tools first.** Write your own code for the domain, and use an existing library for the rest.
- **Fix the source.** A mistake that repeats changes this file or a skill (`retro`); keep this file short.
- **Secrets** stay in your password manager or environment, never in files, issues or commits.

## Agent skills

- Issue tracker: `docs/agents/issue-tracker.md`
- Domain docs: `docs/agents/domain.md`
