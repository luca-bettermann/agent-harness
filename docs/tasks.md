# Tasks

What is planned: **tickets**. A ticket is one outcome, a result a person can accept on its own. Tickets are transient: once the work is accepted and what lasts has moved to Knowledge or Source, the ticket is retired. The rules are in [`principles.md`, Tasks](../skills/harness/principles.md); this page explains them.

## Ticket life

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="ticket-life-dark.svg">
  <img alt="A ticket moves backlog, to scope, ready, in progress, closed, retired. triage, scope and implement move it on; accepting the change request closes it; distill retires it." src="ticket-life-light.svg">
</picture>

| State | Moved on by |
| --- | --- |
| backlog | `triage`, when it is wanted |
| to scope | `scope` |
| ready | `implement` |
| in progress | its change request being accepted |
| closed | `distill` |
| retired | — |

Any skill can **create** a ticket in backlog with a one-line outcome, so nothing found along the way is lost.

## Closing

Whoever accepts a change request, or is told to drop the ticket, closes it: the agent that accepts under your rule closes in the same run. When you accept with no agent running, the next `implement` that meets the ticket, or the next `triage`, closes it.

The ticket keeps what the work found, in its log and Outcome. Everything else the work created (branches, folders, prototypes) is removed at once, so nobody has to judge what may last; `distill` decides that later, from the ticket and the accepted change.

## Planning at three depths

`scope` asks how deep to go:

- **settle**: work through the open decisions with you, in rounds, and stop. No tickets.
- **map**: cut the work into outcomes and their blockers, without criteria. You approve the map; the tickets go to *to scope*.
- **full**: give one ticket, or a few, acceptance criteria and a check for each. You approve; they go to *ready*.

A mapped ticket later goes through `scope` at full depth on its own, in blocker order.

## Keeping the set tidy

`triage` groups the open tickets (by topic, by state, or as you say), recuts them so each holds one outcome, closes what is accepted, duplicated or no longer wanted, removes what closed tickets left behind, and orders the ready ones.

## Your tracker

The harness names only the states and the operations whose way differs by tracker, [listed in the principles](../skills/harness/principles.md). The Tasks seam your Buckets block picks says how each is done in your tracker, and what one outcome means for you. `load` warns about any it leaves out.
