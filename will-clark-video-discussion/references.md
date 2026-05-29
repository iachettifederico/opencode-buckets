# Related Public Resources

This file collects public resources related to the Will Clark AI workflow workshop transcript. Some links are direct source material; others are likely adjacent references mentioned or implied in the workshop.

## Will Clark

- [GitHub: BJClark](https://github.com/BJClark)
  - High-confidence GitHub profile for Will Clark.

- [GitHub: BJClark/claude-agentic](https://github.com/BJClark/claude-agentic)
  - High-confidence match for Will's Claude Code commands, skills, agents, and advanced context-engineering workflow.

- [GitHub: BJClark/jeff](https://github.com/BJClark/jeff)
  - High-confidence match for the "Jeff" product discovery plugin/repo mentioned in the workshop. Includes Opportunity Solution Trees, User Story Mapping, product discovery artifacts, and `/jeff:*` commands.

- [Will Clark LinkedIn post: Claude Code Shifts Culture, Identity, and Work](https://www.linkedin.com/posts/bjclark_what-claude-code-is-actually-changing-is-activity-7438674701876617216-4qLC)
  - Likely related to Will's framing around Claude Code, culture, and workflow.

## Claude Code Official Docs

- [Claude Code Overview](https://docs.anthropic.com/en/docs/claude-code/overview)
  - Official baseline for Claude Code capabilities, MCP, skills, hooks, subagents, and automation.

- [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)
  - Official workflow guidance around exploration, planning, verification loops, context management, subagents, and skills.

- [Claude Code Skills](https://docs.anthropic.com/en/docs/claude-code/skills)
  - Official source for skills, `SKILL.md`, dynamic context injection, and forked subagent execution.

- [Claude Code Subagents](https://docs.anthropic.com/en/docs/claude-code/sub-agents)
  - Official source for custom agents, isolated context, tool restrictions, model routing, and memory.

- [Claude Code Hooks](https://docs.anthropic.com/en/docs/claude-code/hooks)
  - Official source for deterministic workflow automation around tool use, prompts, subagents, compaction, and session lifecycle.

## ChatGPT / OpenAI Equivalents

- [OpenAI: Creating and editing GPTs](https://help.openai.com/en/articles/8554397-creating-a-gpt)
  - ChatGPT-side equivalent to reusable assistants with instructions, knowledge files, tools, actions, and versioning.

- [OpenAI: Projects in ChatGPT](https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt)
  - ChatGPT project workspaces with files, instructions, project memory, and team/project context.

- [OpenAI: Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)
  - Explains saved memories, chat history reference, project-specific context, and privacy controls.

- [OpenAI: Custom Instructions for ChatGPT](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt)
  - Persistent user-level behavior shaping in ChatGPT.

- [OpenAI: GPT Actions](https://platform.openai.com/docs/actions)
  - Custom GPT tool/API integrations using REST APIs, auth, and OpenAPI schemas.

- [OpenAI: Agents SDK](https://platform.openai.com/docs/guides/agents)
  - OpenAI framework for agent workflows, orchestration, handoffs, tools, guardrails, approvals, state, and tracing.

- [OpenAI: Agent definitions](https://platform.openai.com/docs/guides/agents/define-agents)
  - Guidance for designing specialized agents with clear instructions, tools, outputs, and boundaries.

- [OpenAI: Orchestration and handoffs](https://platform.openai.com/docs/guides/agents/orchestration)
  - Relevant to multi-agent delegation and specialist workflows.

- [OpenAI: Guardrails and human review](https://platform.openai.com/docs/guides/agents/guardrails-approvals)
  - Human-in-the-loop gates, tool approvals, and validation for safer agent workflows.

- [OpenAI: Responses API tools](https://platform.openai.com/docs/guides/tools)
  - Hosted and custom tools, including web search, file search, MCP, shell, computer use, and code interpreter.

- [OpenAI: Function calling](https://platform.openai.com/docs/guides/function-calling)
  - Foundation for structured custom tool design and deterministic API calls.

- [OpenAI: Skills in the Responses API](https://platform.openai.com/docs/guides/tools-skills)
  - OpenAI equivalent to skill bundles using versioned `SKILL.md` resources.

- [OpenAI Codex: Agent Skills](https://developers.openai.com/codex/skills)
  - Direct Claude Code Skills analog for Codex CLI/IDE/app, including progressive disclosure and scoped skills.

- [OpenAI Codex: Subagents](https://developers.openai.com/codex/subagents)
  - Parallel specialist agents, custom agent configs, review/debug patterns.

- [OpenAI Codex: AGENTS.md](https://developers.openai.com/codex/guides/agents-md)
  - Persistent repo/global instruction mechanism for coding agents.

- [OpenAI Codex: Workflows](https://developers.openai.com/codex/workflows)
  - Practical coding-agent recipes for bug fixing, tests, UI iteration, review, and docs updates.

- [OpenAI Codex: Prompting](https://developers.openai.com/codex/prompting)
  - OpenAI-specific prompting guidance for coding agents with context, constraints, verification, and done criteria.

- [OpenAI Codex: Best practices](https://developers.openai.com/codex/learn/best-practices)
  - Workflow guidance for using Codex as an engineering teammate.

- [OpenAI: Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)
  - General OpenAI prompt design guidance.

- [OpenAI: Reasoning best practices](https://platform.openai.com/docs/guides/reasoning-best-practices)
  - Relevant for task decomposition, instruction hierarchy, and verification with reasoning models.

- [OpenAI: Conversation state](https://platform.openai.com/docs/guides/conversation-state)
  - Context/state management for multi-turn API workflows.

- [OpenAI: Compaction](https://platform.openai.com/docs/guides/compaction)
  - OpenAI-specific context-window management for long-running agent sessions.

- [OpenAI: Prompt caching](https://platform.openai.com/docs/guides/prompt-caching)
  - Useful for reusable context blocks, agent instructions, cost, and latency optimization.

- [OpenAI Cookbook: Agents](https://cookbook.openai.com/topic/agents)
  - Practical examples for agent loops, tracing, tools, evals, and workflow improvement.

- [OpenAI Cookbook: Codex](https://cookbook.openai.com/topic/codex)
  - Concrete Codex coding-agent examples and repair/improvement workflows.

- [GitHub: openai/skills](https://github.com/openai/skills)
  - Official OpenAI example skill repository.

## OpenCode Harness References

- [OpenCode Docs](https://opencode.ai/docs/)
  - Official entry point for install, `/init`, plan/build workflow, sharing, and customization.

- [GitHub: anomalyco/opencode](https://github.com/anomalyco/opencode)
  - Official source repo and source-of-truth behavior.

- [OpenCode Config](https://opencode.ai/docs/config/)
  - `opencode.json/jsonc`, config precedence, env vars, `OPENCODE_CONFIG`, and `OPENCODE_CONFIG_DIR`.

- [OpenCode Config JSON Schema](https://opencode.ai/config.json)
  - Machine-readable config validation/autocomplete.

- [OpenCode Rules / AGENTS.md](https://opencode.ai/docs/rules/)
  - Project/global `AGENTS.md`, `/init`, Claude compatibility, and instruction precedence.

- [OpenCode Agents](https://opencode.ai/docs/agents/)
  - Primary agents, subagents, built-ins, Markdown/JSON agent definitions, and task permissions.

- [OpenCode Skills](https://opencode.ai/docs/skills/)
  - `SKILL.md` discovery, frontmatter, naming rules, permissions, and per-agent overrides.

- [OpenCode Commands](https://opencode.ai/docs/commands/)
  - Custom slash commands, Markdown command files, arguments, shell output, file references, and subtask mode.

- [OpenCode Permissions](https://opencode.ai/docs/permissions/)
  - Safety model for allow/ask/deny, granular bash/edit/read rules, external directories, and agent overrides.

- [OpenCode Tools](https://opencode.ai/docs/tools/)
  - Built-in tool catalog and permission behavior.

- [OpenCode Custom Tools](https://opencode.ai/docs/custom-tools/)
  - Adding JS/TS tools under `.opencode/tools` or global config.

- [OpenCode MCP Servers](https://opencode.ai/docs/mcp-servers/)
  - Local/remote MCP config, OAuth, per-agent/global management, and examples.

- [OpenCode Plugins](https://opencode.ai/docs/plugins/)
  - Plugin loading, hooks, events, custom tool plugins, env protection, notifications, and compaction hooks.

- [OpenCode CLI](https://opencode.ai/docs/cli/)
  - Programmatic workflows such as `run`, `agent create`, `mcp`, `serve`, `github`, `plugin`, and `debug`.

- [OpenCode GitHub Integration](https://opencode.ai/docs/github/)
  - Agentic GitHub workflows for issues, PR comments, scheduled review/triage, and custom prompts.

- [OpenCode repo `.opencode` examples](https://github.com/anomalyco/opencode/tree/dev/.opencode)
  - Real-world examples for agents, commands, plugins, skills, tools, and themes.

- [OpenCode repo AGENTS.md](https://github.com/anomalyco/opencode/blob/dev/AGENTS.md)
  - Maintained example of project instructions, style rules, and verification guidance.

- [OpenCode Ecosystem](https://opencode.ai/docs/ecosystem/)
  - Official curated ecosystem list.

- [Awesome OpenCode](https://github.com/awesome-opencode/awesome-opencode)
  - Community discovery list for OpenCode plugins, agents, and workflow resources.

## Skills And Agent Architecture

- [Anthropic PDF: The Complete Guide to Building Skills for Claude](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf?hsLang=en)
  - High-confidence match for the PDF Will mentioned around 42:30 about writing effective skills.

- [Anthropic: Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
  - Official web docs for writing effective Skills.

- [Anthropic: Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
  - Official overview of Agent Skills and related concepts.

- [Agent Skills](https://agentskills.io/)
  - Open standard behind portable `SKILL.md`-style skills across Claude Code, OpenCode, Cursor, Codex, Gemini CLI, and other agents.

- [Anthropic: Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)
  - Canonical agent architecture post: simple composable workflows, agents vs workflows, and tool/interface design.

## Dex Horthy / HumanLayer / Context Engineering

- [HumanLayer: 12 Factor Agents](https://www.humanlayer.dev/blog/12-factor-agents)
  - Dex Horthy's production-agent principles: own prompts, own context, tools as structured outputs, and small focused agents.

- [GitHub: humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents)
  - Source repo for Twelve Factor Agents, including factor docs, workshop materials, videos, and related links.

- [HumanLayer: Advanced Context Engineering for Coding Agents](https://www.humanlayer.dev/blog/advanced-context-engineering)
  - Likely reference for context engineering as applied to coding agents and large codebases.

- [GitHub: humanlayer/humanlayer](https://github.com/humanlayer/humanlayer)
  - HumanLayer/CodeLayer repo; relevant to human-in-the-loop workflows and agent orchestration.

- [12 Factor Agents AI Engineer talk](https://www.youtube.com/watch?v=8kMaTybvDUw)
  - Video linked from the official `12-factor-agents` repo.

- [Tool Use podcast episode](https://youtu.be/8bIHcttkOTE)
  - Dex discusses the agent-building ideas behind 12 Factor Agents.

- [Hamel Husain: Fuck You, Show Me The Prompt](https://hamel.dev/blog/posts/prompt/)
  - Frequently cited essay aligned with owning prompts and inspecting abstractions.

## Context Engineering Examples

- [GitHub: coleam00/context-engineering-intro](https://github.com/coleam00/context-engineering-intro)
  - Public context-engineering starter repo for Claude Code-style workflows and templates.

- [GitHub: gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done)
  - Claude Code meta-prompting/context-engineering/spec-driven workflow system.

## Jeff / Prompt Marketplaces

- [GitHub: BJClark/jeff](https://github.com/BJClark/jeff)
  - High-confidence exact match for Will's Jeff plugin/repo.

- [GitHub: jeffkit/jeff-marketplace](https://github.com/jeffkit/jeff-marketplace)
  - Adjacent result, but likely not Will's Jeff repo.

- [GitHub: Dicklesworthstone/jeffreysprompts.com](https://github.com/Dicklesworthstone/jeffreysprompts.com)
  - Prompt/skill marketplace for agentic coding; adjacent but not verified as Will's Jeff.

## Ralph Loop

- [GitHub: vercel-labs/ralph-loop-agent](https://github.com/vercel-labs/ralph-loop-agent)
  - Primary-looking Ralph Loop source: continuous autonomy for AI SDK.

- [GitHub: AnandChowdhary/continuous-claude](https://github.com/AnandChowdhary/continuous-claude)
  - Ralph-loop-style Claude Code automation with PR/check/merge loops.

- [GitHub: coleam00/ralph-loop-quickstart](https://github.com/coleam00/ralph-loop-quickstart)
  - Public quickstart for Ralph Wiggum loop workflows.

## Not Yet Verified

- A public page for the exact Will Clark workshop was not found.
- A credible public `KRSPI` / "crispy" workflow source tied to Claude/AI coding was not found.
- The exact `Type Beam` / `TypeBeam` Elixir chat demo project from the workshop was not found.

## Low-Confidence / Probably Not Exact Matches

- [GitHub: typebeam/typebeam](https://github.com/typebeam/typebeam)
  - Name match only. Appears to be a TypeScript backend framework, not Will's Elixir chat/websocket/web-component demo.

- [GitHub: typebeam/typebeam-example](https://github.com/typebeam/typebeam-example)
  - Name match only. Appears tied to the TypeScript TypeBeam framework, not Will's demo.

- [GitHub: tfolkman/crispy-agents](https://github.com/tfolkman/crispy-agents)
  - CRISPY/coding-agents name match, but appears OpenCode-focused and not clearly connected to Will, Claude Code, or KRSPI.
