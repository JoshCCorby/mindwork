#!/bin/sh
# Install only this checkout's journal review skill. Leave other skills alone.
set -eu
source_dir="$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)/skills/mindwork-review"
folder="$HOME/.claude/skills"
target="$folder/mindwork-review"
case "${1:-}" in
  --help|-h) echo "Usage: ./install.sh [--uninstall]"; exit 0 ;;
  --uninstall|-u)
    if [ -L "$target" ] && [ "$(readlink "$target")" = "$source_dir" ]; then
      unlink "$target"
      echo "Removed $target"
    else
      echo "No link from this checkout to remove."
    fi
    exit 0 ;;
  '') ;;
  *) echo "Use ./install.sh --help" >&2; exit 1 ;;
esac
echo "This legacy installer links only the optional journal review."
echo 'For the full plugin, run claude --plugin-dir "$PWD" from the repository root.'
test -f "$source_dir/SKILL.md"
mkdir -p "$folder"
if [ -L "$target" ] && [ "$(readlink "$target")" = "$source_dir" ]; then
  echo "Already installed."
elif [ -e "$target" ] || [ -L "$target" ]; then
  echo "Existing $target left untouched." >&2
  exit 1
else
  ln -s "$source_dir" "$target"
  echo "Linked $target. Restart Claude Code to load mindwork-review."
fi
