---
name: close
description: Close an issue once its work is merged: tick each criterion with its proof, file findings, name what to promote, remove what the issue created.
disable-model-invocation: true
---

# Close

Work is transient, knowledge is persistent. Close ends the issue and removes everything it made, except its commits and what is marked for `promote`.

1. **Read the issue** as `tasks/README.md` describes: its acceptance criteria and the `verify` report.
2. **Tick each criterion** with a link to its proof: the report, a commit, a plot. A criterion without proof keeps the issue open; name it and stop.
3. **File what you found.** Each new finding from the work becomes its own issue, linked to this one.
4. **Mark what lasts.** Add a line `Promote: <result, decision or source>` to the issue for each item worth keeping, or `Promote: nothing` with the reason.
5. **Clean up**: delete the issue's branch and its folder `verify/<issue>/`.
6. **Close it** as `tasks/README.md` describes: set Done (Linear may already have done so on merge), or set `Status: done` in the task file. With `Promote: nothing`, also retire it now: delete the task file, or archive the Linear issue. Otherwise `promote` retires it once it has taken what lasts.

Done when every criterion links its proof, the issue is closed, and nothing of it is left behind but its commits and its Promote lines.
