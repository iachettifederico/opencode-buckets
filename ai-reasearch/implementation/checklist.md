# Implementation Checklist

Use this checklist when converting the research into repository changes or real OpenCode bucket examples.

## Bucket Basics

- Define the bucket purpose.
- Choose the bucket strength level: convenience, practical boundary, or strong boundary.
- Define the expected repositories or paths.
- Define allowed providers.
- Define allowed MCP servers.
- Define allowed custom tools.
- Define which credentials belong in the bucket.
- Define whether sharing should be disabled.
- Decide whether project-local OpenCode config is trusted in this bucket.

## Environment

- Set `OPENCODE_CONFIG`.
- Set `OPENCODE_CONFIG_DIR`.
- Set `XDG_DATA_HOME`.
- Set bucket-specific env-file paths.
- Set `EMACS_SOCKET_NAME` if using Emacs integration.
- Keep env files out of Git.
- Document where credentials are stored.

## Permissions

- Use `permission`, not deprecated `tools` examples.
- Deny unrelated MCP prefixes.
- Deny or ask for external directories.
- Ask before risky bash commands.
- Deny arbitrary editor eval.
- Allow only reviewed wrapper tools.
- Restrict subagents with `permission.task` where useful.
- Restrict skills with `permission.skill` where useful.

## Agents

- Give each agent one clear job.
- Match permissions to that job.
- Prefer read-only reviewers for audit work.
- Avoid broad tool surfaces.
- Document output contracts.

## Skills

- Keep `SKILL.md` concise.
- Use specific trigger descriptions.
- Put long references in sibling files.
- Include validation steps.
- Include examples only when they improve reliability.
- Record provenance if imported from another source.

## Commands

- Use commands for repeated entry points.
- Keep command output contracts explicit.
- Use subtask mode for noisy workflows when appropriate.
- Make commands produce artifacts for long-running work.

## Verification

- Re-read changed docs.
- Check root docs for terminology drift.
- Check environment variable examples for consistency.
- Check permission examples against current OpenCode terminology.
- Check that no doc implies config separation is hard security isolation.
- Check that no example encourages arbitrary editor eval or unbounded autonomy.

## Human Gates

- Require approval before credential changes.
- Require approval before enabling new MCP servers.
- Require approval before adding plugins.
- Require approval before broad filesystem access.
- Require approval before PR creation, git push, deployment, or external side effects.
- Require review before enabling continuous loops.
