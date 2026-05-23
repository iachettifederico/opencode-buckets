# Will Clark Video Discussion Notes

## Source Context

- Recording: AI Workflow Workshop with Will Clark.
- Source: Kalkomey SharePoint/Stream recording.
- Session goal: capture Will Clark's process and adapt useful parts into a concise tutorial for future development and development-adjacent workflows.
- Transcript source: `transcript.txt`.

## Will Clark's Process

Will's workflow is a context-engineering process for using AI agents on real codebases without letting the model improvise too much or accumulate noisy context.

The main loop is based on `KRSPI`, pronounced like "crispy":

1. Questions / issue improvement
2. Research
3. Structure / design
4. Plan
5. Implement
6. QA / verification

The process starts with a thin ticket/card, enriches it with product and technical context, researches the relevant code, creates an explicit plan, then implements only after the context has been shaped and reviewed.

Each stage produces durable artifacts and has a human review checkpoint. The model is not expected to discover the whole problem while writing code.

## Key Principles

- Do not outsource thinking. Humans own judgment, architecture, scope, and review.
- Shift work left. Resolve ambiguity before code generation.
- Avoid context rot. Long AI conversations degrade, especially around 40-50% context usage.
- Clear context between major stages.
- Store durable context outside the chat in tickets, Markdown docs, story maps, DDD docs, research docs, and plans.
- Use sub-agents for focused work so noisy exploration does not pollute the main context.
- Prefer vertical slices over horizontal implementation layers.
- Use progressive disclosure so agents load detailed instructions only when needed.
- Avoid bloated global memory files. Put reusable lessons in a playbook and reference them intentionally.
- Treat the ticket/card as a context contract.

## Tools Mentioned

- Claude Code as the demo harness.
- Commands for workflow control, including `improve issue`, `research code base`, QA, and critique/refactor style commands.
- Skills for task-specific instructions and tool permissions.
- Agents/sub-agents for isolated work such as artifact location, codebase location, and codebase analysis.
- Jeff, Will's plugin/repo for product-management prompts.
- Domain-driven design artifacts: bounded contexts, events, canvases, and related design docs.
- Linear as the durable context backend in Will's demo.
- GitHub Issues, ClickUp, or similar tools as possible alternatives.
- MCP servers, including Linear MCP and Docker MCP tools.
- A custom MCP proxy for multiple Linear accounts.
- Claude `/clear` to reset context between stages.
- Claude `/context` to inspect token/context usage and pollution from tools, prompts, memory, and skills.
- Browser automation / Chrome connection for outside-in QA.
- Manni for fake monorepos across multiple Git repos.
- Ralph Loop for repeated PR/mergeability checks and outside-in debugging loops.

## Workflow Steps Observed

1. Start with a product brief.
2. Use Jeff to generate product artifacts:
   - releases
   - story maps
   - opportunity solution tree
   - user stories
3. Use DDD workflow to generate design artifacts.
4. Populate Linear projects/issues from those artifacts.
5. Run `improve issue` on a thin issue.
6. Let sub-agents inspect product artifacts, DDD artifacts, current source code, and existing context.
7. Expand the issue with technical context, scope, assumptions, acceptance criteria, and open questions.
8. Human reviews and edits the issue.
9. Sync the enriched issue back to Linear and move it to the next workflow state.
10. Clear context.
11. Run `research code base` for the issue.
12. Generate a focused research document with findings, code references, gaps, and implementation considerations.
13. Human reviews and edits the research artifact.
14. Clear context again before moving to planning.
15. Generate a concrete implementation plan from curated context.
16. Review the plan carefully, especially for maintainability and vertical slicing.
17. Implement only after the prior stages are specified.
18. Clear context before QA.
19. Run QA from the outside in using acceptance criteria, browser/UI/API behavior, and external interfaces rather than trusting the code inspection alone.

## My Intended Adaptation

- Use this to keep human agency while still getting leverage from AI.
- Move collaboration far left into user journeys, story mapping, DDD, issue refinement, and planning.
- Use the team playbook as durable memory instead of growing AI memory files.
- Reference playbook entries intentionally during specific sessions.
- Preserve vertical slicing and prevent agents from planning horizontal layers.
- Map Will's Linear example to the team's actual tooling, likely ClickUp or another existing task system.
- Consider standardizing terminology around issue/task/ticket/card to support clearer ubiquitous language.

## Business/Development Use Cases

- Engineering feature delivery on real codebases.
- Issue refinement before implementation.
- Product discovery and story mapping.
- Domain modeling and architectural planning.
- QA from acceptance criteria.
- Multi-repo product work via fake monorepo structure.
- Reusable team playbook guidance.
- Potential non-engineering workflows where durable context, staged research, and human review gates matter.

## Decisions

- Durable context should live outside the chat session.
- Context should be cleared between major stages.
- Human review checkpoints should exist between each phase.
- Playbook updates are preferred over adding more AI memory.
- Vertical slices should be emphasized in prompts, plans, and review.
- Core product and DDD artifacts should be maintained as project documentation when they remain useful.
- Not every generated artifact must live forever; some can be temporary scaffolding.
- For multi-repo products, consider a fake monorepo so agents can reason across repos.

## Action Items

- Review Will's open-source commands, skills, and prompts.
- Search for Will's open-source project/repos so the tutorial can reference source artifacts instead of relying only on the recording.
- Read Anthropic's skill-building documentation/PDF.
- Decide where team context should live: ClickUp, GitHub Issues, repo Markdown docs, playbook, or a combination.
- Define the team's minimal equivalent of the `KRSPI` stages.
- Create or adapt commands for issue improvement, research, planning, implementation, QA, and critique/refactor.
- Add playbook guidance for when and how to memorialize repeated fixes or patterns.
- Update prompts to prefer vertical slices and verification checkpoints.
- Decide which artifacts belong in product repos versus docs/playbook repos.
- Explore browser-based outside-in QA for acceptance criteria.
- Investigate Manni or another approach for multi-repo context.

## Open Questions

- Is it worth recording the screen/video for later visual review, or should we rely on transcript plus open-source repos?
- What exact tool should serve as the team's durable ticket/context backend?
- What terminology should the team standardize on: issue, task, ticket, card, or another term?
- Which artifacts should be kept permanently versus treated as temporary implementation scaffolding?
- How should playbook entries be referenced by agents without polluting every session?
- What should the first minimal version of this workflow include?
- Which model should be used for root orchestration versus sub-agent analysis?
- How should QA commands be constrained so agents test from the outside in?
- How should this workflow map to non-engineering work such as support, product, or operations?

## Tutorial Inputs

- Start with the problem: chat-style AI coding drifts, loops, bloats context, and produces hard-to-maintain code.
- Introduce context engineering as controlling what the model sees, when, and why.
- Explain the `KRSPI` loop with one issue moving through each stage.
- Show the difference between a thin issue and an enriched issue.
- Demonstrate clearing context between stages.
- Show how `/context` reveals context usage and tool/memory pollution.
- Explain commands vs skills vs agents in practical terms.
- Show progressive disclosure with a small skill plus referenced docs.
- Include a vertical-slice planning example versus a horizontal-layer plan.
- Show how research docs and plans become curated context for implementation.
- Include an outside-in QA example using acceptance criteria.
- End with team adaptation guidance: playbook, issue tracker, DDD/story artifacts, and human review gates.
