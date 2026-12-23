#!/usr/bin/env bash
# Link every skill folder under skills/ (any depth) into each agent's flat
# skills directory. Safe to rerun. Works with the bash that ships on macOS.
set -euo pipefail

usage() {
  cat <<'EOF'
Usage: ./install.sh [--dry-run] [--uninstall]

Symlinks each folder that holds a SKILL.md into:
  ~/.claude/skills          Claude Code
  ~/.agents/skills          Codex
  ~/.gemini/config/skills   Google Antigravity

An agent is skipped when its home folder (~/.claude, ~/.codex, ~/.gemini)
does not exist. Links this script made in ~/.codex/skills, Codex's old
folder, are removed. Existing files, folders and links that point elsewhere are
never overwritten; they are reported and skipped.

  -n, --dry-run    print what would change, change nothing
  -u, --uninstall  remove only the links that point into this repo
  -h, --help       show this help
EOF
}

dry=0
mode=install
for arg in "$@"; do
  case "$arg" in
    -n | --dry-run) dry=1 ;;
    -u | --uninstall) mode=uninstall ;;
    -h | --help) usage; exit 0 ;;
    *) echo "unknown option: $arg" >&2; usage >&2; exit 2 ;;
  esac
done

# Split lists on newlines only, so paths may hold spaces.
IFS='
'

repo=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)
src="$repo/skills"

# agent home : skills dir
agents="$HOME/.claude:$HOME/.claude/skills
$HOME/.codex:$HOME/.agents/skills
$HOME/.gemini:$HOME/.gemini/config/skills"

# The folder an earlier version linked into for Codex. Our links there are
# removed, unless it is now the same folder as the new one.
retired="$HOME/.codex/skills"

run() {
  if [ "$dry" = 1 ]; then
    printf '  would run:'; printf ' %s' "$@"; echo
  else
    "$@"
  fi
}

skills=$(find "$src" -name SKILL.md -type f -exec dirname {} \; | sort)

dupes=$(printf "%s\n" "$skills" | while read -r d; do basename "$d"; done | sort | uniq -d)
if [ -n "$dupes" ]; then
  echo "error: skill names must be unique across groups; duplicated:" >&2
  printf '%s\n' "$dupes" | sed 's/^/  /' >&2
  exit 1
fi

# True when a link's target is inside this repo's skills folder.
ours() { case "$(readlink "$1")" in "$src"/*) return 0 ;; *) return 1 ;; esac; }

# Remove our links from a folder: "all" of them, or only "dead" ones (moved or
# deleted skills). Everything else in the folder is left alone.
remove_links() {
  for link in "$1"/*; do
    if [ -L "$link" ] && ours "$link" && { [ "$2" = all ] || [ ! -e "$link" ]; }; then
      echo "  remove $(basename "$link")"
      run rm "$link"
    fi
  done
}

warned=0
while IFS=: read -r home dir; do
  if [ ! -d "$home" ]; then
    echo "skip $dir (no $home)"
    continue
  fi
  echo "$dir"

  if [ "$mode" = uninstall ]; then remove_links "$dir" all; else remove_links "$dir" dead; fi
  [ "$mode" = uninstall ] && continue

  [ -d "$dir" ] || run mkdir -p "$dir"
  for skill in $skills; do
    name=$(basename "$skill")
    link="$dir/$name"
    if [ -L "$link" ]; then
      [ "$(readlink "$link")" = "$skill" ] && continue
      if ours "$link"; then
        echo "  relink $name"
        run rm "$link"
        run ln -s "$skill" "$link"
        continue
      fi
      echo "  warning: $link links elsewhere; skipped" >&2
      warned=1
    elif [ -e "$link" ]; then
      echo "  warning: $link already exists; skipped" >&2
      warned=1
    else
      echo "  link $name"
      run ln -s "$skill" "$link"
    fi
  done
done <<EOF
$agents
EOF

if [ -d "$retired" ] && ! [ "$retired" -ef "$HOME/.agents/skills" ]; then
  echo "$retired (old folder)"
  remove_links "$retired" all
fi

if [ "$warned" = 1 ]; then
  echo "Some skills were skipped; move the existing entries aside and rerun." >&2
fi
