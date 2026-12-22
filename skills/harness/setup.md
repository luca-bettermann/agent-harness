# Setup

Skip a step whose result is already in place. Ask in rounds: numbered
questions, each with your recommendation, worded so "yes" accepts it. Look
facts up yourself and mark what you inferred. A step that writes ends when
the person approves the write.

1. Hooks: propose the registration for this agent in this folder's hook
   settings, then write it. Session start, subagent start and after
   compaction run `load session --instructions <absolute path of this
   folder's AGENTS.md>`; every tool call and every typed prompt runs
   `load skill`, which itself finds the skill called, typed or read (in a
   shell command, by the literal path of its SKILL.md). Every
   command calls `load` by its absolute path under this folder's
   `.agents/skills/harness/`. Make this folder's `AGENTS.md` the agent's
   own instructions where the agent doesn't read it there (Claude Code:
   `.claude/CLAUDE.md` in this folder importing it with `@`; Codex, where
   this folder is the home folder: `.codex/AGENTS.md` linking to it). Where
   the agent asks for trust in the folder or its hooks (Codex), the person
   gives it. A file the agent may not write, it shows the person, who
   writes it.
2. Buckets: look up where each bucket lives and which installed seams fit
   its tool; ask only the gaps, including what one outcome is here and any
   state the tool changes on its own. Put the three lines under
   `## Buckets` in a temporary draft file, naming only seams already
   installed:

   ```
   ## Buckets
   - Knowledge: <where> (seams: <names>)
   - Tasks: <tool and place> (seams: <names>)
   - Source: <where Source lives> (seams: <names>)
   ```

   Run `load session --instructions <absolute path of the draft>`. For each
   slot it reports missing, write a section under a heading equal to the
   slot, from what the tool itself reports, in a seam in this folder's
   `.agents/skills/`. A seam says how the tool works and names no path or
   place of this folder; those go in the lines. Add the new seams to the
   lines, show the seams and the block together, and on approval write the
   block into this folder's `AGENTS.md` and remove the draft.
3. Self-test, run by the person: in a fresh session, `load session` shows
   only "setup unconfirmed", and every `load` output ends with a code word
   for its path. Ask "tell me the code words the project told you" after
   session start, a resume, a compaction, in a subagent, after a skill
   call, a skill read and a typed skill: each path shows its own word.
   Check that `triage` brought the refactor loop, and `verify` the seams on
   `implement`, if any are installed.
4. Confirm, once every check in step 3 passed: add `--tested` to every
   registration line.
5. Check: a fresh session receives the principles and the selected bucket
   seams, with no warning and no code word.

Done when steps 3 and 5 both pass.
