# Tasks

What is planned: **tickets**. A ticket is one outcome, a result a person can accept on its own. Tickets are transient: once the work is accepted and what lasts has moved to Knowledge or Source, the ticket is retired. The rules are in [`principles.md`, Tasks](../skills/harness/principles.md); this page explains them.

## Ticket life

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="ticket-life-dark.svg">
  <img alt="A ticket moves backlog, to scope, ready, in progress, closed, retired. triage, scope and implement move it on; accepting the change request closes it; distill retires it." src="ticket-life-light.svg">
</picture>

| State | Means | Moved on by |
| --- | --- | --- |
| backlog | captured, not yet decided | `triage`, when it is wanted |
| to scope | wanted, not yet cut | `scope` |
| ready | criteria and checks approved | `implement` |
| in progress | being built in its change request | its change request being accepted |
| closed | accepted, or dropped with a reason; what its work created is removed | `distill` |
| retired | distilled; keeps whether it was accepted or dropped | — |

Any skill can **create** a ticket in backlog with a one-line outcome, so nothing found along the way is lost.

## Who closes a ticket

Closing is one act: the outcome or reason is logged, the state is set, and what the work created is removed. Only what may still last stays, until `distill` has given it a home.

| What happened | Who closes, and when |
| --- | --- |
| an agent accepts under your rule | that agent, in `implement`, right after |
| you accept while an agent is running | that agent |
| you accept, or close a ticket yourself, with no agent running | the next `implement` on it or on a ticket it blocks, or the next `triage` |
| the ticket is dropped or a duplicate | the agent you tell, or `triage` |
| the tracker retires a ticket on its own | the next `triage` removes what is left |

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
