---
name: close
description: Close an issue once its work is merged: tick each criterion with its proof, file findings, name what to promote, remove what the issue created.
disable-model-invocation: true
---

# Close

1. **Read the issue**: its acceptance criteria and the `verify` report.
2. **Tick each criterion** with a link to its proof: the report, a commit, a plot. A criterion without proof keeps the issue open; name it and stop.
3. **File what you found.** Each new finding from the work becomes its own issue, linked to this one.
4. **Mark what lasts.** Add a line `Promote: <result, decision or source>` to the closing comment for each item worth keeping, or `Promote: nothing` with the reason.
5. **Clean up**: delete the issue's branch and the files in `verify/` it created.
6. **Set the issue to Done**, unless the tracker already closed it on merge.

Done when the issue is Done, every criterion links its proof, and nothing of the issue is left behind but its commits.
