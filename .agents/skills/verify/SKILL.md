---
name: verify
description: Build and run the checks that prove each acceptance criterion, structure and output, in every iteration. Use after each change that produces output, before calling work done, or when asked to check, test, plot or look at a result.
---

# Verify

An agent sees what its work does only when it looks. Verify turns each acceptance criterion into a check, runs it, and looks at the result.

The issue's id names its folder: everything you generate to look at goes to `verify/<issue>/` (gitignored), for example `verify/ENG-12/moment.png`.

1. **Map criteria to outputs.** For each acceptance criterion of the issue, name the output that shows it: a value, a file, a plot, a model, a response.
2. **Build a check for each criterion**, with the project's own test runner and the test beside the code. Cover both sides:
   - **Structure**: the output has the right form. Types, schemas, file formats, counts.
   - **Output**: the output is right. Domain limits (plausible sizes, sums, units), a hand calculation, and often a **visual**: a plot, render or screenshot saved to `verify/<issue>/`, opened, and described in one sentence. Read logs and error output in full.

   A criterion **judged by a person** gets its visual saved and described like any other; the person decides at review.

   A new check must fail when the criterion fails: where you can, run it once without the change and see it go red.
3. **Run every check**, open every image in `verify/<issue>/` the change touched, and read the logs.
4. **Fix and repeat** until every check passes and every image shows what the criterion expects.
5. **Report on the issue**: each criterion with its check and result, and one line naming what was not checked.

Done when every acceptance criterion has a check you ran and saw pass (for one judged by a person: its visual is saved and described), and the report is on the issue.
