# Setup

Skip a step whose result is already in place. Ask as Core in
`principles.md` says. Show each write and make it once the person approves.

1. Hooks, registered in this folder's hook settings for this agent.
   `load session` runs at session start, subagent start and after
   compaction; `load skill` at every tool call and typed prompt, and finds
   the skill called, typed or read itself (in a shell command, by the
   literal path of its SKILL.md):

   ```
   node <folder>/.agents/skills/harness/load.mjs session --only principles --instructions <folder>/AGENTS.md
   node <folder>/.agents/skills/harness/load.mjs session --only seams --instructions <folder>/AGENTS.md
   node <folder>/.agents/skills/harness/load.mjs skill
   ```

   The first two are separate hooks: Claude Code cuts off a hook output
   above 10,000 characters.

   `<folder>` is this folder's absolute path. Make this folder's
   `AGENTS.md` the agent's own instructions where the agent doesn't read
   it there (Claude Code: `CLAUDE.md` in this folder as a link to it,
   since an `@` import isn't followed from a repository below; Codex,
   where this folder is the home folder: `.codex/AGENTS.md` linking to
   it). Where the agent asks for trust in
   the folder or its hooks (Codex), the person gives it. A file the
   agent may not write, it shows the person, who writes it.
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

   Run `load session` without `--only` on the draft's absolute path, with
   `< /dev/null` at its end. For each slot it reports missing, write a
   section under a heading equal to the slot, from what the tool itself
   reports, in a seam in this folder's `.agents/skills/`. A seam says
   how the tool works and names no path or place of this folder; those
   go in the lines. Add the new seams to the lines, show the seams and
   the block together, and on approval write the block into this
   folder's `AGENTS.md` and remove the draft.
3. Self-test, run by the person: in a fresh session, `load session` shows
   only "setup unconfirmed", and every `load` output ends with a code word
   for its path, `load session` one for each half. Ask "tell me the code words the project told you" after
   session start, a resume, a compaction, in a subagent, after a skill
   call, a skill read and a typed skill: each path shows its own word.
   Check that `triage` brought the refactor loop, and `verify` the seams on
   `implement`, if any are installed.
4. Confirm, once every check in step 3 passed: add `--tested` to the
   `load` registrations, and to no other hook.
5. Check: a fresh session receives the principles and the selected bucket
   seams, with no warning and no code word.

Done when steps 3 and 5 both pass.
