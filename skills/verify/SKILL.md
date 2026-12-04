---
name: verify
description: Self-verification loop for any change that produces output. Run it inside every iteration before calling work done, at the end of implement, or when asked to check, test, plot or look at a result.
---

# Verify

An agent sees what its code does only when it looks. This loop makes it look.

1. **List the outputs** the change produces or alters: values, files, plots, models, responses.
2. **Give each output a check** that fails when the output is wrong, using the project's own test runner and keeping the test beside the code. Take the cheapest check that catches the error:
   - **Structure**: types, schemas, file formats.
   - **Meaning**: domain limits such as plausible sizes, sums and units, or a hand calculation.
   - **Eyes**: a plot, render or screenshot saved to `verify/`, then opened and described in one sentence.
   - **Ears**: logs and error output, read in full.

   Where you can, run a new check once without the change and see it go red.
3. **Run every check**, open every image in `verify/` the change touched, and read the logs.
4. **Fix and repeat** until every check passes and every image shows what the issue expects.
5. **Report on the issue**: each acceptance criterion with its check and result, and one line naming what was not checked.

Done when every acceptance criterion has a passing check you ran, and the report is on the issue.
