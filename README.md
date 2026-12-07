# agent-harness

Give your agents rules, memory, a clear task and eyes. A personal, project-agnostic set of agent skills for work done by people and coding agents together: four buckets, six arrows, one skill per arrow, all in plain Markdown.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/environment-dark.svg">
  <img alt="Instructions sit above Knowledge, Tasks and Code and instruct each of them; retro loops on Instructions. Knowledge and Tasks connect by plan and promote, Tasks and Code by implement and close; verify loops on Code." src=".github/environment-light.svg">
</picture>

Without structure, more people create **context silos**: what one person knows often stays with that person. More agent use widens the **intent gap**: agents guess what you meant, and drift from it over time. The harness answers both with three principles.

## The concept

Work lives in four **buckets**:

| Bucket | What it holds | Where |
| --- | --- | --- |
| Instructions | how work is done | the skills, and your project's `AGENTS.md` or `CLAUDE.md` |
| Knowledge | what is known | the project's knowledge base, `docs/` by default |
| Tasks | what is planned | the project's issue tracker |
| Code | what is built | the project's repository |

Six **arrows** move work between them, one skill each. A person starts each arrow by typing its skill; the work can be done by a person or an agent.

| Arrow | From → to | Skill |
| --- | --- | --- |
| plan | Knowledge → Tasks | `/plan`: grill the intent, then cut it into tickets with acceptance criteria |
| implement | Tasks → Code | `/implement`: one ticket on its own branch, checks first |
| verify | Code ⟲ | `/verify`: check the work against every criterion; `implement` and `close` run it too |
| close | Code → Tasks | `/close`: tick the criteria, write the outcome, merge, close the ticket |
| promote | Tasks → Knowledge | `/promote`: move what lasts into the knowledge base, retire the tickets |
| retro | Instructions ⟲ | `/retro`: look back at a session and propose changes to the skills and instructions |

Three **principles** decide every case the steps leave open (full text: [`skills/principles`](skills/principles/SKILL.md)):

- **A single, shared source of truth.** Every fact has one home that everyone can reach.
- **An explicit, verifiable intent.** Work starts from a ticket whose criteria a check can confirm.
- **Work is transient, knowledge persists.** What lasts is promoted to the knowledge base; the rest is removed with its ticket.

## Install

Once per machine, for every agent you use (Claude Code, Codex, Cursor, Gemini CLI and [many more](https://github.com/vercel-labs/skills)):

```sh
npx skills add luca-bettermann/agent-harness -g
```

Then once per project, in your agent: `/setup-agent-harness`. It asks where the project's tickets and knowledge live and writes the answers into the project.

## What is shared and what is yours

The skills are yours: installed on your machine, the same for every project. Everything about a project lives in the project, where the whole team reaches it:

| Piece | Lives in | Shared with the team |
| --- | --- | --- |
| The skills | your machine (`-g`) | no; each person installs them |
| `docs/agents/issue-tracker.md`: where tickets live and how the skills use the tracker | the project repo | yes, committed |
| `docs/agents/domain.md`: where the knowledge base lives, its index, the personal-notes folder | the project repo | yes, committed |
| The knowledge base | where `domain.md` says, `docs/` by default | yes |
| Tickets and their log entries (**Checks**, **Verify**, **Outcome**), the label `promoted` | the tracker | yes |
| `verify/<ticket>/` (outputs to look at) and the personal-notes folder | your clone | no, gitignored |

The skills find a project's setup by these two fixed paths, so the same skills work in every project.

## Make it yours

Change the skills as your work needs, as Matt Pocock recommends for his. `/retro` after a session proposes changes to the skills and your instructions, in order of severity; tell your agent to apply the ones you want.

`npx skills update` replaces a skill you changed with the new version, without asking. Run `npx skills check` first: it lists the skills with local changes. `npx skills add luca-bettermann/agent-harness@<version> -g` installs a fixed release.

## The skills

| Skill | Built from | Why it differs |
| --- | --- | --- |
| [`plan`](skills/plan/SKILL.md) | Matt Pocock's `grilling`, then `to-tickets` | One command per arrow; every ticket gets acceptance criteria that `verify` can check. |
| [`implement`](skills/implement/SKILL.md) | Matt Pocock's `implement`, with `tdd` | One ticket per branch; a check agreed per criterion, a test or an outcome check, because domain results are often plots and values; `verify` in every iteration. |
| [`verify`](skills/verify/SKILL.md) | ours, in place of `code-review` | Reviews the diff like `code-review`, and adds outcome checks. |
| [`close`](skills/close/SKILL.md) | ours | Writes the outcome on the ticket and removes what the work created. |
| [`promote`](skills/promote/SKILL.md) | ours | Moves results and decisions from finished tickets into the knowledge base. |
| [`retro`](skills/retro/SKILL.md) | Matt Pocock's `retro` | Unchanged. |
| [`setup-agent-harness`](skills/setup-agent-harness/SKILL.md) | Matt Pocock's `setup-matt-pocock-skills` | Also records the knowledge base and the gitignored folders, and the tracker operations `close` and `promote` need. |
| [`writing-for-agents`](skills/writing-for-agents/SKILL.md) | Matt Pocock's `writing-for-agents` | Unchanged; `retro` uses it. |
| [`principles`](skills/principles/SKILL.md) | ours | The three principles, loaded by the other skills. |

Each file names its source and every change in a comment at the top.

## Credits

Built from [Matt Pocock's skills](https://github.com/mattpocock/skills), version 1.3.2, under the MIT license in [LICENSE-mattpocock-skills](LICENSE-mattpocock-skills); each skill built from them carries a copy. If the harness helps you, a star helps others find it.

## License

MIT, see [LICENSE](LICENSE).
