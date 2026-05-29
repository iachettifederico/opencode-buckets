# OpenAI / Codex Source Summary

## Sources Reviewed

- OpenAI Help: Creating and editing GPTs, Projects in ChatGPT, Memory FAQ, Custom Instructions.
- OpenAI Platform: GPT Actions, Agents SDK overview, Agent definitions, Orchestration and handoffs, Guardrails and human review, Using tools, Function calling, Skills in the Responses API, Prompt engineering, Reasoning best practices, Conversation state, Compaction, Prompt caching.
- OpenAI Codex docs: Agent Skills, Subagents, AGENTS.md, Workflows, Prompting, Best practices.
- OpenAI Cookbook topic pages: Agents and Codex.
- GitHub: `openai/skills` skills catalog.

## Portable Concepts

- ChatGPT Projects are workspace containers: files, chats, custom/project instructions, tools, project-only memory, sharing, and branching. This maps closely to Claude/OpenCode projects plus repo/task-local context, but ChatGPT Projects are product-level workspaces rather than filesystem-first agent configuration.
- Custom GPTs package instructions, knowledge files, capabilities, actions, apps, recommended model, sharing, and version history. They are reusable assistants like a high-level agent profile, but less repo-native than OpenCode agents or Claude Code subagents.
- GPT Actions expose REST APIs through OpenAPI schemas and authentication; they are ChatGPT-side custom tools built on function calling. Portable lesson: describe API affordances with precise schemas and keep tool boundaries explicit.
- Function calling and Responses API tools reinforce the same principle as OpenCode tools/MCP: tools should be small, obvious, strongly typed, and limited in number at the active prompt surface. OpenAI explicitly recommends fewer initially loaded tools and `tool_search` for large tool catalogs.
- OpenAI skills and Codex skills use `SKILL.md`, metadata, optional scripts/resources/assets, and progressive disclosure. This is directly portable to OpenCode skills: keep skill descriptions trigger-oriented, load full instructions only when needed, and package repeatable workflows once prompts stabilize.
- Codex `AGENTS.md` is a direct parallel to OpenCode/Claude project instructions: global and project guidance, nested overrides, fallback names, byte limits, and verification prompts. Durable rules belong here rather than being repeated in every prompt.
- Prompt caching rewards stable prefixes: put static instructions, examples, tools, and schemas first; put request-specific data later. This supports a repo pattern of stable root guidance plus variable task prompts.

## Agent Architecture Lessons

- Start with one focused agent. OpenAI’s Agents SDK says to split only when ownership, instructions, tool surface, model, output shape, or approval policy materially differs.
- Two multi-agent patterns matter: handoffs transfer reply ownership to a specialist, while agents-as-tools keep a manager agent responsible for final synthesis. OpenCode subagents should make the same distinction explicit.
- Subagents are useful for parallelizable, bounded work such as codebase exploration, review dimensions, test investigation, documentation/API verification, and UI debugging. Codex warns that subagents cost more and should be explicitly requested.
- Custom agents should be narrow and opinionated, with clear `description`, `developer_instructions`, model/sandbox choices, and optional MCP/skills configuration. Examples include read-only explorers, reviewers, docs researchers, browser debuggers, and implementation workers.
- Guardrails and approvals should live near risky actions. OpenAI distinguishes input/output/tool guardrails and human review; for OpenCode this supports explicit permission rules, allowlisted wrappers, and approval gates around edits, shell, network, and external systems.
- Tool definitions are part of the prompt/token surface. Names, descriptions, schemas, enums, and required fields should make invalid states hard to express and be understandable to a human intern from the schema alone.
- Skills are reusable workflow capabilities; plugins are distribution units. For this repo, keep examples focused on authoring reusable local skills first, then discuss packaging/distribution only when needed.

## Context/State Lessons

- ChatGPT memory has separate layers: saved memories, referenced chat history, custom instructions, project instructions, files, and connected apps. Project-only memory creates a bounded context space, especially for shared projects.
- Codex threads are task sessions. Best practice is one thread per coherent unit of work, not one thread per entire project, to avoid context bloat and stale reasoning.
- Codex can compact long sessions automatically; API compaction can be server-side via `context_management` or explicit via `/responses/compact`. The compaction item is opaque and intended to preserve state while reducing token load.
- Conversation state can be managed manually, with `previous_response_id`, or with Conversation objects. For agent harnesses, the key lesson is to preserve tool calls, tool outputs, relevant reasoning items, and compaction artifacts consistently across turns.
- Prompt caching is automatic for long prompts but only hits exact shared prefixes. Stable instruction ordering, stable tool schemas, and consistent cache keys improve cost/latency.
- OpenAI distinguishes model-visible conversation history from local runtime context. Agents SDK local context can carry authenticated user info, clients, or helpers without exposing all of it to the model; OpenCode wrappers should preserve that boundary.

## Developer Workflow Lessons

- Strong prompts include goal, context, constraints, and done criteria. Codex docs repeatedly emphasize reproduction steps, relevant paths/files, validation commands, and explicit verification.
- Plan first for ambiguous or complex tasks. OpenAI recommends Plan mode, interviewing the user, or execution-plan templates such as `PLANS.md` for multi-hour work.
- Make success verifiable. Ask the agent to run the smallest relevant tests, lint/type checks, reproduce bugs before and after fixes, and report commands/results.
- Keep durable repo behavior in `AGENTS.md`: repo layout, setup, build/test/lint commands, conventions, PR expectations, constraints, and definition of done.
- Turn repeated prompts into skills after they prove useful. Good skills have one job, clear inputs/outputs, trigger phrases, concise descriptions, and scripts only where determinism is needed.
- Use MCP/connectors only when they remove a real manual loop or provide live external context. Do not expose arbitrary tools or skill catalogs to end users without curation and approval gates.
- Use automations only after a manual workflow is stable; skills define the method, automations define the schedule.
- For UI work, Codex workflows emphasize live iteration, screenshots/images as context, explicit implementation constraints, browser verification, and mobile/desktop checks.
- For review workflows, split exploration, review, and docs/API verification into separate read-only specialists where useful, then synthesize findings in the parent thread.

## Relevance To This Repo

- This repo’s existing OpenCode bucket docs should align OpenCode concepts with OpenAI/Codex terminology: `AGENTS.md`, skills, subagents/custom agents, tools/MCP, permissions/approvals, compaction hooks, and prompt caching.
- The strongest portable pattern is layered, filesystem-native configuration: global guidance, repo guidance, nested overrides, repo-scoped skills, and narrow subagents. This maps directly to OpenCode configuration examples.
- OpenAI’s prompt caching guidance supports keeping stable wrapper/instruction blocks early and variable bucket/env/task data late in examples.
- OpenAI’s tool and skill safety guidance supports this repo’s existing preference for explicit allowlisted wrappers over arbitrary `emacsclient --eval` or broad shell access.
- The ChatGPT Projects vs Custom GPT distinction can help explain workspace context vs reusable assistant/agent profiles in the docs.
- The Codex docs provide language for explaining why subagents should be explicit, bounded, and often read-only for exploration/review.
- The `openai/skills` catalog is useful as a public example of portable `SKILL.md` packaging, curated/system/experimental skill tiers, and installer-style discovery.

## Access Failures

- No hard access failures for the requested OpenAI/Codex sources.
- Some `platform.openai.com` and `developers.openai.com` pages returned large navigation-heavy Markdown; the core page content was still accessible and summarized.
