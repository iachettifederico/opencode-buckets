# Agent Architecture

The research supports a small, explicit agent architecture rather than a large autonomous swarm.

## Design Principles

- Start with one capable primary agent and add specialists only when their context, permissions, tools, model, or output contract truly differs.
- Use subagents for context control, not roleplay. Good uses include noisy search, docs fetching, log review, consistency checks, and independent review.
- Keep agents narrow. Broad tool surfaces and vague mandates reduce reliability.
- Put durable behavior in files: `AGENTS.md`, agent definitions, skills, commands, and wrapper scripts.
- Make tool permissions match the agent's job.

## Suggested Agents For This Repo

### `docs-consistency-reviewer`

Purpose: check overlapping root Markdown docs for terminology drift and inconsistent examples.

Recommended permissions:

- Read allowed in repo.
- Edit denied.
- Bash limited to safe status/search/diff commands if available.

Useful checks:

- `OPENCODE_CONFIG` usage.
- `OPENCODE_CONFIG_DIR` usage.
- `XDG_DATA_HOME` usage.
- Bucket env-file terminology.
- Wrapper script examples.
- OpenCode `permission` terminology.

### `bucket-auditor`

Purpose: inspect a proposed bucket configuration for context, auth, MCP, and permission risks.

Recommended permissions:

- Read specific config paths.
- External directories ask or deny by default.
- Edit denied unless explicitly running a fix workflow.

Useful checks:

- Whether unrelated MCP servers are loaded.
- Whether provider auth can mix through shared `XDG_DATA_HOME`.
- Whether external-directory rules match the bucket.
- Whether sharing is disabled where appropriate.

### `nix-bucket-reviewer`

Purpose: review Nix, direnv, and wrapper examples for reproducibility and boundary clarity.

Recommended permissions:

- Read repo docs and Nix snippets.
- Edit denied during review.

Useful checks:

- Variables exported in the right shell scope.
- Env files kept out of Git.
- `XDG_DATA_HOME` and `OPENCODE_CONFIG_DIR` included.
- Strong-boundary limitations stated clearly.

### `security-boundary-reviewer`

Purpose: challenge claims about isolation, secrets, credentials, MCP, editor bridges, and external side effects.

Recommended permissions:

- Read allowed.
- Edit denied.
- No credential access.

Useful checks:

- No claims that config separation is hard security isolation.
- No arbitrary `emacsclient --eval` recommendation.
- No broad MCP/tool permissions without warnings.
- No unbounded automation loops.

## Skills Versus Agents

Use a skill when the same procedure can be performed by different agents.

Use an agent when the role needs distinct permissions, tools, context window, or output contract.

Example:

- Skill: `opencode-config-review`, describing how to review config.
- Agent: `bucket-auditor`, allowed to run that skill with read-only permissions.

## Commands Versus Skills

Use commands as entry points and rituals.

Use skills as reusable capability packages.

Example:

- Command: `/bucket-check personal`
- Skill loaded by command: `bucket-audit`
- Output artifact: `bucket-audit-personal.md`

## Subagent Use Policy

Use subagents for:

- Broad file search.
- Web research.
- Large transcript/source summarization.
- Independent review dimensions.
- Identifying gaps or contradictions.

Avoid subagents for:

- User discussion.
- Final synthesis without main-thread review.
- Inventing missing details.
- High-risk edits without explicit constraints.
