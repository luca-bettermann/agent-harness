# Install details

Everything is written under the workspace root; a root that contains `$HOME` is refused. The one exception: Codex accepts project trust only from the account's own config, so the installer adds `[projects."<root>"] trust_level = "trusted"` to `${CODEX_HOME:-~/.codex}/config.toml` when Codex is installed and the root has no entry yet. Accounts may be shared: a session outside the root gets nothing from the harness.

| Written under the root | For |
| --- | --- |
| `.agent-harness/` | AGENTS, the skills with addenda appended, the knowledge schema, hooks, launcher and a link to INSTANCE; each `docs/agents/*.md` next to INSTANCE that has skill frontmatter is linked in as a skill |
| `CLAUDE.md` | AGENTS in full, read by Claude Code from the root and every directory below it, nested repositories and worktrees included |
| `CLAUDE.local.md` | link to INSTANCE, read the same way |
| `AGENTS.md` | AGENTS plus a pointer to INSTANCE, for Codex |
| `.claude/skills/`, `.agents/skills/` | links to the skills, for Claude Code and Codex |
| `.claude/settings.json`, `.codex/hooks.json` | the hooks, as [`install.sh`](../install.sh) wires them ([ADR 0009](adr/0009-skill-gate.md), [ADR 0010](adr/0010-command-guard.md)); earlier entries into `.agent-harness/hooks/` are replaced, other settings stay |

An entry file it didn't write, or one edited since, is moved aside as `*.pre-harness` (numbered when one exists); a skill or INSTANCE link it didn't make is left alone with a warning. Which upstream skills are skipped or opened to agents is listed in [`engineering/skills.conf`](../engineering/skills.conf) ([ADR 0011](adr/0011-skill-selection-by-manifest.md)); an installation writes its `docs/agents/` by hand.

## Why the launcher

Both clients stop at the nearest git repository: Claude Code reads `CLAUDE.md` upward but skills and hooks only from the repository root; Codex reads `AGENTS.md` and skills only from the repository root down. The launcher adds the workspace for that session only (`--add-dir` and `--settings` for Claude Code, `project_root_markers` for Codex) and runs the client unchanged anywhere else. On Linux it also starts the client in a systemd user scope capped in memory (`MemoryMax` from `AGENT_MEMORY_MAX` or INSTANCE's `Agent memory cap: <value>` line, default 12G; `MemorySwapMax=0`, `OOMPolicy=continue`).
