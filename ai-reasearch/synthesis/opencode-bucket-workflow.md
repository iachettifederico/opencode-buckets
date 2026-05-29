# OpenCode Bucket Workflow

An OpenCode bucket should be a named operating context with its own config, tools, credentials, data directory, and workflow affordances.

## Bucket Layers

### 1. Runtime Layer

Use a wrapper script, Nix shell, direnv setup, container, or separate user to set the active bucket context.

Recommended variables:

- `OPENCODE_CONFIG`: bucket-specific config file.
- `OPENCODE_CONFIG_DIR`: bucket-specific directory for agents, commands, skills, tools, plugins, and themes.
- `XDG_DATA_HOME`: bucket-specific auth and data root.
- `EMACS_SOCKET_NAME`: bucket-specific editor bridge socket when Emacs integration is used.
- Bucket-specific env files for provider keys, MCP credentials, and service endpoints.

Why `XDG_DATA_HOME` matters:

- OpenCode stores provider auth under its data directory.
- MCP OAuth tokens are also stored under OpenCode data.
- Without a bucket-specific data root, auth state can leak across contexts even when config files are separate.

### 2. Config Layer

Use a separate config directory per bucket, for example:

```text
~/.config/opencode/buckets/work/
  opencode.jsonc
  agents/
  commands/
  skills/
  tools/
  plugins/
```

New examples should prefer plural OpenCode directories: `agents`, `commands`, `skills`, `tools`, and `plugins`.

Config should define:

- Enabled or disabled providers.
- MCP servers that are safe for this bucket.
- Permissions for bash, edit, read, external directories, MCP tools, custom tools, skills, and subagents.
- Bucket-specific agents and commands.
- Optional plugins only after review.

### 3. Permission Layer

Use `permission` as the primary OpenCode safety mechanism.

Recommended defaults:

- Deny or ask before external directory reads.
- Deny unrelated MCP tool prefixes.
- Deny broad editor eval tools.
- Ask before package installs, network side effects, deploys, git pushes, PR creation, or secret-adjacent commands.
- Allow narrow wrappers for repeated safe actions.

Do not rely on permissions alone when a tool should not exist in the bucket. The safest pattern is not loading unrelated MCP servers or credentials in the first place.

### 4. Workflow Layer

Use commands and skills to make repeated work explicit.

Useful bucket commands:

- `/bucket-check`: inspect active config, data directory, env, and obvious mismatch risks.
- `/sync-bucket-docs`: compare root docs for terminology and example drift.
- `/review-isolation`: review whether config, MCP, env, auth, and external-directory rules match the bucket intent.
- `/nix-bucket-check`: inspect Nix and direnv examples for correctness.
- `/emacs-bridge-check`: verify editor bridge examples use allowlisted wrappers.

Useful bucket skills:

- Bucket setup checklist.
- OpenCode config review.
- Docs consistency review.
- Safe MCP integration.
- Safe editor integration.
- Research-plan-implement workflow.

Naming convention:

- Use `/bucket-check` for the user-facing command.
- Use `bucket-audit` for the reusable skill or internal review procedure that command may invoke.

### 5. Artifact Layer

Persist important outputs when they will be reused:

- Research summaries.
- Plans.
- Config audits.
- Risk reports.
- Open questions.
- Final summaries.

This keeps long context out of the main session and makes handoffs easier.

## Bucket Strength Levels

### Convenience Bucket

Separate OpenCode config and env files, same OS user.

Best for reducing accidental context/tool mixing.

Not sufficient for strong secret isolation.

### Practical Boundary Bucket

Separate config, config dir, env files, `XDG_DATA_HOME`, provider selection, MCP selection, and permissions.

Best default for personal/work/client separation on one machine.

Still not a hard OS security boundary.

### Strong Boundary Bucket

Separate Linux user, container, VM, or remote dev environment plus bucket-specific OpenCode config.

Use this for high-sensitivity work, client credentials, or contexts where cross-access must be technically prevented.
