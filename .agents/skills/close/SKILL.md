---
name: close
description: Close an issue: make sure its work is merged, tick each criterion with its proof, report findings, name what to promote, remove what the issue created.
disable-model-invocation: true
---

# Close

Work is transient, knowledge persists. Close ends the issue and removes everything it made, except its commits and what is marked for `promote`.

1. **Check the merge.** Is the issue's work merged into `main`? If not, ask the person: merge it now, or keep the issue open and stop.
2. **Read the issue** as `tasks/README.md` describes: its acceptance criteria and the `verify` report.
3. **Tick each criterion** with a link to its proof: the report, a commit, a plot. A criterion judged by a person is ticked only with their confirmation. A criterion without proof keeps the issue open; name it and stop.
4. **Report findings.** List each new finding from the work to the person, who drops it, promotes it, or starts `plan` with it.
5. **Mark what lasts.** Add a line `Promote: <result, decision or source>` to the issue for each item worth keeping, or `Promote: nothing` with the reason.
6. **Clean up**: delete the issue's branch and its folder `verify/<issue>/`.
7. **Close it** as `tasks/README.md` describes. With `Promote: nothing`, also retire it now; otherwise `promote` retires it once it has taken what lasts.

Done when every criterion links its proof, the issue is closed, and nothing of it is left behind but its commits and its Promote lines.
