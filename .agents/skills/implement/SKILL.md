---
name: implement
description: Implement one issue on its own branch, test first, with verify in every iteration and a two-axis review at the end.
disable-model-invocation: true
---

<!-- Built from Matt Pocock's skills 1.3.2 (https://github.com/mattpocock/skills, MIT, see ../LICENSE-mattpocock-skills): skills/engineering/implement, with skills/engineering/tdd and skills/engineering/code-review as the reference files tdd.md and code-review.md. Changes: one issue per session on its own branch; the checks for every criterion, tests and outcome checks, are agreed before building; verify replaces "run the test suite"; review runs from code-review.md instead of a separate skill. -->

# Implement

Implement the issue the person names, and only that issue.

1. **Read the issue** as `tasks/README.md` describes, and state its title and acceptance criteria before starting. If the reference is ambiguous, ask.
2. **Branch.** Pull `main`, then work on the issue's own branch (with Linear: its "Copy git branch name"). Set the issue In Progress.
3. **Agree the checks** with the person, one per acceptance criterion: a **test** at a seam, or an **outcome check** (a plot, render, screenshot, or a value within limits) that `verify` builds into `verify/<issue>/`. Mark a criterion **judged by a person** when only a person can decide it; note the checks on the issue.
4. **Build test first**, following [tdd.md](tdd.md): red → green, one slice at a time. Good and bad tests: [tests.md](tests.md); mocking: [mocking.md](mocking.md).
5. **Verify in every iteration.** Run the `verify` skill after each change that produces output: it builds the checks still missing, runs them all, and opens what they produce. Fix and repeat.
6. **Review** the branch against `main` following [code-review.md](code-review.md): the Standards and Spec axes in parallel sub-agents. Fix what they find, then verify again.
7. **Commit and push** to the issue's branch, with commit messages that name the issue, and open a pull request that names it.

Work outside the issue's scope becomes a new issue, not part of this branch.

Done when every acceptance criterion has a passing check in the `verify` report, the review findings are fixed or answered, and the pull request is open for a person to review and merge.
