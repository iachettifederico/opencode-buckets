# Developer Workflow

The best workflow pattern across the references is simple:

```text
Explore -> Plan -> Implement -> Verify -> Review -> Summarize
```

For larger work, split this into explicit artifacts and human gates.

## 1. Explore

Goal: understand the current system before changing it.

Recommended behavior:

- Read relevant local instructions first.
- Search narrowly before broad research.
- Use read-only subagents for broad source review, noisy logs, or multiple independent areas.
- Capture important findings in a research note when work will continue later.

Output:

- Key files.
- Relevant constraints.
- Unknowns.
- Risks.

## 2. Plan

Goal: decide the smallest correct change.

Recommended behavior:

- Keep the plan short unless the task is large.
- Identify files to change.
- Identify verification steps.
- Ask the user only when a decision materially affects outcome or risk.

Output:

- Implementation approach.
- Verification plan.
- Open questions.

## 3. Implement

Goal: make the smallest durable change.

Recommended behavior:

- Preserve existing style and terminology.
- Do not add backward compatibility unless there is a concrete need.
- Do not broaden permissions or tool access as a convenience.
- Keep generated artifacts organized and source-controlled when useful.

Output:

- Edited files.
- New artifacts.

## 4. Verify

Goal: prove the change is correct enough for its context.

For this documentation repository, verification usually means:

- Re-read changed docs.
- Check overlapping docs for terminology drift.
- Check examples for consistent variables.
- Inspect `git diff` when preparing final summary or commits.

If this repo later gains scripts or tests, commands should include those checks explicitly.

## 5. Review

Goal: catch contradictions, overclaims, and safety regressions.

Useful review dimensions:

- Does the doc imply config separation is a hard sandbox?
- Are `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, and `XDG_DATA_HOME` aligned?
- Are env files and credentials handled safely?
- Are MCP servers and custom tools allowlisted?
- Are editor integrations restricted to wrappers?
- Are subagents and skills scoped clearly?

## 6. Summarize

Goal: leave a useful handoff.

A good final summary includes:

- What changed.
- Why it changed.
- Verification performed.
- Remaining risks or next actions.

## When To Use Subagents

Use subagents when the work is high-output and low-value for the main context:

- Fetching and summarizing many web pages.
- Broad source searches.
- Large transcript analysis.
- Independent review passes.
- Drafting from stabilized notes.

Keep the main thread responsible for:

- User discussion.
- Accuracy decisions.
- Final synthesis.
- File organization.
- Scope control.

## Optional Continuous Loops

Ralph-style continuous loops should be optional and disabled by default.

Only use them when all are true:

- Work is bounded and low risk.
- There is an objective verification command.
- There are cost, duration, and iteration caps.
- Each iteration has fresh or compacted context.
- Logs and artifacts are persisted.
- A human reviews before merge, deployment, or external side effects.
