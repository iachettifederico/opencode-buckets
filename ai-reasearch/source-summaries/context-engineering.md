# Context Engineering And Agent Workflow Sources

Source base: `will-clark-video-discussion/references.md`, live pages fetched May 23, 2026 where accessible.

## Executive Summary

The strongest recurring pattern is not "make agents more autonomous". It is "make context, prompts, permissions, and handoffs explicit enough that agents remain useful under human control." For OpenCode buckets, the practical design center should be small, auditable, repo-scoped bundles of rules, skills, commands, env wrappers, and agent permissions that preserve user ownership of prompts and environment boundaries.

Adopt:

- Treat prompts, skills, and rules as versioned source artifacts, not hidden framework behavior.
- Use progressive disclosure: short discovery metadata, concise `SKILL.md`, optional references/scripts loaded only when needed.
- Use read-only research agents/subagents to protect main-session context and reduce noisy tool traces.
- Build human review gates before edits, external side effects, deployment, git pushes, PR creation, package installs, or broad shell access.
- Prefer deterministic wrappers, explicit env files, and allowlisted commands over broad `bash` or arbitrary editor/server eval access.
- Use research-plan-implement compaction artifacts for complex work, with humans reviewing research and plans before code generation.

Adapt carefully:

- Ralph-style loops are useful for bounded, verifiable, low-risk work with strong stop conditions, fresh context, external memory, CI checks, and cost limits. They should not become default OpenCode bucket behavior.
- Prompt/skill marketplaces are useful as discovery and import/export patterns, but imported artifacts must be audited like software.
- Product-discovery skills like Jeff are valuable because they convert vague work into artifacts before implementation; bucket templates should support this pattern without assuming every project needs product-management ceremony.

Avoid:

- Black-box agent frameworks that hide final prompts, context construction, or tool calls.
- Monolithic agents with large tool surfaces and long unbounded context.
- Always-on autonomous loops against user repositories.
- Skills that grant themselves broad permissions, fetch untrusted remote content, or include opaque scripts.
- Treating low-confidence name matches as canonical sources.

## Skills And Agent Architecture

High-confidence sources: Anthropic Agent Skills docs, Claude Code skills/subagents docs, AgentSkills.io, Anthropic "Building Effective Agents", OpenCode skills and agents docs.

Key concepts:

- Skills package reusable domain procedures as filesystem directories with `SKILL.md`, metadata, references, scripts, examples, and templates.
- Progressive disclosure is the central skill architecture: metadata is visible up front, instructions load on trigger, supporting files/scripts load only when needed.
- Good skills are concise, specific, tested on real tasks, and split long references one level below `SKILL.md`.
- Agent Skills are emerging as a cross-tool convention used by Claude, OpenCode, Cursor, Codex, Gemini CLI, and others.
- Subagents are primarily context-control mechanisms, not personas. Use them for noisy research, logs, test output, docs fetching, or isolated review.
- Anthropic's agent architecture guidance favors simple composable workflows first: prompt chaining, routing, parallelization, orchestrator-worker, evaluator-optimizer, and only then autonomous agents.
- Tool/interface design deserves prompt-engineering-level care. Clear tool names, arguments, examples, guardrails, and poka-yoke constraints matter.

Implications for OpenCode buckets:

- Bucket examples should favor `.opencode/skills/<name>/SKILL.md` with OpenCode-compatible required fields: `name`, `description`, optional `license`, `compatibility`, and `metadata`.
- Keep skill descriptions specific because OpenCode exposes name and description in the `skill` tool list.
- Put long references in sibling files, but keep links shallow and explicit.
- Use OpenCode `permission.skill` rules to hide or ask before loading sensitive/internal skills.
- Use OpenCode agent permissions for read-only `explore` or `scout` patterns and reserve full `build`-style permission for implementation.

## Dex Horthy / HumanLayer / Context Engineering

High-confidence sources: HumanLayer "12 Factor Agents", `humanlayer/12-factor-agents`, HumanLayer "Advanced Context Engineering for Coding Agents", `humanlayer/humanlayer`, Hamel Husain "Fuck You, Show Me The Prompt".

Key concepts:

- Own your prompts. Do not outsource final prompt construction to frameworks you cannot inspect, diff, test, or tune.
- Own your context window. Context is the actual interface to a stateless model: instructions, retrieved data, history, tool calls, errors, memory, and structured-output requirements.
- Tools can be treated as structured outputs selected by the model, with deterministic code owning execution and control flow.
- Own control flow. Pause before high-stakes tool execution, route to humans, compact errors, retry with limits, and resume from durable state.
- Use small focused agents. Context length and task breadth are reliability risks.
- Contact humans with tool calls. Human-in-the-loop should be a structured part of the workflow, not an afterthought in chat.
- Frequent intentional compaction turns codebase exploration, logs, and implementation status into reviewable artifacts.
- Research-plan-implement is a practical coding-agent workflow: research code paths, review the research, create an implementation plan, review the plan, then implement phase-by-phase.
- Human review is highest leverage before code generation. Bad research or a bad plan cascades into much more bad code than a single bad implementation line.
- Hamel's prompt-inspection argument supports avoiding accidental complexity: inspect prompts/API calls, keep zero-cost abstractions, discard framework layers that obscure behavior.

Implications for OpenCode buckets:

- Bucket docs should show prompts/rules as first-class files that users own and can diff.
- Use env-file and wrapper examples to own context and execution state explicitly.
- Prefer OpenCode permissions and wrapper scripts for gates over broad permission bypasses.
- Add examples for research summaries, plan files, and implementation handoff files as optional bucket patterns.
- Do not market buckets as autonomy kits. Position them as context and permission kits.

## Context Engineering Examples

Sources: `coleam00/context-engineering-intro`, `gsd-build/get-shit-done`.

Key concepts:

- Context engineering is presented as a full system: rules, examples, documentation, validation gates, and task blueprints.
- PRP-style workflows turn an initial feature request into a detailed Product Requirements Prompt containing relevant docs, codebase patterns, implementation steps, and test commands.
- Examples directories are high-value context because agents imitate code structure, tests, API clients, CLI patterns, and error-handling conventions better when shown real local patterns.
- Validation gates make context engineering operational: run tests/lints/checks, fix failures, repeat.
- GSD appears to be a mature but moved project. Its old repo now points to `open-gsd/get-shit-done-redux`, so treat the fetched repo as historical/redirecting rather than current source-of-truth.

Implications for OpenCode buckets:

- Bucket templates should include optional `examples/`, `references/`, and `validation` snippets but avoid imposing a heavy PRP framework by default.
- Good bucket docs should explain what context belongs in `AGENTS.md`, what belongs in skills, and what belongs in ephemeral plan/research files.
- Adopt validation loops as explicit done criteria in commands/skills.

## Jeff / Prompt Marketplaces

Sources: `BJClark/jeff`, `jeffkit/jeff-marketplace`, `Dicklesworthstone/jeffreysprompts.com`.

Key concepts:

- Will Clark's `BJClark/jeff` is the high-confidence Jeff reference. It packages product-discovery methods as Claude Code plugin skills and `/jeff:*` commands.
- Jeff's workflow scaffolds `.jeff/` artifacts: story maps, opportunity solution trees, hypotheses, research notes, validation results, BDD tasks, and issue drafts.
- The useful pattern is artifact-first product discovery: keep user journeys, opportunities, assumptions, and validation evidence in source-controlled markdown before implementation tasks are generated.
- Skill anatomy mirrors progressive disclosure: one skill folder, concise `SKILL.md`, on-demand references and examples, thin slash-command wrappers.
- `jeffkit/jeff-marketplace` is adjacent, not the Will Clark Jeff. It is a plugin marketplace with personal assistant, spec-driven development, and presentation workflows.
- `jeffreysprompts.com` is a prompt marketplace/CLI. Useful ideas include agent-first CLI output, JSON mode, predictable exit codes, prompt bundles/workflows, markdown export, and MCP server mode.

Implications for OpenCode buckets:

- Adopt artifact scaffolding for discovery-heavy buckets only when the domain benefits from durable product docs.
- Consider bucket examples for prompt/skill import with audit steps, source URL recording, license metadata, and local review before enabling permissions.
- Do not auto-install or auto-trust marketplace skills. Treat them as executable/configurable supply-chain inputs.

## Ralph Loop

Sources: `vercel-labs/ralph-loop-agent`, `AnandChowdhary/continuous-claude`, `coleam00/ralph-loop-quickstart`, HumanLayer advanced context-engineering discussion.

Key concepts:

- Ralph is an outer loop around an agent: run, verify completion, inject feedback, repeat until complete or stopped.
- The Vercel implementation formalizes iteration stop conditions, token/cost caps, completion verification, feedback injection, context summarization, and AI SDK tool-loop compatibility.
- Continuous Claude combines the loop with git branches, PRs, CI checks, merge strategies, shared notes, max runs, max cost, max duration, worktrees, and reviewer passes.
- Cole's quickstart argues for fresh context per iteration via bash loop, a clear PRD, atomic verifiable tasks, activity logs, screenshots, commits, and sandboxing.
- Ralph-style workflows work best for greenfield POCs, test coverage, dependency updates, mechanical migrations, and tasks with objective verification.
- They are weak for ambiguous requirements, complex brownfield changes without expert review, high-stakes operations, or workflows needing frequent human judgment.

Implications for OpenCode buckets:

- If included, provide Ralph as an optional recipe with disabled-by-default permissions, cost/iteration caps, fresh-context strategy, explicit notes file, and required verification command.
- Add stop conditions and human-intervention triggers as first-class requirements.
- Never ship buckets that encourage unbounded loops, automatic PR merge, or `--dangerously-skip-permissions`-style defaults.

## Recommended OpenCode Bucket Patterns

- **Prompt ownership**: store bucket prompts, rules, skills, and commands as local files with clear provenance comments and no hidden remote includes.
- **Context layering**: use `AGENTS.md` for stable repo-wide facts, skills for reusable procedures, commands for explicit workflows, env files/wrappers for runtime context, and research/plan docs for task-local compaction.
- **Permission-first design**: default to ask/deny for edit, bash, external directories, MCP, and skill loading. Allow only narrow wrappers.
- **Subagent boundaries**: use `explore` for local code research, `scout` for external docs/dependencies, and project-specific reviewers with edit denied.
- **Human gates**: require explicit user approval before implementation after research/plan, before shell commands with side effects, before modifying config, and before creating/merging PRs.
- **Validation loops**: every implementation-oriented skill or command should include concrete checks and what to do on failure.
- **Supply-chain hygiene**: imported marketplace prompts/skills should record source, date, license, trust level, reviewed files, granted permissions, and disabled/default invocation state.

## Low-Confidence Appendix

These references should not be treated as canonical matches without more evidence.

- `typebeam/typebeam`: name match only. Fetched source is a TypeScript backend framework focused on minimal boilerplate and type inference. It does not match the referenced Elixir chat/websocket/web-component demo.
- `typebeam/typebeam-example`: name match only. Basic TypeScript example repo tied to the TypeBeam framework.
- `tfolkman/crispy-agents`: OpenCode-focused CRISPY agents repo. It claims CRISPY framework credit to Dex/HumanLayer and contains potentially relevant phase-decomposition ideas: context, research, investigate, structure, plan, human review gate, yield, PR. However the original KRSPI/"crispy" workshop source remains unverified.
- `jeffkit/jeff-marketplace`: adjacent Claude Code plugin marketplace, not the Will Clark `BJClark/jeff` product-discovery repo.
- `Dicklesworthstone/jeffreysprompts.com`: prompt marketplace for agentic coding, useful as a marketplace/design reference, but not Will Clark's Jeff.
- Exact Will Clark workshop page: not found in fetched sources.
- Exact `KRSPI` / "crispy" workflow tied to Will/Claude: not verified.

## Access Notes

- Anthropic "Complete Guide to Building Skills for Claude" PDF URL was reachable but returned raw PDF bytes through the fetch tool rather than usable extracted text. The summary relies on accessible Anthropic web skill docs and Claude Code docs for the same concept cluster.
- GitHub pages were accessible as rendered README markdown, but large pages may omit deeper repository files unless explicitly fetched.
