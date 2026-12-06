---
name: retro
description: Look back at a session and turn what went wrong into changes to AGENTS.md, the skills, the checks or the tracker in tasks/README.md; or apply a change the person names, such as another tracker.
disable-model-invocation: true
---

<!-- Built from Matt Pocock's skills 1.3.2 (https://github.com/mattpocock/skills, MIT, see ../LICENSE-mattpocock-skills): skills/engineering/retro, with skills/productivity/writing-for-agents as the reference file writing-for-agents.md. Changes: targets this repo's AGENTS.md, .agents/skills and tasks/README.md; adds step 5, applying the accepted changes; drops the reviewer-agent and tool-economy parts and skill-mechanics.md. -->

# Retro

The person has asked for a **retrospective**. You are suggesting improvements to the **environment** (this repo's `AGENTS.md`, its skills in `.agents/skills/`, its checks) so that future runs, by agents or people, go better.

## Steps

When the person names a change directly (another tracker, a new rule), do step 1, then show the change (step 4) and apply it once accepted (step 5).

1. Read [writing-for-agents.md](writing-for-agents.md) for the writing style guide, and "What belongs here" in [the skills README](../README.md) for what the core holds.

2. Read what the session the person names left behind: the conversation, its logs, the issue and the person's own account. If they name none, take the current one.

3. Look for candidates for improvement in these categories.

- **Navigation**: how easy was it for the agent to find the right files? Are there hidden dependencies between files? Would a **navigation pointer** make it easier? _Use when_ the session took a long time to find a piece of information.
- **Automated checks**: are there automated checks that could catch errors the agent made? Linting, typing, tests, filesystem linters? Read the repo's own check command first (its `package.json`/build-tool `lint`/`check` scripts, its CI workflow), so a check that already exists but sits unwired or silently broken is the finding, not a reinvention. A repo with no **guardrail** (no pre-commit hook and no CI job running its lint/typecheck/test command) is itself a finding: an un-linted repo is a standing missed opportunity, not a neutral default. _Use when_ the agent made a mistake an automated check could have caught, or the repo has no guardrail at all.
- **Coding standards**: should `verify`'s standards check be given a new rule to enforce? Should an existing rule be removed or clarified? Classify the violation first: a **mechanical** one (a fixed syntactic pattern, a banned API, an import shape, a file-location rule) gets a deterministic check, full stop: a custom rule in the repo's own linter, a new pre-commit hook, or a new CI job, whichever the repo's language and existing guardrail make cheapest. Default to building the check over writing the rule. Write genuine **judgement calls** as standards in `AGENTS.md` or a page in `docs/` (cross-file consistency, "matches the surrounding style," anything no guardrail could ever substitute for). _Use when_ `verify` failed to catch a mistake.
- **No-ops**: look for instructions in steering files that don't modify the agent's behavior. _Use when_ the steering files are large and unwieldy.
- **Information access**: look for opportunities to increase the agent's access to information. Teeing dev server logs, readonly access to third-party services. _Use when_ a crucial piece of information was not available to the agent.

4. Present these candidates to the person, in order of severity.

5. Apply the candidates the person accepts: edit the file or skill they concern, then commit and push. A repeated mistake is fixed at its source, not with a one-off rule.

## Where changes go

Each change goes where it acts, once:

- `AGENTS.md` is loaded into every session: use it sparingly, mostly for pointers and the few rules every arrow needs.
- A change to how one arrow works goes into that arrow's skill in `.agents/skills/`.
- A change to how tasks are stored (another tracker, other fields) goes into `tasks/README.md`, which every skill reads. Before committing it, walk every operation the skills use and name the command for each: publish with blocking links and criteria, read an issue with its log, start, add a log entry, tick a criterion, set Done, find the Done issues not yet retired, retire. Settle each one the file leaves open with the person.
- Standards that need judgement go into `AGENTS.md` or a page in `docs/`; `verify` checks against both.

Before committing:

- **Keep the contracts.** Before changing a term several skills share (a log kind, a status, a tracker operation), find every skill that uses it and change them together.
- **Check the change.** Walk one run of each affected skill against the new text, and settle anything unclear with the person.
