# Skills

One skill per arrow of the environment. The team owns these copies: `retro` changes them as the team learns. Claude Code reads them through the link `.claude/skills`; other agents read `.agents/skills/` directly, and `AGENTS.md` links each one.

| Skill | Arrow | Built from | Our changes |
| --- | --- | --- | --- |
| [`plan`](plan/SKILL.md) | Knowledge → Tasks | Matt Pocock's `grilling`, then `to-tickets` | One skill in two steps; a short path for small, clear work; every issue gets checkable acceptance criteria; tracker from `tasks/README.md`. |
| [`implement`](implement/SKILL.md) | Tasks → Code | Matt Pocock's `implement`, with `tdd` as a reference file | One issue per branch; checks agreed per criterion before building (tests or outcome checks); `verify` in every iteration; ends at an open pull request. |
| [`verify`](verify/SKILL.md) | Code ⟲ | ours | Checks the work against its issue, criteria and standards, in every iteration and on the pull request; some criteria are judged by a person; reports a verdict, never merges. |
| [`close`](close/SKILL.md) | Code → Tasks | ours | Verifies once more, merges on the person's yes, ticks criteria with proof, writes the outcome on the issue, reports findings, removes the branch and `verify/<issue>/`, sets Done. |
| [`promote`](promote/SKILL.md) | Tasks → Knowledge | ours | Goes through every Done issue and named personal note, moves what lasts into `docs/`, and retires all of them. |
| [`retro`](retro/SKILL.md) | Instructions ⟲ | Matt Pocock's `retro`, with `writing-for-agents` as a reference file | Targets this repo's `AGENTS.md`, skills and `tasks/README.md`; applies the accepted changes. |

The tracker file [`tasks/README.md`](../../tasks/README.md) follows Matt Pocock's issue-tracker design: the skills stay the same, and that one file says where tasks live.

## What belongs here

These skills hold only what every team needs, whatever its tools: the six arrows, the three principles, the tracker interface, the checks per criterion. A step that only makes sense for an agent, or for one team's setup (the tracker tool, models, CI, review depth, domain rules), is added by that team through `retro`, where it acts: in the skill it concerns, in `tasks/README.md`, or in `AGENTS.md`.

## Credit

The parts marked in each file come from [Matt Pocock's skills](https://github.com/mattpocock/skills), version 1.3.2, under the MIT license in [LICENSE-mattpocock-skills](LICENSE-mattpocock-skills). Each copied or adapted file names its source and what we changed in a comment at the top.
