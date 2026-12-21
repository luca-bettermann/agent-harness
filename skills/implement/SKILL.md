---
name: implement
description: >-
  Build one ready ticket in a change request of its own. Plan, build the
  agreed checks first, verify after each step, and hand the change request
  over with a verdict ready to accept. Use when the user names a ticket to
  build.
license: MIT
---

# Implement

1. Read the ticket: state its outcome, criteria and checks. Start only a
   ready ticket whose blockers are all closed or retired as accepted;
   otherwise say what is missing. A ticket already in progress resumes on
   its change request.
2. Start: set it in progress and open or resume its change request, which
   names the ticket and where no one else writes.
3. Plan how each check is built, and the parts. For each part, weigh
   existing code, an established tool and building it, and choose the
   least total debt; log the reason in the Outcome. Parts built in parallel are
   isolated from each other and joined before the final verify. If a check
   can't be built as agreed, stop, log why and what exists, and set the
   ticket back to the state to scope.
4. Build the checks first, then the planned parts. A reason that must
   last is recorded in Source, in the change request.
5. Run `verify` on each new version, the joined one included; fix and
   repeat until the verdict is ready to accept.
6. Hand over: have `verify` post that verdict on the change request, and
   log the Outcome (what was built, the decisions and their reasons),
   linking the verdict and listing first what the person must judge and
   each edge case found that no criterion covers, left unhandled. Each
   finding outside the ticket becomes a ticket in backlog.

Done when the change request is handed over with a verdict ready to accept
for its latest version, the Outcome is logged, and every outside finding is
a ticket. Once the change request is accepted, the ticket is closed
with its criteria ticked, and `triage` closes any that stayed open.
