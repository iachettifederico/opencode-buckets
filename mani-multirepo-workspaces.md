# Mani Multi-Repo Workspaces

`mani` is a CLI for managing multiple Git repositories from a central workspace file.

It is useful when a product spans separate repos but you want a monorepo-like working directory for research, planning, scripting, and AI-agent workflows.

## Why It Matters

- Keeps repos separate while giving tools one parent workspace to inspect.
- Helps agents reason across backend, frontend, mobile, shared libraries, and service repos together.
- Supports cross-repo commands such as status checks, tests, and scripted maintenance.
- Fits AI workflows where the harness starts one level above several child repos.

## Official Links

- [Mani official docs](https://manicli.com/)
- [GitHub: alajmo/mani](https://github.com/alajmo/mani)
- [Installation docs](https://manicli.com/installation/)
- [Config docs](https://manicli.com/config/)
- [Commands docs](https://manicli.com/commands/)
- [Project background](https://manicli.com/project-background/)

## Basic Shape

Create a parent workspace with a `mani.yaml` file. Each project points to a separate Git repo and path.

```yaml
projects:
  api:
    path: backend/api
    url: git@github.com:org/api.git
    tags: [backend, rails]

  web:
    path: frontend/web
    url: git@github.com:org/web.git
    tags: [frontend, react]

  mobile:
    path: apps/mobile
    url: git@github.com:org/mobile.git
    tags: [mobile]

tasks:
  status:
    desc: Show git status
    cmd: git status -s

  test:
    desc: Run tests
    cmd: ./bin/test
```

## Common Commands

```sh
mani sync
mani list projects
mani exec --all git status
mani run status --all
mani run test --tags frontend
```

## AI Workflow Pattern

1. Create a parent workspace repo or directory.
2. Define child repos in `mani.yaml`.
3. Run `mani sync` to clone/update the repos.
4. Start OpenCode, Claude Code, Codex, or another AI harness from the parent directory.
5. Let the agent research across repos while preserving separate Git histories and remotes.

This gives a "fake monorepo" view without forcing a real monorepo migration.
