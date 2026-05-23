# AGENTS.md

- This repo is documentation only; there is no package manifest, build system, or automated test suite here.
- The root Markdown files are the source of truth: `opencode-tool-buckets.md`, `opencode-nix-buckets.md`, and `opencode-emacs-bridge.md`.
- These docs overlap on the same setup ideas; if you change one, check the others for matching examples and terminology.
- Keep the bucket examples aligned for `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, `XDG_DATA_HOME`, `EMACS_SOCKET_NAME`, env files, and wrapper scripts.
- Treat shell and Nix snippets as examples unless you add repo files that make them real.
- Prefer explicit allowlisted wrappers over arbitrary `emacsclient --eval` access.
