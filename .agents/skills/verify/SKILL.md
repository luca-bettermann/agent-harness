---
name: verify
description: Check work against its issue, every acceptance criterion and the repo's standards, and report whether it is ready to merge. Use after each change that produces output, before calling work done, and on a pull request before merging.
---

# Verify

An agent sees what its work does only when it looks. Verify checks work against its issue, the same way at two moments: in every iteration, by whoever does the work; and on the pull request, by whoever reviews it, or by an agent they start. Verify reports; merging belongs to `close`.

The input is the issue: inside `implement`, the issue being worked on; on a pull request, the issue it names. If none is named, ask. Everything you generate to look at goes to `verify/<issue>/` (gitignored), for example `verify/beam-03/moment.png`.

1. **Criteria.** Give each acceptance criterion its agreed check, building any that is missing:
   - a **test**, with the project's own test runner, beside the code;
   - an **outcome check**: the output has the right form (types, schemas, file formats, counts) and is right (domain limits, a hand calculation, and often a **visual**: a plot, render or screenshot saved to `verify/<issue>/`, opened, and described in one sentence);
   - **judged by a person**: save and describe the visual like any other; the person decides.

   A new check must fail when the criterion fails: where you can, run it once without the change and see it go red.
2. **Run every check**, open every image in `verify/<issue>/` the change touched, and read logs and error output in full.
3. **Standards.** Read the diff since the branch left `main`: does it follow what the repo documents in `AGENTS.md` and `docs/`, and does everything in it belong to the issue? Work outside the issue is noted for the person.
4. **Fix and repeat** while doing the work, until every check passes. On a pull request, list what fails instead.
5. **Report.** While doing the work, report each run to the person; when the verdict is ready to merge, and on a pull request, add a **Verify** entry to the issue's log: each criterion with its check and result, the standards findings, one line naming what was not checked, and a verdict: **ready to merge** or **changes needed**.

Done when every acceptance criterion has a check you ran and saw pass (for one judged by a person: its visual is saved and described), the diff was read against the standards, and the **Verify** entry with its verdict is on the issue.
