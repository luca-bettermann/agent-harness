---
name: close
description: Finish an issue: verify once more, tick every criterion, write the outcome on the issue, merge, and set it Done, ready for promote.
disable-model-invocation: true
---

# Close

Close finishes the work on one issue, so the issue alone tells what was built and why. What lasts is `promote`'s job, later.

1. **Read the issue** as `tasks/README.md` describes: its acceptance criteria and its log, with the last **Verify** entry.
2. **Verify once more** with the `verify` skill on the issue's branch or pull request. A verdict of changes needed keeps the issue open: name what fails and stop.
3. **Tick each criterion** with a link to its proof: the **Verify** entry or a commit. A criterion judged by a person is ticked only with their confirmation.
4. **Write the outcome** as an **Outcome** entry in the issue's log: what was built, the decisions made and their reasons, and links to the commits. Write it for someone who reads only the issue.
5. **Merge.** If the work is not yet in `main`, ask the person whether to merge it now; merge on their yes, otherwise stop. Ticking and the outcome come first, because a tracker may set the issue Done on merge.
6. **Report findings.** List each new finding from the work to the person, who drops it, adds it to the **Outcome** entry for `promote`, or starts `plan` with it.
7. **Clean up**: delete the issue's branch and its folder `verify/<issue>/`.
8. **Set the issue Done** as `tasks/README.md` describes, if the merge has not already. Done means ready for `promote`.

Done when the work is merged, every criterion links its proof, the **Outcome** entry is on the issue, and nothing of the work is left but its commits and the issue.
