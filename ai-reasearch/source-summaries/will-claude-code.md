# Will Clark and Claude Code Source Summary

## Sources Reviewed

### Deep Review

- `references.md` in `will-clark-video-discussion/`: used as the source map and confidence tiering.
- Will Clark GitHub profile: confirmed `BJClark` is Will Clark and that `claude-agentic` and `jeff` are pinned public repos.
- `BJClark/claude-agentic`: reviewed README and `agentvskill.md`. This is the strongest Will-specific source for reusable Claude Code workflows: commands, skills, agents, planning, research, implementation, local review, PR descriptions, git/worktree flows, DDD discovery, and artifact directories.
- `BJClark/jeff`: reviewed README and `AGENTS.md`. This is the strongest Will-specific source for product-discovery-as-agent-workflow: user story mapping, opportunity solution trees, hypothesis-driven development, research capture, BDD task generation, and GitHub issue generation.
- Will Clark LinkedIn post, "What Claude Code is Actually Changing is Culture": accessible as a public LinkedIn page. Reviewed the post and visible comments.
- Claude Code official docs: overview, best practices, skills, subagents, and hooks. These are the main authoritative references for how Claude Code structures reusable instructions, isolated workers, deterministic automation, context management, and verification loops.
- Anthropic Skill authoring best practices: reviewed for practical skill design rules.
- Anthropic "Building effective agents": reviewed for agent/workflow architecture principles.
- OpenCode docs: config, agents, skills, and commands. Reviewed to translate Claude Code concepts into OpenCode bucket design.
- Repo source docs: `opencode-tool-buckets.md` and `opencode-nix-buckets.md`. Reviewed to connect the research back to this repo's current recommendations.

### Skimmed Adjacent Sources

- OpenCode docs around permissions and plugin/customization concepts were skimmed through the config, agents, skills, and commands pages.
- `BJClark/jeff` methodology references were treated as background only; the repo's workflow architecture was more relevant than the underlying product-management books/articles for this task.

## Key Ideas

- Treat AI coding as a workflow/culture shift, not just a faster text editor. Will's LinkedIn framing is that Claude Code changes "people like us do things like this": tested code, PR discipline, new roles, new categories of work, and a shift toward engineers curating intent, validation, and workflows.
- Keep persistent instructions short. Claude Code best practices and skill docs warn that always-loaded guidance degrades as context grows. For OpenCode buckets, root `AGENTS.md` and bucket-level instructions should contain only durable constraints, while detailed procedures should move into commands/skills.
- Use skills for reusable workflows and domain knowledge. Good skills have precise names, specific descriptions, concise `SKILL.md` bodies, one-level-deep supporting files, concrete examples, and validation loops.
- Use commands for explicit rituals. Will's `claude-agentic` keeps user-invoked workflows like `/create_plan`, `/research_codebase`, `/implement_plan`, `/local_review`, `/describe_pr`, `/commit`, and DDD flows. OpenCode commands map well to explicit bucket operations like `/bucket-check`, `/research-codebase`, `/review-docs`, or `/setup-wrapper`.
- Use subagents for isolated, high-volume research or specialist checks. Claude Code and OpenCode both support read-only exploration agents and specialized subagents. This is valuable for keeping the main context clean while one agent searches files, another reviews docs, and another checks security/permission risks.
- Prefer simple, composable agent systems. Anthropic's agent architecture post recommends starting with simple workflows, adding autonomy only when it demonstrably improves results, and investing heavily in tool/interface clarity.
- Verification is the core quality lever. Best practices repeatedly emphasize tests, screenshots, command outputs, validators, checklists, and review loops. For this documentation repo, verification means cross-checking root docs for aligned terminology, env vars, config names, and examples.
- Deterministic safety belongs in permissions/hooks/wrappers, not prose alone. Claude hooks can block, validate, log, or auto-run checks around lifecycle/tool events. OpenCode supports permission rules per tool/agent/skill. For buckets, the strongest controls are separate configs, separate `XDG_DATA_HOME`, explicit wrappers, and permission deny/ask rules.
- Product discovery can be packaged as agent skills. `jeff` shows a practical architecture where product strategy artifacts live in `.jeff/`, skills drive each workflow step, and thin commands expose them as slash commands. This suggests OpenCode buckets can similarly package setup/discovery/review tasks as skill-backed workflows with durable artifacts.

## Workflow Patterns

- Explore → Plan → Implement → Verify → Commit/PR. This appears in Claude Code best practices and Will's `claude-agentic` command chain. For this repo, use it as the default doc-change workflow: inspect overlapping docs, plan the wording change, edit minimally, cross-check examples, then summarize.
- Research in parallel, synthesize centrally. Use read-only subagents for independent areas: OpenCode config semantics, credentials/auth state, Nix/direnv examples, MCP permissions, and editor/Emacs integration. Return concise findings to the main agent for synthesis.
- Writer/reviewer split. Use one agent/session to make changes and another fresh-context agent to review for contradictions, missing safety warnings, and broken examples. This is especially useful because the repo has overlapping source-of-truth docs.
- Artifact-first workflow. Will's repos persist research in `research/`, plans in `plans/`, DDD artifacts under `research/ddd/`, and product-discovery artifacts in `.jeff/`. This repo can mirror that by keeping research summaries under `ai-reasearch/source-summaries/`, synthesis under `ai-reasearch/synthesis/`, and implementation notes under `ai-reasearch/implementation/`.
- Progressive disclosure for skills. Keep the main `SKILL.md` as a short task router with the workflow and output contract. Put examples, troubleshooting, edge cases, and methodology into sibling `references/` and `examples/` files. Avoid nested reference chains.
- Explicit agent roles. Useful OpenCode agents for this repo would be `bucket-auditor` for checking isolation claims, `docs-consistency-reviewer` for terminology drift across root docs, `nix-bucket-reviewer` for Nix/env correctness, and `security-boundary-reviewer` for secrets/auth isolation warnings.
- Permission-first bucket design. OpenCode buckets should not merely tell the model which tools to avoid. Each bucket should load only the MCP servers and credentials for that context, ideally via wrapper scripts or Nix shells that set `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, `XDG_DATA_HOME`, and bucket-specific env files.
- Hooks/validators for non-negotiable checks. Claude Code hooks suggest patterns OpenCode can approximate with plugins, wrapper checks, commands, or permission rules: block risky commands, validate no secrets are added, enforce docs consistency checks, and log which bucket is active.

## Relevance To This Repo

- The repo already has the right bucket foundation: separate configs, separate env files, optional Nix dev shells, separate `XDG_DATA_HOME`, and stronger isolation options via Linux users, containers, or VMs.
- The next practical improvement is to turn recurring maintenance/review activities into OpenCode-native components rather than only prose. Candidate commands: `/bucket-audit`, `/sync-bucket-docs`, `/review-isolation`, `/nix-bucket-check`, `/emacs-bridge-check`, and `/source-summary`.
- OpenCode skills can encode reusable knowledge without bloating `AGENTS.md`: bucket terminology, config precedence, env-var expectations, MCP isolation rules, wrapper script conventions, and documentation consistency checklist.
- OpenCode agents can enforce role-specific behavior. A read-only reviewer agent should deny `edit` and allow only safe `bash` patterns like `git diff`, `git status`, and maybe documentation searches. A build/docs agent can edit Markdown but deny external directory access and risky bash.
- OpenCode permissions should be shown as first-class safety controls in bucket examples. The current docs mention disabling wrong tools, but the OpenCode docs now emphasize `permission` over deprecated `tools`; future examples should prefer `permission` rules.
- The Will/Claude pattern supports adding durable artifacts for user-facing workflows. Instead of only saying "use a wrapper," a bucket setup command/skill could produce a checklist, resolved config summary, and risk report without storing secrets.
- The `jeff` architecture is a strong model for packaging this repo's ideas: thin commands, canonical skills, supporting references, templates, and persistent artifacts. A bucket plugin or `.opencode/` directory could expose bucket setup as a guided workflow.
- The most important warning to preserve is that config separation is not full security isolation. Nix shells improve reproducibility and reduce accidental mixing, but separate users/containers/VMs are needed for hard boundaries.

## Open Questions / Inaccessible Sources

- Raw files for some guessed `BJClark/claude-agentic/commands/*.md` paths returned 404, likely because filenames/paths differ from the README listing. The repo landing page and `agentvskill.md` were accessible and sufficient for workflow-level review.
- The exact public Will Clark workshop/video discussed by `references.md` remains not found in the reviewed references.
- The exact `KRSPI`/"crispy" workflow source, exact `Type Beam` demo, and low-confidence TypeBeam/Crispy matches remain unverified.
- The Anthropic PDF "The Complete Guide to Building Skill for Claude" was not separately parsed; the official web skill-authoring docs were accessible and covered the practical guidance needed here.
- LinkedIn was publicly accessible for the post text, but it is still a gated/social platform; comments and related-post content may be incomplete or change over time.
