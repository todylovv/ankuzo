#!/bin/sh
# Publish the latest snapshots committed to main by the scheduled GitHub
# Actions workflow into the directory mounted into the static site container.
#
# The updater image needs provider credentials; this script deliberately does
# not. It only copies snapshots that the CI already validated as "available".
# Writing into the existing file descriptors preserves the bind-mount inodes.
set -eu

REPO=${REPO:-/opt/ankuzo}
DATA=${DATA:-/opt/ankuzo-data}
REMOTE=${REMOTE:-origin}
BRANCH=${BRANCH:-main}

[ -d "$REPO/.git" ] || { echo "repository $REPO is missing" >&2; exit 1; }
[ -d "$DATA" ] || { echo "data directory $DATA is missing" >&2; exit 1; }

git -C "$REPO" fetch --quiet "$REMOTE" "$BRANCH"
REV=$(git -C "$REPO" rev-parse FETCH_HEAD)

for name in steam faceit discord psn; do
  tmp=$(mktemp)
  if git -C "$REPO" show "$REV:public/data/$name.json" > "$tmp" 2>/dev/null \
    && python3 -c 'import json,sys; d=json.load(open(sys.argv[1], encoding="utf-8")); assert d.get("status") == "available"' "$tmp" 2>/dev/null; then
    if ! cmp -s "$tmp" "$DATA/$name.json"; then
      cat "$tmp" > "$DATA/$name.json"
      echo "synced $name.json"
    fi
  else
    echo "skipped $name.json: remote snapshot is not available JSON" >&2
  fi
  rm -f "$tmp"
done
