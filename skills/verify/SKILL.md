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

The input is a ticket and its change request; ask if either is missing.

1. Checks: find each criterion's agreed check. A check must be able to
   fail: show what failure it detects.
2. Run every check that has no result for this version, criterion and
   check in a posted verdict; take the other results from that verdict.
   Inspect each result and its errors in full. For a criterion a person
   judges, keep the evidence available to them: describe it in the
   verdict and link any visual where the Tasks or Source seam puts it; the
   person decides. Temporary working files stay out of Source.
3. Standards: read the whole change request against each principle, the
   documented standards of where it lands, and the seams on `implement`.
   Name anything it changes beyond the ticket, and each finding with the
   principle, standard or seam it breaks.
4. Verdict, for the version you checked: each criterion with its check and
   result, and the standards findings. A missing, failed or unrun check,
   work beyond the ticket, or a broken principle or standard needs
   changes; otherwise it is ready to accept, with any seam finding and any
   criterion a person must judge listed for the person. Give the verdict to
   whoever called; at hand-over, post it on the change request and link it
   from the ticket.

A new version, or a changed criterion or check, voids the verdict.

Done when every criterion has a result, the whole change request was read
against each principle, standard and seam, and the verdict is given.
