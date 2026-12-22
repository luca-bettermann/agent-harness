---
name: audit
description: >-
  Review the structure of Source and propose what is worth improving. Use
  when the user asks for a structural review, on all of Source or a part
  they name.
license: MIT
metadata:
  uses: refactor
---

# Audit

Refactor Source, with the loop printed with this skill. In the loop's
step 2, read each group in this order:

1. Requirements: state what the part is meant to do, top down (its goals,
   then its modules and their interfaces, their owners, a size budget per
   module), from its recorded decisions and docs, Knowledge, the tickets
   that built it, its callers and tests; mark what you inferred. The person corrects or accepts them, in rounds;
   each correction becomes a ticket that records it in Source as a
   decision.
2. Against them: each requirement not met, each piece of code that serves
   none, each piece more complex than its requirement needs.
3. Standards: where it is hard to understand, change or check, against
   each principle, the documented standards and the seams.

Report in the session: each candidate's problem, proposed change and
benefit, and what you covered. Carrying out a picked candidate means
putting it on the ticket that already holds that work, or a new ticket in
to scope.

Done also when the requirements are accepted, each correction is on a
ticket, and every picked candidate is on a ticket.
