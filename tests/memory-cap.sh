#!/bin/sh
# Proves the launcher's memory cap (bin/claude): a stand-in agent starts a child that allocates past a small cap;
# the child is killed and the stand-in, the child's parent, keeps running. Linux with a systemd user manager only.
# Usage: sh tests/memory-cap.sh [cap, default 200M]
set -eu
here=$(cd "$(dirname "$0")/.." && pwd)
t=$(mktemp -d)
trap 'rm -rf "$t"' EXIT
mkdir "$t/real" "$t/bin"
cat > "$t/real/claude" <<'AGENT'
#!/bin/sh
echo "agent: start, cgroup $(cat /proc/self/cgroup)"
python3 -c 'b = bytearray(2 * 1024**3); b[::4096] = b"x" * len(b[::4096])' && s=0 || s=$?
echo "agent: child exit status $s"
[ "$s" -ne 0 ] || { echo "agent: child was not killed"; exit 1; }
echo "agent: still running after the child was killed"
AGENT
chmod +x "$t/real/claude"
cp "$here/bin/claude" "$t/bin/claude"
cd "$t"
out=$(AGENT_MEMORY_MAX=${1:-200M} PATH="$t/bin:$t/real:$PATH" "$t/bin/claude" 2>&1)
printf '%s\n' "$out"
printf '%s\n' "$out" | grep -q 'agent: still running after the child was killed' || { echo "FAIL"; exit 1; }
echo ok
