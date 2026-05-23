# Tutorial Draft

## Purpose

Use AI agents on real codebases without letting them drift, loop, overfill context, or produce hard-to-maintain code. The process turns a vague implementation request into curated context, reviewed artifacts, a concrete plan, and then code.

## When To Use This Process

- Feature work with meaningful product or technical ambiguity.
- Legacy or large codebases where a single prompt is not enough.
- Work that needs product, domain, and implementation context aligned.
- Tasks where the code will be maintained long-term.
- Multi-step QA or PR cleanup where the agent might otherwise loop.

## Prerequisites

- A durable place to store work context, such as ClickUp, Linear, GitHub Issues, or repo Markdown files.
- A project playbook or documentation area for reusable team knowledge.
- An agent harness that supports commands, skills, sub-agents, and context clearing.
- Product or domain artifacts when available: product brief, story map, DDD docs, opportunity solution tree, acceptance criteria.

## Step-By-Step Workflow

1. Start with a thin issue or task.
2. Improve the issue by having the agent inspect relevant product, domain, and codebase artifacts.
3. Answer or edit the agent's clarification questions.
4. Save the enriched issue back to the durable context store.
5. Clear the AI context.
6. Run focused codebase research for that issue.
7. Save a research document with findings, code references, gaps, and constraints.
8. Review and edit the research document manually.
9. Clear context again.
10. Generate a plan from the enriched issue and curated research.
11. Review the plan for vertical slices, maintainability, and missing verification checkpoints.
12. Implement only after the plan is acceptable.
13. Clear context before QA.
14. Run outside-in QA from acceptance criteria using browser, API, or user-facing behavior.
15. Store reusable lessons in the playbook, not in bloated AI memory.

## Example Usage

Will demonstrated this with a side project called `Type Beam`, an Elixir chat/web app experiment.

The flow was:

1. Product brief.
2. Jeff-generated product artifacts.
3. DDD artifacts.
4. Linear projects and issues.
5. `improve issue` to enrich a thin card.
6. `/clear`.
7. `research code base` to generate a research document.
8. Plan, implementation, and QA as later stages.

## Adaptations For My Workflow

- Use this to preserve human agency while still delegating execution.
- Use the playbook as intentional durable memory.
- Map Linear concepts to ClickUp or the team's actual task system.
- Make vertical slicing an explicit review criterion.
- Use issue refinement and research as collaboration points with product and business stakeholders, not just engineers.
- Standardize vocabulary around issue/task/ticket/card before building too much automation.

## Risks And Constraints

- AI-generated transcripts and artifacts may be wrong and need review.
- Long conversations cause context rot.
- Too many tools, skills, agents, or memory files pollute every request.
- Agents tend to plan horizontal layers unless explicitly pushed toward vertical slices.
- Sub-agents reduce context pollution but can still produce wrong conclusions.
- Durable context stores can become noisy if humans do not curate them.

## Next Actions

- Review Will's public commands, skills, and prompts.
- Read Anthropic's skill-writing guidance.
- Define the smallest useful `KRSPI` workflow for this environment.
- Pick the durable context backend.
- Draft prompts/commands for issue improvement, research, planning, implementation, QA, and critique.
- Add playbook rules for reusable lessons and vertical slicing.
