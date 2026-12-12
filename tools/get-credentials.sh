#!/usr/bin/env bash
# Build credentials.json for tools/yt.py from the vault, without printing any secret.
# Usage: tools/get-credentials.sh [output-path]
set -euo pipefail
out="${1:-$HOME/.config/arabic-cs-library/credentials.json}"
mkdir -p "$(dirname "$out")"

TOKEN_NAME="YouTube uploader (Arabic CS Library) - refresh token"
SECRET_NAME="YouTube uploader (Arabic CS Library) - client secret"

tok_path=$(tools vault write-file --name "$TOKEN_NAME" --key password --return-channel none --json | jq -r '.path')
sec_path=$(tools vault write-file --name "$SECRET_NAME" --key password --return-channel none --json | jq -r '.path')
cli_path=$(tools vault write-file --name "$TOKEN_NAME" --key username --return-channel none --json | jq -r '.path')

python3 - "$tok_path" "$sec_path" "$cli_path" "$out" <<'PY'
import json, sys
tok, sec, cli, out = sys.argv[1:5]
read = lambda p: open(p).read().strip()
json.dump({
    "client_id": read(cli),
    "client_secret": read(sec),
    "refresh_token": read(tok),
}, open(out, "w"), indent=2)
PY
chmod 600 "$out"
echo "wrote $out"
