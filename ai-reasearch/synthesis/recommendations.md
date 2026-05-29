# Recommendations

These recommendations are balanced: they identify likely next steps without assuming every project needs the heaviest workflow.

## High-Value Changes

- Update examples to use OpenCode `permission` rules instead of deprecated `tools` booleans.
- Explicitly explain why bucket-specific `XDG_DATA_HOME` matters for OpenCode auth and MCP OAuth tokens.
- Prefer plural `.opencode/agents`, `.opencode/commands`, `.opencode/skills`, `.opencode/tools`, and `.opencode/plugins` in new examples.
- Add a short distinction between workspace context, reusable agents, skills, commands, tools, MCP, and plugins.
- Add a reusable bucket audit checklist.
- Add example permission patterns for MCP prefixes, external directories, custom tools, and skills.
- Keep the warning that config separation is not hard security isolation.

## Medium-Value Changes

- Add example OpenCode agents for docs consistency, bucket auditing, Nix review, and security-boundary review.
- Add example slash commands for repeated repository maintenance workflows.
- Add example skills for bucket setup and safe editor integration.
- Add optional artifact directories for research, plans, and audit outputs.
- Add supply-chain guidance for imported prompts, skills, plugins, and MCP servers.

## Use With Caution

- Plugins: useful for deterministic guardrails, but they are code execution. Keep plugin stacks small and reviewed.
- Marketplace prompts/skills: useful discovery source, but audit before enabling.
- Continuous loops: useful for bounded mechanical tasks, risky as a default.
- Broad MCP servers: useful when curated, risky when loaded into the wrong bucket.

## Avoid

- Arbitrary editor eval access.
- Shared auth/data directories across sensitive buckets.
- Unbounded autonomous loops.
- Agent definitions with broad tool access and vague responsibilities.
- Treating low-confidence references as canonical.
- Hiding important workflow behavior inside opaque framework abstractions.

## Suggested Documentation Framing

Use this language consistently:

- Buckets are context and permission profiles.
- Strong isolation requires OS/container/VM boundaries.
- Skills package reusable procedures.
- Commands expose explicit rituals.
- Subagents protect context and specialize review/research.
- Permissions and wrappers enforce safety better than prose.
- Artifacts preserve state across compaction and handoff.
