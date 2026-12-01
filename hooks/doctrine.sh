#!/bin/sh
# Hook for Claude Code and Codex on every event it is wired to (docs/adr/0009). Each text it emits is extracted from
# AGENTS.md: the skill rule ("Before acting, ...") and the ladder ("Before you act, ...").
# SessionStart and SubagentStart: the rule and the ladder. UserPromptSubmit: the rule and one line,
# "Loaded: ... Not loaded: ...", of the skills loaded since the last mark against the skills installed next to hooks/.
# Skill gate: SessionStart and SubagentStart mark the session or agent "skills pending"; while marked, PreToolUse denies
# every tool except a skill load, with the rule as its reason; the load clears the mark. Claude Code loads through the
# Skill tool. With --codex, a tool whose input contains SKILL.md is the load, and SubagentStart marks nothing (Codex's
# tool hooks carry no agent_id). A mark is a file under a per-user temp folder, keyed by session_id and agent_id.
# `sh doctrine.sh --check`.
h=$(dirname "$0")
a=$h/../AGENTS.md
d=${TMPDIR:-/tmp}/agent-harness-skill-gate-$(id -u)
rule=$(grep -o 'Before acting, [^.]*\. A skill [^.]*\.' "$a")
ladder=$(grep '^\*\*Before you act\*\*' "$a" | sed 's/\*\*//g')
if [ "${1:-}" = --check ]; then
  export TMPDIR=$(mktemp -d) || exit 1
  trap 'rm -rf "$TMPDIR"' EXIT
  mkdir -p "$TMPDIR/h/hooks" "$TMPDIR/h/skills/engineering" "$TMPDIR/h/skills/tdd" "$TMPDIR/h/skills/writing" "$TMPDIR/h/skills/stray"
  touch "$TMPDIR/h/skills/engineering/SKILL.md" "$TMPDIR/h/skills/tdd/SKILL.md" "$TMPDIR/h/skills/writing/SKILL.md"
  cp "$0" "$TMPDIR/h/hooks/doctrine.sh"; cp "$a" "$TMPDIR/h/AGENTS.md"
  me=$TMPDIR/h/hooks/doctrine.sh
  fail() { echo "FAIL: $1"; exit 1; }
  [ -n "$rule" ] && [ -n "$ladder" ] || fail "rule or ladder missing from AGENTS.md"
  run() { printf '%s' "$1" | sh "$me"; }
  cx() { printf '%s' "$1" | sh "$me" --codex; }
  ctx() { jq -r --arg e "$1" 'select(.hookSpecificOutput.hookEventName == $e) | .hookSpecificOutput.additionalContext'; }
  # Every emitted line but the names line is a verbatim extract of AGENTS (emphasis stripped).
  sed 's/\*\*//g' "$a" > "$TMPDIR/plain"
  verbatim() { printf '%s\n' "$1" | grep -v '^Loaded: ' | while IFS= read -r l; do grep -qF -- "$l" "$TMPDIR/plain" || { echo "$l"; break; }; done; }
  for src in startup resume clear compact; do
    c=$(run '{"session_id":"x","hook_event_name":"SessionStart","source":"'$src'"}' | ctx SessionStart)
    [ "$c" = "$rule
$ladder" ] || fail "SessionStart $src: rule and ladder"
  done
  for e in SubagentStart UserPromptSubmit; do
    c=$(run '{"session_id":"x","hook_event_name":"'$e'"}' | ctx $e)
    case $c in "Before acting, "*) ;; *) fail "$e: rule";; esac
    [ -z "$(verbatim "$c")" ] || fail "$e: not in AGENTS: $(verbatim "$c")"
  done
  case $ladder in "Before you act, answer in order: "*"you did not check.") ;; *) fail "ladder text";; esac
  case $rule in *"is not followed.") ;; *) fail "rule text";; esac
  m='{"session_id":"s1","hook_event_name":"SessionStart","source":"startup"}'
  bash='{"session_id":"s1","hook_event_name":"PreToolUse","tool_name":"Bash"}'
  skill='{"session_id":"s1","hook_event_name":"PreToolUse","tool_name":"Skill","tool_input":{"skill":"tdd"}}'
  done_='{"session_id":"s1","hook_event_name":"PostToolUse","tool_name":"Skill"}'
  denied() { run "$1" | jq -e '.hookSpecificOutput | .hookEventName == "PreToolUse" and .permissionDecision == "deny" and .permissionDecisionReason == $r' --arg r "$rule" >/dev/null; }
  nm() { run '{"session_id":"s1","hook_event_name":"UserPromptSubmit"}' | ctx UserPromptSubmit | tail -n 1; }
  [ -z "$(run "$bash")" ] || fail "Bash allowed before any mark"
  run "$m" >/dev/null
  denied "$bash" || fail "Bash after SessionStart"
  [ -z "$(run "$skill")" ] || fail "Skill denied while pending"
  [ -z "$(run '{"session_id":"s2","hook_event_name":"PreToolUse","tool_name":"Bash"}')" ] || fail "mark leaked to another session"
  run '{"session_id":"s1","hook_event_name":"PostToolUse","tool_name":"Bash"}' >/dev/null
  denied "$bash" || fail "a tool other than Skill cleared the mark"
  run "$done_" >/dev/null
  [ -z "$(run "$bash")" ] || fail "Bash after Skill"
  [ "$(nm)" = "Loaded: tdd. Not loaded: engineering, writing." ] || fail "names after a Skill load: $(nm)"
  run '{"session_id":"s1","hook_event_name":"PreToolUse","tool_name":"Skill","tool_input":{"skill":"/engineering"}}' >/dev/null
  run "$skill" >/dev/null
  [ "$(nm)" = "Loaded: tdd, engineering. Not loaded: writing." ] || fail "names after a second load: $(nm)"
  run '{"session_id":"s1","hook_event_name":"SessionStart","source":"compact"}' >/dev/null
  [ "$(nm)" = "Loaded: none. Not loaded: engineering, tdd, writing." ] || fail "names after a re-mark: $(nm)"
  run "$done_" >/dev/null
  run '{"session_id":"s1","hook_event_name":"SessionStart","source":"clear"}' >/dev/null
  denied "$bash" || fail "Bash after SessionStart clear"
  run "$done_" >/dev/null
  run '{"session_id":"s1","hook_event_name":"SubagentStart","agent_id":"a1","agent_type":"Explore"}' | ctx SubagentStart | grep -qF "$ladder" || fail "SubagentStart: ladder"
  denied '{"session_id":"s1","hook_event_name":"PreToolUse","tool_name":"Read","agent_id":"a1"}' || fail "subagent tool after SubagentStart"
  [ -z "$(run "$bash")" ] || fail "subagent mark blocked the main session"
  run '{"session_id":"s1","hook_event_name":"PostToolUse","tool_name":"Skill","agent_id":"a1"}' >/dev/null
  [ -z "$(run '{"session_id":"s1","hook_event_name":"PreToolUse","tool_name":"Read","agent_id":"a1"}')" ] || fail "subagent tool after Skill"
  cm='{"session_id":"c1","hook_event_name":"SessionStart","source":"resume"}'
  cb='{"session_id":"c1","hook_event_name":"PreToolUse","tool_name":"Bash","tool_input":{"command":"ls"}}'
  cs='{"session_id":"c1","hook_event_name":"PreToolUse","tool_name":"Bash","tool_input":{"command":"cat /w/skills/engineering/SKILL.md"}}'
  [ -z "$(cx "$cb")" ] || fail "codex: Bash allowed before any mark"
  cx '{"session_id":"c1","hook_event_name":"SubagentStart"}' | ctx SubagentStart | grep -qF "$ladder" || fail "codex: SubagentStart ladder"
  [ -z "$(cx "$cb")" ] || fail "codex: SubagentStart marked"
  cx "$cm" | ctx SessionStart | grep -qF "$ladder" || fail "codex: SessionStart ladder"
  cx "$cb" | jq -e '.hookSpecificOutput.permissionDecision == "deny"' >/dev/null || fail "codex: Bash after SessionStart"
  [ -z "$(cx "$cs")" ] || fail "codex: SKILL.md read denied while pending"
  [ -z "$(cx "$cb")" ] || fail "codex: Bash after the SKILL.md read"
  cx "$cm" >/dev/null
  cx '{"session_id":"c1","hook_event_name":"PostToolUse","tool_name":"Read","tool_input":{"path":"/w/skills/tdd/SKILL.md"}}' >/dev/null
  [ -z "$(cx "$cb")" ] || fail "codex: PostToolUse on SKILL.md did not clear"
  [ "$(cx '{"session_id":"c1","hook_event_name":"UserPromptSubmit"}' | ctx UserPromptSubmit | tail -n 1)" = "Loaded: tdd. Not loaded: engineering, writing." ] || fail "codex: names after a SKILL.md read"
  cx "$cm" >/dev/null
  [ -z "$(run "$cs")" ] && fail "claude: a SKILL.md path cleared the mark"
  echo ok; exit 0
fi
codex=false; [ "${1:-}" = --codex ] && codex=true
set -- $(jq -r --argjson c "$codex" '[.hook_event_name // "UserPromptSubmit", .tool_name // "-", .session_id // "-", .agent_id // "main", ($c and ((.tool_input // "" | tostring) | contains("SKILL.md")) | tostring), (.tool_name == "Skill" | tostring),
  (if $c then ((.tool_input // "" | tostring | capture("skills/(?<n>[^/\"\\\\]+)/SKILL\\.md").n)? // "-") else ((.tool_input.skill? // "-") | tostring | ltrimstr("/")) end)] | map(gsub("[^A-Za-z0-9_-]"; "_")) | .[]')
[ $# -eq 7 ] || exit 0
mark=$d/$3.$4
say() { jq -nc --arg e "$1" --arg c "$2" '{hookSpecificOutput: {hookEventName: $e, additionalContext: $c}}'; }
record() { [ "$1" = - ] || { mkdir -p "$d" && chmod 700 "$d" && echo "$1" >> "$mark.loaded"; }; }
names() {
  loaded=$(awk '!seen[$0]++' "$mark.loaded" 2>/dev/null)
  no=
  for s in "$h"/../skills/*/; do
    [ -e "$s/SKILL.md" ] || continue
    n=$(basename "$s")
    case "
$loaded
" in *"
$n
"*) ;; *) no="$no, $n";; esac
  done
  yes=$(printf '%s' "$loaded" | paste -sd, - | sed 's/,/, /g')
  echo "Loaded: ${yes:-none}. Not loaded: $(printf '%s' "$no" | cut -c3-)."
}
load=false; { [ "$5" = true ] || [ "$6" = true ]; } && load=true
case $1 in
  SessionStart|SubagentStart)
    if [ "$1" = SessionStart ] || ! $codex; then mkdir -p "$d" && chmod 700 "$d" && : > "$mark" && : > "$mark.loaded"; fi
    say "$1" "$rule
$ladder";;
  UserPromptSubmit) say "$1" "$rule
$(names)";;
  PreToolUse) if $load; then
      record "$7"
      [ "$5" != true ] || rm -f "$mark"
    elif [ -e "$mark" ]; then jq -nc --arg r "$rule" '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: $r}}'; fi;;
  PostToolUse) ! $load || { rm -f "$mark"; record "$7"; };;
esac
exit 0
