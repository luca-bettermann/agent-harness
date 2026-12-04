---
name: implement
description: Implement one issue on its own branch, test first, with verify in every iteration and a two-axis review at the end.
disable-model-invocation: true
---

<!-- Built from Matt Pocock's skills 1.3.2 (https://github.com/mattpocock/skills, MIT, see ../LICENSE-mattpocock-skills): skills/engineering/implement, with skills/engineering/tdd and skills/engineering/code-review as the reference files tdd.md and code-review.md. Changes: one issue per session on its own branch; verify replaces "run the test suite"; review runs from code-review.md instead of a separate skill. -->

# Implement

Implement the issue the person names, and only that issue.

1. **Read the issue** as `tasks/README.md` describes, and state its title and acceptance criteria before starting. If the reference is ambiguous, ask.
2. **Branch.** Pull `main`, then work on the issue's own branch (with Linear: its "Copy git branch name"). Set the issue In Progress.
3. **Build test first** where the code has a seam worth testing, following [tdd.md](tdd.md): agree the seams with the person, then red → green, one slice at a time. Good and bad tests: [tests.md](tests.md); mocking: [mocking.md](mocking.md).
4. **Verify in every iteration.** Run the `verify` skill after each change that produces output: build the checks for each acceptance criterion, run them, open what they produce, fix, repeat.
5. **Review** the branch against `main` following [code-review.md](code-review.md): the Standards and Spec axes in parallel sub-agents. Fix what they find, then verify again.
6. **Commit and push** to the issue's branch, with commit messages that name the issue, and open a pull request that names it.

Work outside the issue's scope becomes a new issue, not part of this branch.

Done when every acceptance criterion has a passing check in the `verify` report, the review findings are fixed or answered, and the pull request is open.
