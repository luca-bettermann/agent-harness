# Example setup

One person, home folder, three tools: an Obsidian vault for Knowledge, Linear for Tasks, Git with GitHub for Source. Shortened; `setup.md` writes the real files with you.

## The folder

```
~/
  AGENTS.md                  the Buckets block, and anything else true of your work
  .agents/skills/
    harness/ scope/ implement/ …     installed from agent-harness
    obsidian/ linear/ git/           bucket seams, written at setup
    tdd/                             a workflow seam
  .claude/skills/ → .agents/skills/  linked for Claude Code
  .claude/CLAUDE.md                  imports ~/AGENTS.md
  .codex/AGENTS.md → ~/AGENTS.md     linked for Codex
```

## `~/AGENTS.md`

```markdown
## Buckets
- Knowledge: the Obsidian vault ~/notes, entry point Home.md (seams: obsidian)
- Tasks: Linear, team ENG (seams: linear)
- Source: repositories under ~/code, on GitHub (seams: git)
```

## A bucket seam: `linear` (excerpt)

Each slot from the principles gets a heading and says how it is done in the tool. Places stay in the Buckets block.

```markdown
---
name: linear
description: How the ticket states and operations map onto Linear.
---

## Name: what one outcome is here
About a day of work that a person can accept on its own.

## State: to scope
The custom state "To scope".

## State: retired
Archived, by `distill`.

## Operation: close
Post the outcome as a comment, set Done (accepted) or Canceled (dropped),
then remove the branch, the worktree and anything else named after the issue.
```

## A workflow seam: `tdd`

```markdown
---
name: tdd
description: Build test-first.
metadata:
  extends: implement
---

Write one failing test for the next behaviour, make it pass with the
least code, then refactor. Test through public interfaces.
```

`load` prints `tdd` whenever `implement` is used, and `verify` reads it too.
