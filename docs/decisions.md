# Decisions

Choices whose reason the text doesn't show, and what was dropped. A changed decision replaces its line here; Git keeps the old one.

## Loading

- **A hook loads seams, not an instruction.** Agents skipped "load the seam if it is installed".
- **A seam names what it extends; a core skill names no seam.** Seams come and go without a change to the core.
- **`load` keeps no state.** After a compaction it prints one line asking the agent to reread its skill, which brings the seams back.
- **`harness` is packaged as a skill** so that installers copy the folder whole. It isn't hidden: the skill format has no field for that, and its validator rejects agent-specific ones.
- **Slots are literal lines in `principles.md`**, so `load` can name the ones no seam fills. Only operations whose way differs by tracker are slots.
- **Repositories stay self-contained.** One folder above them holds the instructions and seams; nothing is installed per repository.

## Work

- **The ticket is what is kept.** Everything else goes at close, because before `distill` nobody can tell what will last.
- **Closing is no skill.** It belongs to whoever accepts or drops the work.
- **`audit` starts from requirements, and a requirement is a recorded decision.** Without them a review can only judge style. Reviewing existing code is `audit`'s job; `verify` judges one change request.
- **The question round is in the core**, though its form is taste: every skill that asks a person uses it.
- **No word limit on any skill.** Added text has to pay for itself, as Least debt says.
- **No CI here.** `npm test` runs before a release.

## Dropped from agent-harness-v0

- `close`, `promote`, `setup-agent-harness`: now part of `implement` and `triage`, `distill`, and `setup.md`.
- Grilling, mapping and ticket-cutting skills: the three depths of `scope`.
- `code-review`: `audit` and `verify`.
- `tdd`, `writing-for-agents`: style, so they belong in seams.
- Tracker templates and adapters: a Tasks seam says how its tracker works.
