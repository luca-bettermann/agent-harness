# Source

What is built and versioned: code, docs, manuscripts, figures, data. The rules are in [`principles.md`, Source](../skills/harness/principles.md); this page explains them.

## Change requests

All work on Source happens in a **change request**: isolated work plus the request to accept it. A **version** is one state of that work. A version is **accepted** by a person, or by a rule a person set (for example: small changes merge into a larger change request on a ready verdict, and the person accepts the larger one), and only one whose verdict is ready to accept.

How that maps onto your tools is the Source seam's job; it fills four slots, `Operation: open`, `add a version`, `post a verdict` and `accept`. In Git, for example: a branch, a commit, a comment on the pull request, and the merge.

## Checks and verdicts

- Each acceptance criterion has a check, agreed in `scope` and built first in `implement`.
- `verify` runs the checks for a version, reads the change against each principle, the documented standards and the seams, and gives one verdict: ready to accept, waiting for a person's result, or changes needed. It names the version, the base it was tested on and the version of the criteria; a new version, or a changed criterion or check, voids it.
- At hand-over the verdict is posted on the change request. Once it is ready it is accepted, by you or by your rule, and [the ticket closes](tasks.md#who-closes-a-ticket).

## Requirements are decisions

What a part of Source must do, and why a choice was made, is recorded in Source beside it, as a decision: an ADR, or the part's own docs, as your Source seam says. `audit` starts every review from these requirements: it states them, you correct or accept, and it then looks for what is unmet, what serves no requirement, and what is more complex than its requirement needs, before checking standards.

## Docs

Docs that change with the code live in Source, next to it. What spans or outlives one part belongs in Knowledge.
