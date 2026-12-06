# agent-harness

Give your agents rules, memory, a clear task and eyes. A starting point for teams of people and coding agents: four buckets, six arrows, one skill per arrow.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/environment-dark.svg">
  <img alt="Instructions sit above Knowledge, Tasks and Code and instruct each of them; retro loops on Instructions. Knowledge and Tasks connect by plan and promote, Tasks and Code by implement and close; verify loops on Code." src=".github/environment-light.svg">
</picture>

Without structure, more people create **context silos**: what one person knows often stays with that person. More agent use widens the **intent gap**: agents guess what you meant, and drift from it over time. The harness answers both with **a single, shared source of truth** and **an explicit, verifiable intent**. Work is transient, knowledge persists: what lasts is promoted to `docs/`, merged code stays in Git, the rest is removed.

## Start

1. Click **Use this template** and create your team's repository. It can be private.
2. Open it in your agent. Every agent reads `AGENTS.md` (Claude Code through `CLAUDE.md`) and the skills in `.agents/skills/` (Claude Code through the link `.claude/skills`). Nothing to install.
3. Write your mission at the top of `AGENTS.md` and open `docs/` in [Obsidian](https://obsidian.md). Tasks live as files in `tasks/`; for another tracker, tell `retro`.

<details>
<summary><strong>Windows: Claude Code doesn't list the skills</strong></summary>

Git on Windows checks out the link `.claude/skills` as a plain text file unless symbolic links are enabled. Either turn on Developer Mode and clone with `git clone -c core.symlinks=true …`, or replace the file with a junction from the repository root:

```bat
del .claude\skills
mklink /J .claude\skills .agents\skills
```

</details>

## How it works

[`AGENTS.md`](AGENTS.md) maps the buckets, the arrows and the principles. A person starts each arrow by typing its skill, and the work can be done by a person or an agent: a skill says how, not who. [`.agents/skills/README.md`](.agents/skills/README.md) shows what each skill is built from.

## Credits

`plan`, `implement` and `retro` are built from [Matt Pocock's skills](https://github.com/mattpocock/skills) (MIT), and so is the tracker design in `tasks/README.md`. If the harness helps your team, a star helps others find it.

## License

MIT, see [LICENSE](LICENSE).
