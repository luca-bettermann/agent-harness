#!/bin/sh
# Hook for Claude Code and Codex on prompt submit, subagent start, and session start after compaction or resume:
# repeats the skill-loading rule from AGENTS, its one home. On prompt submit it ends with one line of skill names,
# "Loaded: ... Not loaded: ...", which skill-gate.sh owns. `sh load-skills.sh --check`.
h=$(dirname "$0")
a=$h/../AGENTS.md
if [ "${1:-}" = --check ]; then
  for e in SubagentStart UserPromptSubmit SessionStart; do
    printf '{"hook_event_name":"%s"}' "$e" | sh "$0" | jq -e --arg e "$e" '.hookSpecificOutput | .hookEventName == $e and (.additionalContext | startswith("Before acting"))' >/dev/null || { echo "FAIL: $e"; exit 1; }
  done
  export TMPDIR=$(mktemp -d) || exit 1
  trap 'rm -rf "$TMPDIR"' EXIT
  mkdir -p "$TMPDIR/h/hooks" "$TMPDIR/h/skills/tdd" "$TMPDIR/h/skills/writing"
  touch "$TMPDIR/h/skills/tdd/SKILL.md" "$TMPDIR/h/skills/writing/SKILL.md"
  cp "$0" "$h/skill-gate.sh" "$TMPDIR/h/hooks/"; cp "$h/../AGENTS.md" "$TMPDIR/h/"
  g=$TMPDIR/h/hooks
  printf '{"session_id":"s","hook_event_name":"SessionStart","source":"startup"}' | sh "$g/skill-gate.sh"
  printf '{"session_id":"s","hook_event_name":"PostToolUse","tool_name":"Skill","tool_input":{"skill":"tdd"}}' | sh "$g/skill-gate.sh"
  printf '{"session_id":"s","hook_event_name":"UserPromptSubmit"}' | sh "$g/load-skills.sh" | jq -e '.hookSpecificOutput.additionalContext | endswith("\nLoaded: tdd. Not loaded: writing.")' >/dev/null || { echo "FAIL: loaded line"; exit 1; }
  printf '{"session_id":"s","hook_event_name":"SubagentStart"}' | sh "$g/load-skills.sh" | jq -e '.hookSpecificOutput.additionalContext | contains("Loaded:") | not' >/dev/null || { echo "FAIL: line outside prompt submit"; exit 1; }
  echo ok; exit 0
fi
in=$(cat)
r="$(grep -o 'Before acting, [^.]*\.' "$a") A skill that is not loaded is not followed."
printf '%s' "$in" | jq -c --arg r "$r" --arg n "$(printf '%s' "$in" | sh "$h/skill-gate.sh" --names)" '(.hook_event_name // "UserPromptSubmit") as $e | {hookSpecificOutput: {hookEventName: $e, additionalContext: ($r + (if $e == "UserPromptSubmit" then "\n" + $n else "" end))}}'
