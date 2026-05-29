# Executive Summary

The reference material points to a clear direction: OpenCode buckets should be treated as small, auditable context-and-permission kits, not as magic autonomy containers.

The strongest shared patterns across OpenCode, Claude Code, Codex, Will Clark's public repos, and context-engineering sources are:

- Own the prompt and context files. Keep rules, skills, commands, wrappers, and examples in versioned files that can be reviewed and diffed.
- Keep always-loaded instructions short. Put stable constraints in `AGENTS.md`; put detailed procedures in skills and commands.
- Use progressive disclosure. Skills should load only when relevant and should keep long references outside the main `SKILL.md`.
- Use subagents for bounded, noisy, or parallel work. Research, docs lookup, consistency review, and security review are good subagent tasks.
- Use permissions, wrappers, and environment separation for safety. Prose instructions are not a boundary.
- Make verification explicit. Every implementation workflow should say how to check success.
- Keep humans in the loop before risky work. Edits, external side effects, credential access, PR creation, deployment, and continuous loops need gates.

## Recommended Direction

For this repository, the next useful step is to evolve the documentation so it clearly describes reusable OpenCode-native building blocks. Actually adding a real `.opencode/` implementation should remain a separate decision, because this repository is currently documentation-only.

Recommended building blocks to document:

- Bucket wrapper patterns that set `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, `XDG_DATA_HOME`, bucket env files, and optional `EMACS_SOCKET_NAME`.
- Permission-first config examples using `permission`, not deprecated `tools` booleans.
- Example agents for docs review, bucket auditing, security-boundary review, and Nix/env review.
- Example commands such as `/bucket-check`, `/sync-bucket-docs`, `/review-isolation`, and `/emacs-bridge-check`.
- Example skills for bucket setup, docs consistency, OpenCode config review, and safe editor integration.

## Key Cautions

- OpenCode config separation is not hard security isolation. Separate Linux users, containers, or VMs are still needed for strong boundaries.
- Do not load the wrong MCP server and rely on the model not to use it. Do not load it in that bucket at all.
- Treat marketplace skills, plugins, and prompts like software supply-chain inputs.
- Avoid unbounded Ralph-style loops by default. If used, require explicit stop conditions, cost caps, fresh context, logs, and verification.
- Avoid broad editor or shell access. Prefer allowlisted wrapper tools.

## Practical Outcome

The repository should explain buckets as a layered system:

1. Runtime isolation: wrapper scripts, Nix shells, env files, and `XDG_DATA_HOME`.
2. OpenCode configuration: `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, providers, MCP, permissions, agents, commands, skills, and plugins.
3. Workflow artifacts: research notes, plans, checklists, and final summaries.
4. Human gates: explicit approvals before risky operations.
5. Verification: commands, docs checks, and review agents.
