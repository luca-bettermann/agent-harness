# The skill gate refuses tools until a skill is loaded, in both clients

After a compaction an agent ignored the reminder from `load-skills.sh` and worked without its skills (DEV-624, Luca 2026-11-19: "we need a hook for this"). `skill-gate.sh` turns the rule into a refusal: SessionStart (startup, compact or resume; startup added in DEV-873 after fresh sessions worked ungated) and SubagentStart mark the session or agent "skills pending", PreToolUse denies every tool except the one that loads a skill while the mark exists, and that load clears the mark. The mark is a file under a per-user temp folder, keyed by `session_id` and, inside a subagent, `agent_id`. The reminder stays as it is, plus one line of loaded and not-loaded skill names (DEV-873): the gate records each skill name loaded since the last mark, and `load-skills.sh` prints the line from that record and the installed skills.

## Claude Code

Primary source: [hooks reference](https://code.claude.com/docs/en/hooks), checked 2026-11-19 against Claude Code 2.1.326.

- A skill loads through the `Skill` tool; PostToolUse on `Skill` clears the mark.
- Hooks from settings run inside subagents: PreToolUse and PostToolUse fire there with the same configuration, and the input adds `agent_id` and `agent_type`. The input's `session_id` is the main session's, so a subagent's mark needs `agent_id` in its key.
- SubagentStart also fires when a subagent is resumed, so a resumed subagent loads its skills again.
- A skill typed as `/name` bypasses PreToolUse and PostToolUse, so it clears nothing; the agent still calls the `Skill` tool to proceed.

## Codex

Primary sources: [hooks page](https://developers.openai.com/codex/hooks) and `codex-cli 0.169.0`.

- Codex has no `Skill` tool and no skill-load event; the model loads a skill by reading its `SKILL.md`. PreToolUse and PostToolUse carry `tool_input` (`tool_input.command` for shell, the arguments for other function tools), so the gate treats a call whose input contains `SKILL.md` as the load: it allows that call and clears the mark. Run with `--codex`, which turns this rule on.
- Codex's PreToolUse and PostToolUse documentation lists no `agent_id`, and subagent hooks report the parent's `session_id`. A mark made at SubagentStart could not be matched to the subagent's tool calls and would block the parent instead. Codex therefore gates SessionStart only; its subagents keep the reminder.
- The docs call tool hooks "a useful guardrail, not a complete enforcement boundary": a `SKILL.md` mention inside an unrelated command also clears the mark, and hosted tools do not reach the hooks.

## One doctrine hook (2026-12-01)

Luca, Q433: "design it exactly like ponytail, only that the questions are our principles?"; "yes, so extend the hooks that we already have? do we have duplication between the hooks? please apply our principles on our hooks to figure out the correct structure"; Q450: "ok". [Ponytail](https://github.com/DietrichGebert/ponytail) injects its ruleset at SessionStart (startup, resume, clear, compact) and SubagentStart, nothing per prompt, no Stop hook.

- `load-skills.sh` and `skill-gate.sh` read the same events and shared the record of loaded skills, so they are one script, `hooks/doctrine.sh`, wired once per event by `install.sh`.
- Every text it emits is extracted from AGENTS, never written in the hook: the skill rule ("Before acting, ..."), which is also the gate's refusal, and the ladder ("Before you act, ...": one question per principle, then a line naming what was not checked). `--check` fails when either is missing or an emitted line is not in AGENTS.
- SessionStart (startup, resume, clear, compact) and SubagentStart inject the rule and the ladder and mark the gate; `clear` now marks too. UserPromptSubmit injects the rule and the `Loaded: ... Not loaded: ...` line.
- Deliberate departures from ponytail: the ladder is not repeated per prompt, where only the skill rule and the names line come back; the skill gate stays, since a reminder alone was ignored (DEV-624).
- Unknown: whether Codex fires SubagentStart and SessionStart with source `clear`; the wiring is the same for both clients, so it takes effect wherever Codex does.
