---
name: implement
description: Implement one issue on its own branch: agree the checks, build them first, verify in every iteration, open a pull request.
disable-model-invocation: true
---

<!-- Built from Matt Pocock's skills 1.3.2 (https://github.com/mattpocock/skills, MIT, see ../LICENSE-mattpocock-skills): skills/engineering/implement, with skills/engineering/tdd as the reference file tdd.md. Changes: one issue per session on its own branch; the checks for every criterion, tests and outcome checks, are agreed before building; verify replaces "run the test suite"; the review happens on the pull request, through verify. -->

# Implement

Implement the issue the person names, and only that issue.

1. **Read the issue** as `tasks/README.md` describes, and state its title and acceptance criteria before starting. If the reference is ambiguous, ask. If an issue it is blocked by is not Done, stop and tell the person.
2. **Branch.** Pull `main`, then work on the issue's own branch, named as `tasks/README.md` describes. Start the issue.
3. **Agree the checks** with the person, one per acceptance criterion: a **test** at a seam, or an **outcome check** (a plot, render, screenshot, or a value within limits) that `verify` builds into `verify/<issue>/`. When only a person can decide a criterion, add "(judged by a person)" to its line. Add a **Checks** entry to the issue's log listing each criterion's check.
4. **Build the checks first.** Tests go red → green, one slice at a time, following [tdd.md](tdd.md); an outcome check exists before the output it checks.
5. **Verify in every iteration.** Run the `verify` skill after each change that produces output. Fix and repeat until it reports ready to merge.
6. **Commit and push** to the issue's branch, with commit messages that name the issue, and open a pull request that names it.

Work outside the issue's scope stays off this branch: note it for the person.

Done when the `verify` report on the issue says ready to merge and the pull request is open for a person to review and merge.
