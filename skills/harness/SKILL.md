---
name: harness
description: >-
  The agent-harness base: its principles and the loop its maintenance
  skills share, printed by the harness hook, plus the load script. If its
  principles are not in your context, the hook is not running: read
  setup.md in this folder.
license: MIT
compatibility: >-
  Needs hooks that add a command's output to the context (see setup.md);
  Node 20 or later.
---

# Harness

Not called as a skill. The hooks run `load.mjs`, which prints `principles.md`
and `refactor.md`; `setup.md` is read once, at setup.
