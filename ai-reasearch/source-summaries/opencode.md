# OpenCode Harness References Summary

## Sources Reviewed

- Local references: `will-clark-video-discussion/references.md`, plus root docs `opencode-tool-buckets.md`, `opencode-nix-buckets.md`, and `opencode-emacs-bridge.md`.
- Official OpenCode docs: Intro, Config, Rules/`AGENTS.md`, Agents, Skills, Commands, Permissions, Tools, Custom Tools, MCP servers, Plugins, CLI, GitHub integration, Ecosystem.
- Official machine-readable schema: `https://opencode.ai/config.json`.
- Official repo examples: `anomalyco/opencode` `AGENTS.md`, `.opencode` directory listings, `.opencode/opencode.jsonc`, `.opencode/tui.json`, and example agent/command/plugin/skill/tool directories from GitHub API/raw URLs.
- Community discovery: OpenCode Ecosystem page and Awesome OpenCode repository page.

## Key Mechanisms

- Config files are JSON/JSONC and merge by precedence: remote `.well-known/opencode`, global `~/.config/opencode/opencode.json`, `OPENCODE_CONFIG`, project `opencode.json`, `.opencode` directories, `OPENCODE_CONFIG_CONTENT`, then managed/admin config.
- `OPENCODE_CONFIG_DIR` points OpenCode at an alternate directory for agents, commands, plugins, skills, tools, and themes. Docs now prefer plural subdirectories, but singular names still work.
- TUI config is separate: `tui.json` or `OPENCODE_TUI_CONFIG`.
- Rules are loaded from project `AGENTS.md`, global `~/.config/opencode/AGENTS.md`, and Claude fallbacks unless disabled. Extra instruction files and globs can be declared with `instructions`.
- Permissions are the primary safety layer. `permission` supports `allow`, `ask`, and `deny`, global wildcards, per-tool rules, per-agent overrides, and granular patterns for bash, file paths, subagents, skills, MCP/custom tools, and external directories.
- Defaults are permissive, with notable guards: external directories and doom-loop recovery ask by default; `.env` reads are denied except examples.
- Agents can be primary or subagents. Built-ins include `build`, `plan`, `general`, `explore`, `scout`, plus hidden system agents. Markdown agents support frontmatter for prompt, model, mode, steps, color, and permissions.
- Skills are lazy-loaded `SKILL.md` bundles discovered under project/global `.opencode/skills`, `.claude/skills`, and `.agents/skills`. Skill names are validated and can be allowed/asked/denied globally or per agent.
- Commands are reusable slash prompts from config or markdown files. They support `$ARGUMENTS`, positional args, shell-output injection, file references, agent selection, model override, and `subtask` mode.
- Custom tools are JS/TS modules under `.opencode/tools` or global tools; plugin tools and file tools can wrap scripts in any language. Tool names can collide with built-ins, so unique names are safer.
- MCP servers can be local or remote, disabled/enabled per config, OAuth-authenticated, and controlled like tools. MCP tool names are prefixed by server name, making patterns like `github_work_*` practical.
- Plugins load from local project/global dirs or npm packages. Hooks can inspect or modify shell env, tool calls, permissions, sessions, compaction, TUI prompts, notifications, and custom tools.
- CLI supports `run`, `serve`, `web`, `attach`, `agent create/list`, `mcp add/list/auth/debug/logout`, `github install/run`, `session`, `stats`, `export/import`, `plugin`, `pr`, and `debug config`.

## Bucket/Config Implications

- The existing bucket pattern is directionally correct: use wrapper scripts or Nix shells to set `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, bucket-specific env files, and a bucket-specific data root.
- Stronger isolation should include `XDG_DATA_HOME` because OpenCode stores provider auth in `~/.local/share/opencode/auth.json` and MCP OAuth tokens in `~/.local/share/opencode/mcp-auth.json` by default.
- For practical buckets, prefer one config directory per bucket, for example `~/.config/opencode/buckets/personal/{opencode.jsonc,agents/,commands/,skills/,tools/,plugins/}` and the same for work.
- Do not rely only on disabling tools if the wrong MCP server is present. Best boundary: do not load the wrong MCP server in that bucket at all; use permissions as a second layer.
- Use `permission` rather than deprecated `tools` booleans in new examples. For example, deny unknown MCP/custom tools with a catch-all and allow only expected prefixes.
- Use `external_directory` rules to prevent a personal bucket from reading work paths and vice versa. This complements, but does not replace, separate users/containers/VMs.
- Use config variable substitution `{env:NAME}` and `{file:path}` for secrets, not literal tokens. Keep env files outside Git and locked down.
- Consider bucket-specific `share: "disabled"` for work/client contexts unless sharing is explicitly approved.
- Use `disabled_providers` or `enabled_providers` to keep buckets from accidentally using an unintended provider.
- Use project `opencode.json` for repo-specific instructions or agent defaults, but avoid committing secrets and avoid relying on project config to provide user-private credentials.

## Agent/Workflow Implications

- A strong developer workflow can be built from a small set of primary agents plus task-specific subagents: `plan` for read-only planning, `build` for implementation, `review/security/docs/debug` as subagents with restricted permissions.
- Use `permission.task` to restrict which subagents a primary agent can spawn. This matters for bucket safety because a permissive orchestrator can otherwise delegate to a tool-rich subagent.
- Use skills for reusable procedures that should be loaded only when relevant, such as release workflows, client-specific style, debugging playbooks, Nix bucket setup, and Emacs bridge usage.
- Use slash commands for repeated entry points: `/review`, `/triage`, `/handoff`, `/test`, `/commit`, `/docs`, `/bucket-check`, `/emacs-open`. Commands can run as subtasks to avoid polluting the main context.
- Use plugins sparingly for deterministic guardrails: block `.env` reads, inject bucket env, emit notifications, trim noisy tool output, add compaction context, or enforce shell strategy. Avoid large opaque plugin stacks in sensitive buckets.
- For Emacs integration, root docs match OpenCode’s custom-tool/plugin model: prefer allowlisted wrapper tools over arbitrary `emacsclient --eval`; bucket-specific `EMACS_SOCKET_NAME` is a good boundary.
- GitHub integration is useful for repo automation but should be bucket-aware: use per-repo workflows, minimal permissions, explicit model/agent, secrets scoped to the repository/org, and custom prompts for triage/review.
- Ecosystem ideas worth evaluating for bucket workflow: devcontainer/worktree isolation, direnv loading, notification plugins, context-pruning plugins, secret-redaction/env-guard plugins, background agents, session handoff, and config-sync tools. Treat community plugins as code execution and review before use.

## Relevance To Existing Docs

- `opencode-tool-buckets.md` should be updated from deprecated `tools` examples to `permission` examples while retaining the stronger advice to avoid loading mixed personal/work MCPs.
- `opencode-nix-buckets.md` is well aligned with official behavior: `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, `XDG_DATA_HOME`, env files, and direnv are the right practical layers. Add mention of `OPENCODE_TUI_CONFIG` if bucket-specific TUI behavior matters.
- Both bucket docs should explicitly mention OpenCode credential files under XDG data and MCP OAuth token storage, since that is the main reason `XDG_DATA_HOME` matters.
- Root examples should prefer plural `.opencode/agents`, `.opencode/commands`, and `.opencode/tools`, while noting singular names are currently backward-compatible.
- `opencode-emacs-bridge.md` is consistent with custom tools and permissions. The best next improvement is an example `.opencode/tools/emacs-open.ts` wrapper plus permission rules that allow only those named tools.
- Existing docs correctly recommend separate Linux users, containers, or VMs for strong isolation. Official OpenCode config isolation is convenience and accidental-mix protection, not a security sandbox.

## Access Failures

- No major official OpenCode docs failed to fetch.
- GitHub HTML pages are noisy and sometimes truncated through the fetcher; raw GitHub URLs and GitHub API directory listings were used where possible.
- Awesome OpenCode fetched but was truncated due size; the official Ecosystem page covered the highest-signal community items.
