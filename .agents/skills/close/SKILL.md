---
name: close
description: Finish an issue: check every criterion, verify once more, merge, write the outcome on the issue and set it Done, ready for promote.
disable-model-invocation: true
---

# Close

Close finishes the work on one issue, so the issue alone tells what was built and why. What lasts is `promote`'s job, later.

1. **Read the issue** as `tasks/README.md` describes: its acceptance criteria, its log and the last `verify` report.
2. **Verify once more** with the `verify` skill on the issue's branch or pull request. A verdict of changes needed keeps the issue open: name what fails and stop.
3. **Merge.** If the work is not yet in `main`, ask the person whether to merge it now; merge on their yes, otherwise stop.
4. **Tick each criterion** with a link to its proof: the report, a commit, a plot. A criterion judged by a person is ticked only with their confirmation.
5. **Write the outcome** in the issue's log: what was built, the decisions made and their reasons, and links to the commits and results. Write it for someone who reads only the issue.
6. **Report findings.** List each new finding from the work to the person, who drops it, notes it for `promote`, or starts `plan` with it.
7. **Clean up**: delete the issue's branch and its folder `verify/<issue>/`.
8. **Set the issue Done** as `tasks/README.md` describes. Done means ready for `promote`.

Done when the work is merged, every criterion links its proof, the outcome is on the issue, and nothing of the work is left but its commits and the issue.
