# Will Clark Video Discussion Session Plan

## Purpose

Use this directory to capture structured notes from the Will Clark video discussion and turn those notes into a concise tutorial/article that can be referenced later.

The working model is collaborative: the user watches or reads the recording, comments on how the process applies to their own development and business workflows, and OpenCode records structured notes and later helps turn them into a reusable deliverable.

## Scope Constraint

OpenCode should work only inside this directory:

```text
will-clark-video-discussion/
```

Do not modify files elsewhere in the repository for this session unless the user explicitly changes the scope.

## Token Usage

Be very mindful of token usage.

Prefer concise status updates, focused reads, and small file edits. Avoid dumping large browser, transcript, or file contents into the main context unless necessary.

## Subagent Rule

Use subagents for high-output, low-value tasks, including:

- Broad file finding
- Grepping/searching many files
- Web research
- Reorganizing large notes
- Producing long draft outputs from stabilized notes
- Identifying gaps or open questions from existing notes

Keep the main thread responsible for:

- Browser interaction
- Live note-taking
- User discussion
- Accuracy checks
- Final review

Do not use a subagent to invent missing details. Subagent output should be reviewed against the notes before being treated as reliable.

## Trigger Word

If the user says `xx`, interpret it as:

```text
Remember to use subagents for high-output and low-value tasks. Avoid cluttering the main context.
```

## Browser And Authentication Rules

The user will authenticate manually in the browser, including any Microsoft login or MFA.

OpenCode must not:

- Ask the user to paste credentials or MFA codes into chat
- Store credentials
- Repeat credentials
- Navigate away without asking
- Download files without asking
- Change sharing, permissions, or session settings without asking

After login, inspect only visible recording-page content needed for note-taking, such as:

- Transcript
- Captions
- Recording metadata
- Visible playback context

If a transcript is available, use it as the primary source. If no transcript is available, take notes from visible playback/captions and the user's guidance.

Leave the authenticated browser session open until the user says the session is done.

## Recommended Files

Use a small number of files:

```text
will-clark-video-discussion/
  session-plan.md
  session-notes.md
  tutorial-draft.md
  final-summary.md
```

### session-notes.md

Source of truth for live notes, observations, and user commentary.

Suggested sections:

```md
# Will Clark Video Discussion Notes

## Source Context

## Will Clark's Process

## Key Principles

## Tools Mentioned

## Workflow Steps Observed

## My Intended Adaptation

## Business/Development Use Cases

## Decisions

## Action Items

## Open Questions

## Tutorial Inputs
```

### tutorial-draft.md

Evolving concise tutorial/article generated from stabilized notes and reviewed by the main thread.

Suggested sections:

```md
# Tutorial Draft

## Purpose

## When To Use This Process

## Prerequisites

## Step-By-Step Workflow

## Example Usage

## Adaptations For My Workflow

## Risks And Constraints

## Next Actions
```

### final-summary.md

Clean final summary after the session ends.

Suggested sections:

```md
# Final Summary

## Main Takeaways

## Decisions

## Action Items

## Open Questions

## Useful Follow-Ups
```

## Recommended Workflow

1. Capture live notes in `session-notes.md`.
2. At natural breaks, create short checkpoint summaries.
3. Let the user correct or clarify the checkpoint.
4. Use a subagent only after enough stable notes exist to draft or update `tutorial-draft.md`.
5. Review the tutorial draft against the notes.
6. At the end, produce `final-summary.md` with the clean summary and action-item list.

## Critical Guidance

Separate these concepts clearly:

- What Will Clark actually does or recommends
- What the user wants to adopt or adapt
- Speculative ideas to explore later

If evidence is weak, say so. Do not smooth over uncertainty just to make the tutorial read better.
