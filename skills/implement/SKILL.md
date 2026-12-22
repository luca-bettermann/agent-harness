---
name: implement
description: >-
  Build one ready ticket in a change request of its own. Plan, build each
  agreed check before its part, verify after each step, and hand the change
  request over with a verdict ready to accept. Use when the user names a
  ticket to build.
license: MIT
---

# Implement

1. Read the ticket: state its outcome, criteria and checks. Start only a
   ready ticket whose blockers are all closed or retired as accepted;
   otherwise say what is missing. A ticket already in progress resumes on
   its change request, with any result a person has given since. Where a
   change request, the ticket's or a blocker's, is already accepted, close
   its ticket (step 7) first.
2. Start: set it in progress and open or resume its change request, which
   names the ticket and where no one else writes.
3. Plan how each check is built, and the parts. For each part, weigh
   existing code, an established tool and building it, and choose the
   least total debt; log the reason. Parts built in parallel are
   isolated from each other and joined before the final verify. If a check
   can't be built as agreed, stop, log why and what exists, and set the
   ticket back to the state to scope.
4. Build part by part, each part's checks before the part. A reason that must
   last is recorded in Source, in the change request.
5. Run `verify` on each new version, the joined one included; fix and
   repeat until the verdict is ready to accept, or waits only for a
   person's result.
6. Hand over: have `verify` post that verdict on the change request, and
   log the Outcome (what was built and found, the decisions and their
   reasons, readable without anything the work created),
   linking the verdict and listing first what the person must judge and
   each edge case found that no criterion covers, left unhandled. Each
   finding outside the ticket becomes a ticket in backlog. Where the
   verdict waits for a person, send them now what to do or judge and the
   expected result; the ticket stays in progress, and their answer resumes
   step 5.
7. Close, once the change request is accepted: tick the criteria, close the
   ticket and remove everything else its work created. Where a rule accepts
   it, accept it and close in the same run.

Done when the Outcome is logged, every outside finding is a ticket, and the
latest version is accepted and its ticket closed, or its verdict names the
person whose acceptance or result it waits for.
