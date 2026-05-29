# Proposed Repository Changes

This file lists proposed changes for the existing root documentation. It is not an implementation patch.

## `opencode-tool-buckets.md`

Recommended updates:

- Replace deprecated `tools` examples with `permission` examples.
- Add a short section explaining OpenCode auth and MCP OAuth token storage under `XDG_DATA_HOME`.
- Clarify that not loading the wrong MCP server is stronger than loading it and denying usage.
- Add example `permission` rules for MCP tool prefixes and external directories.
- Add a short example of bucket-specific `OPENCODE_CONFIG_DIR` with plural OpenCode directories.
- Add optional commands/skills/agents as a next-level bucket pattern.

## `opencode-nix-buckets.md`

Recommended updates:

- Keep the Nix wrapper approach as the practical default.
- Add or emphasize `XDG_DATA_HOME` as part of the bucket shell.
- Mention `OPENCODE_TUI_CONFIG` only if bucket-specific TUI settings are relevant.
- Add a warning that Nix shells improve reproducibility and accidental-mix protection but are not hard isolation.
- Add an optional audit checklist for Nix shell variables and env-file handling.

## `opencode-emacs-bridge.md`

Recommended updates:

- Keep the explicit preference for allowlisted wrappers over arbitrary `emacsclient --eval`.
- Add an example OpenCode custom tool wrapper path using plural `.opencode/tools`.
- Add matching `permission` examples that allow only named editor wrapper tools.
- Mention bucket-specific `EMACS_SOCKET_NAME` as part of the same boundary pattern as `OPENCODE_CONFIG_DIR` and `XDG_DATA_HOME`.

## Cross-Doc Alignment

Terms and examples to keep aligned:

- `OPENCODE_CONFIG`
- `OPENCODE_CONFIG_DIR`
- `XDG_DATA_HOME`
- `OPENCODE_TUI_CONFIG` if introduced
- Bucket-specific env files
- Wrapper scripts
- MCP server loading versus MCP permission denial
- `permission` instead of deprecated `tools`
- Plural `.opencode/` directories
- Strong isolation via separate users, containers, or VMs

## Possible New Docs

Consider adding one or more of these later:

- `opencode-agent-workflows.md`: agents, skills, commands, and subagents for this repo.
- `opencode-bucket-checklist.md`: practical audit checklist.
- `.opencode/` examples: only if the repo wants real executable OpenCode customization rather than documentation examples.

## Suggested OpenCode Components

Potential commands:

- `/bucket-check`
- `/sync-bucket-docs`
- `/review-isolation`
- `/nix-bucket-check`
- `/emacs-bridge-check`

Potential skills:

- `bucket-setup`
- `bucket-audit`
- `opencode-config-review`
- `docs-consistency-review`
- `safe-emacs-bridge`

Potential agents:

- `docs-consistency-reviewer`
- `bucket-auditor`
- `nix-bucket-reviewer`
- `security-boundary-reviewer`
