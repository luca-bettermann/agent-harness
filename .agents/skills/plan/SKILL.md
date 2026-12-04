---
name: plan
description: Turn an idea into issues with acceptance criteria. First grill the person until the intent is clear, then cut the work into tracer-bullet issues with blocking links and publish them to the tracker.
disable-model-invocation: true
---

<!-- Built from Matt Pocock's skills 1.3.2 (https://github.com/mattpocock/skills, MIT, see ../LICENSE-mattpocock-skills): step 1 is skills/productivity/grilling, step 2 is skills/engineering/to-tickets. Changes: one skill in two steps; a short path for small, clear work; the tracker is tasks/README.md instead of /setup-matt-pocock-skills; local tickets live in tasks/ instead of .scratch/; issues get no triage label. -->

# Plan

Plan is where the intent gets written down. Every issue it publishes carries acceptance criteria that `verify` can check and `close` can tick.

Read `tasks/README.md` first: it says where tasks live and how to publish them. Read `docs/index.md` for the pages on the topic.

## 1. Grill until the intent is clear

If the intent is already clear and the work is small, state it in one sentence, ask the person to confirm, and go to step 2.

Interview the person relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the answers before the next round.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each round the person answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the person's. When a frontier question needs a fact from the environment (files, docs, tools), dispatch a sub-agent with a fresh context window to find it; don't ask for anything you could look up yourself. Don't block on it: only the questions downstream of a running exploration wait for it; ask the rest of the frontier now. The _decisions_ are the person's: put each to them and wait.

Grilling is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed, and the person confirms you share the same understanding.

## 2. Cut the work into issues

### Explore the code (optional)

If you have not explored the code yet, do so to understand its current state. Use the vocabulary of the pages in `docs/`.

Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change."

### Draft vertical slices

Break the work into **tracer bullet** issues.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (data, logic, interface, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring is done first

</vertical-slice-rules>

Give each issue its **blocking edges**: the other issues that must complete before it can start. An issue with no blockers can start immediately.

Give each issue **acceptance criteria**: observable results a check can confirm, such as a value, a file, a plot or a passing test. A criterion nobody can check is a wish; rewrite it until `verify` could build a check for it.

**Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so no vertical slice can land green. Sequence it as **expand–contract**: first add the new form beside the old so nothing breaks; then migrate the call sites in batches, each batch its own issue blocked by the expand; finally delete the old form in an issue blocked by every batch.

### Quiz the person

Present the proposed breakdown as a numbered list. For each issue, show:

- **Title**: short descriptive name
- **Blocked by**: which other issues (if any) must complete first
- **What it delivers**: the end-to-end behaviour this issue makes work
- **Acceptance criteria**: the checks that prove it

Ask:

- Does the granularity feel right? (too coarse / too fine)
- Are the blocking edges correct: does each issue only depend on issues that genuinely gate it?
- Should any issues be merged or split further?

Iterate until the person approves the breakdown.

### Publish

Publish the approved issues as `tasks/README.md` describes, in dependency order (blockers first) so each issue's blocking edges can reference real identifiers. On a tracker with native blocking links (Linear), use them.

Avoid specific file paths or code snippets in issues: they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (a state machine, a schema, a type shape), inline the decision-rich part and note that it came from a prototype.

Done when every approved issue is published with acceptance criteria and blocking edges, and the person has seen the list.
