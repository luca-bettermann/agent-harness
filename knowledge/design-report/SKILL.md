---
name: design-report
description: Design report or project report, a published visual page that shows a proposal for sign-off. Use when writing or updating a project spec, when an issue's design changes the architecture and needs the operator's sign-off, or when a skill asks for a visual report.
---

A design report is one published page that lets a cold reader see a proposal and sign it off: diagrams first, prose short. It is the overview of its project or issue.

## When

- **Every project spec** has one; `to-spec` writes it, and the project's knowledge update edits it to describe what was built.
- **An issue** has one only when its design changes the architecture and needs the operator's sign-off.
- Everything else stays in the tracker's text.

## Content

In this order, each section as short as its point allows:

1. **Input or problem:** what we start from, with a real figure of the data where there is one.
2. **Design:** a diagram of the mechanism, then the parts and their owners.
3. **Changes to sign off:** each change with where it lands; architecture changes marked.
4. **Alternatives:** each with the one reason it lost.
5. **Plan and risks:** the issues as a dependency diagram, effort, and what is still unverified.
6. **Decisions for sign-off:** numbered, each with its recommendation.

The footer names the code base it was read at (repository and commit) and the issue that holds the details.

## One home per fact

The report replaces the overview in the project's description. The description keeps what the report doesn't: user stories, testing approach, scope, the operator's rulings, links. Code references and long reasoning stay on the issue; the report links them.

## Diagrams

Inline SVG, drawn per `artifact-diagramming`: one claim per figure, labelled arrows, a caption.

## Storage

- **The published page is the source.** Edit it in place, republishing to the same URL; read it back from the host before editing when the local file is gone.
- **The tracker links it** from the project or issue.
- **At each sign-off**, attach a snapshot of the signed version to the issue, named with the host's version id, and quote the operator's sign-off on the issue.
