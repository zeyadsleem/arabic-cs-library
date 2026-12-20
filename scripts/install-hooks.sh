#!/usr/bin/env bash
# Put the tracked hooks in place for this clone and make sure git will actually run them.
set -euo pipefail
repo=$(git rev-parse --show-toplevel)
git -C "$repo" config core.hooksPath .git/hooks
for hook in "$repo"/scripts/git-hooks/*; do
  name=$(basename "$hook")
  cp "$hook" "$repo/.git/hooks/$name"
  chmod +x "$repo/.git/hooks/$name"
  echo "installed $name"
done
echo "core.hooksPath=$(git -C "$repo" config core.hooksPath)"
