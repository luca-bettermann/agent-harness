# Principles

Knowledge, Tasks and Source are the buckets. The always-loaded
instructions of the folder the harness is set up in say where each lives,
in their Buckets block.

## Core
- One home per fact and per concept; everything else links to it or uses
  it. A choice that would look arbitrary carries its reason there.
- Understand before acting: state your assumptions, raise other readings,
  ask when something is unclear. A claim is checked or marked as a guess.
  Ask in rounds: every open question that depends on no other open one,
  numbered, each with your recommendation, worded so "yes" accepts it.

  ```
  ❓ **Q1. <title>**: <question, with the options if there are any>
  ➡️ <recommended answer>

  Settled (overturn any): <decision>, from <principle or decision>
  ```
- A rule binds what an agent does on its own; the person may overrule it
  for an action they ask for; where a system has a named owner, only that
  owner may. Name the rule it breaks, and act once they confirm.
- A person approves what lasts in a bucket (a page, a ticket beyond
  backlog, a change request accepted by them or by a rule they set), and
  exactly that is written.
- Least debt. Each addition gives agents more to read and people more to
  understand and maintain. Choose the simplest sound way to meet the
  requirements. Weigh what exists against what it adds to maintain, fix
  problems at the root and remove what you replace.

## Knowledge
- Knowledge holds references and pages. A reference is linked where it
  lives, or kept as received when it could change or vanish; a page cites
  the references it draws on.
- Pages follow concepts, not dates: one concept per page, reachable from
  one entry point and densely linked, at any scale; a composite page links
  to its parts.
- A page matures by revision, never by appending: fold in answers that
  took work, and cut what readers no longer need.

Names: entry point.

## Tasks
- Use as few tickets as the outcomes need, one per result a person can
  accept on its own. Before a ticket is ready, its acceptance criteria,
  each with its check, prove that outcome as a whole; the agent working it
  divides the parts.
- Tickets are transient: nothing outside Tasks needs a ticket to be
  understood. The ticket keeps what its work found. When it closes,
  whatever the result, everything else the work created, except an
  accepted change, is removed. Once what lasts has a home, the ticket is
  retired.

Names: what one outcome is here.
States: backlog, to scope, ready, in progress, closed, retired.
Operations: create, log entry, tick a criterion, close, retire.

A ticket is also read, edited, listed by state, set to a state and ordered;
a seam says how only where the tool needs it.

Backlog is not yet decided; to scope is wanted but not yet cut; ready has
its criteria and checks approved; closed is accepted, or dropped with a
reason; retired is distilled and keeps which of the two it was. A ticket is
created with its blockers, and closed with its outcome or reason by the
agent that accepts its change request or is told to drop it; after a
person's own act, by the next agent that finds it.

## Source
- Work on Source happens in a change request: isolated work plus the
  request to accept it. A version is one state of it.
- Code handles only the cases the ticket's criteria assign to it, with no
  guards, fallbacks or rules for cases a person owns.
- A check exists before the work it checks; its result travels with the
  change request. Only a version whose verdict is ready to accept is
  accepted, by a person or by a rule a person set. While a person's result
  is pending, the work waits in progress.
- Docs that change with the source live in it; knowledge holds what spans
  or outlives a part of Source.

Operations: open, add a version, post a verdict, accept.
