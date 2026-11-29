#!/usr/bin/env bash
# One-time container setup, baked into prebuilds. Content-dependent work
# (dependency install, Chromium) lives in update-content.sh.
set -euo pipefail

# The container image must provide a source-built Vite+ CLI.
if ! command -v vp >/dev/null; then
  printf '%s\n' 'Provision a source-built vp on PATH before setup.' >&2
  exit 1
fi

# First-run terminal notice, rendered by the devcontainers base image.
sudo mkdir -p /usr/local/etc/vscode-dev-containers
sudo tee /usr/local/etc/vscode-dev-containers/first-run-notice.txt >/dev/null <<'EOF'
T3 Code devcontainer

  vp run dev            start server + web, then open the pairing URL it
                        prints (the bare forwarded port will not authenticate)

Details: docs/operations/01_devcontainer.md
EOF
