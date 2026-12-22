---
name: triage
description: >-
  Tidy the ticket set and decide what comes next. Use when the user asks
  what needs attention, what is next, or to clean up tickets, on all of them
  or a part they name.
license: MIT
metadata:
  uses: refactor
---

# Triage

Refactor Tasks, with the loop printed with this skill. Among the changes,
recommend:

- closes no agent carried out: accepted work still open, and closed or
  retired tickets whose work left something behind, found from what still
  exists;
- recuts, so each ticket holds one outcome; a ticket whose outcome,
  criteria or checks change goes back to the state to scope;
- closing what is duplicated or no longer wanted, with its reason;
- for a ticket in progress, whether its work goes on; if not, its state and
  what happens to its change request;
- each remaining ticket's state, and the order of the ready ones.

To close, tick the criteria of accepted work, make sure the log holds the
outcome or reason with what the work found, and remove everything else it
created.

Done also when every ticket picked has the cut and state the person
decided, and the ready ones their order.
