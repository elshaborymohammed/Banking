#!/bin/sh
# Runs the LikeC4 CLI (pinned version) with Node if available, else Deno.
#   tools/likec4.sh lsp --stdio     language server for IntelliJ (LSP4IJ)
#   tools/likec4.sh start           live diagram preview in the browser
#   tools/likec4.sh validate        check the model
VERSION=1.61.1
DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DIR" || exit 1
if command -v npx >/dev/null 2>&1; then
  exec npx -y "likec4@$VERSION" "$@"
fi
DENO="$(command -v deno || echo /opt/homebrew/bin/deno)"
exec "$DENO" run -A "npm:likec4@$VERSION" "$@"
