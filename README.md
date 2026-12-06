# agent-harness

Give your agents rules, memory, a clear task and eyes. An agent-agnostic starting point for teams of people and coding agents: four buckets, six arrows, one skill per arrow, all in plain Markdown.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/environment-dark.svg">
  <img alt="Instructions sit above Knowledge, Tasks and Code and instruct each of them; retro loops on Instructions. Knowledge and Tasks connect by plan and promote, Tasks and Code by implement and close; verify loops on Code." src=".github/environment-light.svg">
</picture>

Without structure, more people create **context silos**: what one person knows often stays with that person. More agent use widens the **intent gap**: agents guess what you meant, and drift from it over time. The harness answers both with **a single, shared source of truth** and **an explicit, verifiable intent**. Work is transient, knowledge persists: what lasts is promoted to `docs/`, merged code stays in Git, the rest is removed.

## Any agent

Everything is plain Markdown in open conventions: instructions in [`AGENTS.md`](https://agents.md), skills as `SKILL.md` folders in `.agents/skills/`. No plugin, no vendor config, no lock-in. Team members can use different agents on the same repo, and switching agents changes nothing. The only agent-specific pieces are two pointers for Claude Code, which reads neither convention by itself: the one-line `CLAUDE.md` and the link `.claude/skills`. Gemini CLI reads `AGENTS.md` once its `context.fileName` setting names it.

## Start

1. Click **Use this template** and create your team's repository. It can be private.
2. Open it in any coding agent. Nothing to install.
3. Write your mission at the top of `AGENTS.md` and open `docs/` in [Obsidian](https://obsidian.md). Then make it yours, below.

<details>
<summary><strong>Windows: Claude Code doesn't list the skills</strong></summary>

Git on Windows checks out the link `.claude/skills` as a plain text file unless symbolic links are enabled. Either turn on Developer Mode and clone with `git clone -c core.symlinks=true …`, or replace the file with a junction from the repository root:

```bat
del .claude\skills
mklink /J .claude\skills .agents\skills
```

</details>

## Make it yours

The template is a starting point, and `retro` is how you change it. Tell it what you need in plain words; it edits `AGENTS.md`, the skills or `tasks/README.md`, shows you each change, and commits only what you accept.

```text
/retro We use Linear, team ABC.
/retro Every plot uses SI units and our lab's colours.
/retro Add a skill that writes our weekly status update.
/retro
```

The first switches your tracker, the second adds a standard that `verify` checks from then on, the third adds a new flow as its own skill, and a bare `/retro` after a session looks at what went wrong and proposes fixes. Your copy grows with the team; this template stays the general core.

### Where tasks live

Every skill reads [`tasks/README.md`](tasks/README.md) to find the tasks, so switching trackers changes that one file.

| Situation | Tracker | Why |
| --- | --- | --- |
| One person | local files in `tasks/` (the default) | Nothing to set up; tasks travel with the code. With several people, status changes stay on branches until they merge. |
| A team writing code | GitHub Issues with a GitHub Projects board | Lives next to the code, no extra account; a pull request that says `Closes #12` closes the issue. Every issue belongs to a repository. |
| A team project beyond code (papers, slides, experiments) | [Linear](https://linear.app) | Tasks need no repository; one board for the whole team; agents reach it through Linear's MCP server. |

## How it works

[`AGENTS.md`](AGENTS.md) maps the buckets, the arrows and the principles. A person starts each arrow by typing its skill, and the work can be done by a person or an agent: a skill says how, not who. `implement` and `close` also run `verify` themselves. [`.agents/skills/README.md`](.agents/skills/README.md) shows what each skill is built from.

## Credits

`plan`, `implement` and `retro` are built from [Matt Pocock's skills](https://github.com/mattpocock/skills) (MIT), and so is the tracker design in `tasks/README.md`. If the harness helps your team, a star helps others find it.

## License

MIT, see [LICENSE](LICENSE).
