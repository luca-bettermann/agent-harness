---
name: verify
description: >-
  Check a change request against its ticket and the standards of where it
  lands, and give a verdict for one version. Use on each new version of a
  change request, and when reviewing one before it is accepted.
license: MIT
metadata:
  uses: implement
---

# Verify

The input is a change request and what it must prove: its ticket, or, for
one that gathers the work of several tickets, the goal and criteria the
Tasks seam names, with those tickets' verdicts as evidence. Ask if either
is missing.

1. Checks: find each criterion's agreed check. A check must be able to
   fail: show what failure it detects.
2. Run every check that has no passed result for this version, base,
   criterion and check in a posted verdict; take the others from it.
   Inspect each result and its errors in full. For a criterion a person
   judges or a result only they can produce, keep the evidence available
   to them: describe it in the verdict and link any visual where the Tasks
   or Source seam puts it; the result is pending until they give it.
   Temporary working files stay out of Source.
3. Standards: read the whole change request against each principle, the
   documented standards of where it lands, and the seams on `implement`.
   Name anything it changes beyond the ticket, and each finding with the
   principle, standard or seam it breaks.
4. Verdict: name the version checked, the base it was tested on and the
   version of the criteria; then each criterion with its check and result,
   and the standards findings. A missing, failed or unrun check, work
   beyond the ticket, or a broken principle or standard needs changes.
   Otherwise, while a person's result is pending, it waits for that
   person, named with what they must do; with none pending it is ready to
   accept. List any seam finding for the person. Give the verdict to
   whoever called; at hand-over, post it on the change request and link it
   from the ticket.

A new version, or a changed criterion or check, voids the verdict. A moved
base leaves it standing once the checks pass on the two joined.

Done when every criterion has a result, the whole change request was read
against each principle, standard and seam, and the verdict is given.
