# OpenCode Tool Buckets

This document describes how to separate OpenCode access between different contexts, such as personal projects and work projects, so tools like GitHub, ClickUp, and other MCP integrations do not accidentally mix credentials or data.

## Goal

Create isolated OpenCode "buckets" like this:

```text
OpenCode personal run
  -> personal OpenCode config
  -> personal GitHub token
  -> personal ClickUp token
  -> personal MCP servers only

OpenCode work run
  -> work OpenCode config
  -> work GitHub token
  -> work ClickUp token
  -> work MCP servers only
```

The main idea is:

- Use a separate OpenCode config per context.
- Use separate environment files for credentials.
- Only enable the tools that belong to that context.
- Avoid loading personal and work tools in the same OpenCode session.

## Important warning

Config isolation is easy. Credential isolation is the part that needs care.

OpenCode can use different configs through `OPENCODE_CONFIG`, but provider credentials and MCP OAuth credentials may still be stored in shared OpenCode state under the same Linux user.

So for strong isolation, do not rely only on different config files. Use one of these stronger isolation strategies:

- Separate Linux users.
- Separate containers.
- Separate VMs.
- Separate home directories.

For normal practical use, separate configs plus separate environment files are usually good enough, as long as you avoid OAuth flows that write shared credentials.

## Recommended practical setup

Create two wrapper commands:

```text
opencode-personal
opencode-work
```

Each wrapper loads a different environment file and a different OpenCode config.

## Directory structure

Suggested layout:

```text
~/.config/opencode/
  profiles/
    personal.json
    work.json

~/.secrets/opencode/
  personal.env
  work.env

~/.local/bin/
  opencode-personal
  opencode-work
```

## Personal environment file

Create:

```bash
~/.secrets/opencode/personal.env
```

Example:

```bash
GITHUB_PERSONAL_TOKEN="your-personal-github-token"
CLICKUP_PERSONAL_TOKEN="your-personal-clickup-token"
```

Then lock down permissions:

```bash
chmod 600 ~/.secrets/opencode/personal.env
```

## Work environment file

Create:

```bash
~/.secrets/opencode/work.env
```

Example:

```bash
GITHUB_WORK_TOKEN="your-work-github-token"
CLICKUP_WORK_TOKEN="your-work-clickup-token"
```

Then lock down permissions:

```bash
chmod 600 ~/.secrets/opencode/work.env
```

## Personal wrapper script

Create:

```bash
~/.local/bin/opencode-personal
```

Content:

```bash
#!/usr/bin/env bash
set -euo pipefail

set -a
source "$HOME/.secrets/opencode/personal.env"
set +a

OPENCODE_CONFIG="$HOME/.config/opencode/profiles/personal.json" opencode "$@"
```

Make it executable:

```bash
chmod +x ~/.local/bin/opencode-personal
```

## Work wrapper script

Create:

```bash
~/.local/bin/opencode-work
```

Content:

```bash
#!/usr/bin/env bash
set -euo pipefail

set -a
source "$HOME/.secrets/opencode/work.env"
set +a

OPENCODE_CONFIG="$HOME/.config/opencode/profiles/work.json" opencode "$@"
```

Make it executable:

```bash
chmod +x ~/.local/bin/opencode-work
```

## Personal OpenCode config

Create:

```bash
~/.config/opencode/profiles/personal.json
```

Example:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "github_personal": {
      "type": "local",
      "command": [
        "docker",
        "run",
        "-i",
        "--rm",
        "ghcr.io/github/github-mcp-server"
      ],
      "environment": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "{env:GITHUB_PERSONAL_TOKEN}"
      },
      "enabled": true
    },
    "clickup_personal": {
      "type": "local",
      "command": [
        "npx",
        "-y",
        "YOUR_CLICKUP_MCP_SERVER"
      ],
      "environment": {
        "CLICKUP_API_TOKEN": "{env:CLICKUP_PERSONAL_TOKEN}"
      },
      "enabled": true
    }
  }
}
```

Replace `YOUR_CLICKUP_MCP_SERVER` with the actual ClickUp MCP server package or command you decide to use.

## Work OpenCode config

Create:

```bash
~/.config/opencode/profiles/work.json
```

Example:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "github_work": {
      "type": "local",
      "command": [
        "docker",
        "run",
        "-i",
        "--rm",
        "ghcr.io/github/github-mcp-server"
      ],
      "environment": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "{env:GITHUB_WORK_TOKEN}"
      },
      "enabled": true
    },
    "clickup_work": {
      "type": "local",
      "command": [
        "npx",
        "-y",
        "YOUR_CLICKUP_MCP_SERVER"
      ],
      "environment": {
        "CLICKUP_API_TOKEN": "{env:CLICKUP_WORK_TOKEN}"
      },
      "enabled": true
    }
  }
}
```

Replace `YOUR_CLICKUP_MCP_SERVER` with the actual ClickUp MCP server package or command you decide to use.

## Usage

For personal projects:

```bash
cd ~/projects/personal/some-project
opencode-personal
```

For work projects:

```bash
cd ~/projects/work/some-client-project
opencode-work
```

## Safer rule

Do not put both personal and work MCP servers in the same config.

Avoid this:

```json
{
  "mcp": {
    "github_personal": {},
    "github_work": {},
    "clickup_personal": {},
    "clickup_work": {}
  }
}
```

Prefer this:

```text
personal.json -> only personal tools
work.json     -> only work tools
```

This reduces the chance that the model uses the wrong tool by mistake.

## Optional extra safety with tool disabling

OpenCode supports tool configuration. MCP tools are usually prefixed by the MCP server name, so you can disable groups of tools by pattern.

Example idea:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "tools": {
    "github_work_*": false,
    "clickup_work_*": false
  }
}
```

However, this should be a secondary safety net. The better approach is to not load the wrong tools in the first place.

## Strong isolation option

For strict separation, use different Linux users:

```text
fede-personal
fede-work
```

Each user gets a different home directory, different OpenCode auth files, different configs, and different secrets.

Example:

```bash
sudo useradd -m fede-personal
sudo useradd -m fede-work
```

Then run OpenCode from the correct user account.

This is more annoying, but much safer for client or employer data.

## Container isolation option

Another strong option is to run OpenCode inside containers with different mounted config/secrets directories.

Example concept:

```text
personal container
  mounts ~/.config/opencode-personal
  mounts ~/.secrets/opencode/personal.env
  has access only to personal project directories

work container
  mounts ~/.config/opencode-work
  mounts ~/.secrets/opencode/work.env
  has access only to work project directories
```

This is a good middle ground between convenience and safety.

## Project-local config option

For extra convenience, each project can also include its own OpenCode config.

Example:

```text
~/projects/personal/my-app/opencode.json
~/projects/work/client-app/opencode.json
```

This can help OpenCode automatically load project-specific instructions and tool settings.

But avoid committing secrets to the repo. Keep credentials in env files or a secret manager.

## Suggested final setup

Start with this:

```text
~/.local/bin/opencode-personal
~/.local/bin/opencode-work

~/.config/opencode/profiles/personal.json
~/.config/opencode/profiles/work.json

~/.secrets/opencode/personal.env
~/.secrets/opencode/work.env
```

Then later, if needed, upgrade to:

```text
separate Linux users
```

or:

```text
separate containers
```

## Checklist

- [ ] Create personal env file.
- [ ] Create work env file.
- [ ] Add only personal tokens to `personal.env`.
- [ ] Add only work tokens to `work.env`.
- [ ] Create `personal.json` OpenCode config.
- [ ] Create `work.json` OpenCode config.
- [ ] Add only personal MCP servers to `personal.json`.
- [ ] Add only work MCP servers to `work.json`.
- [ ] Create `opencode-personal` wrapper.
- [ ] Create `opencode-work` wrapper.
- [ ] Run personal OpenCode only inside personal projects.
- [ ] Run work OpenCode only inside work projects.
- [ ] Consider separate Linux users or containers for strict isolation.

## Prompt to give OpenCode

Use this prompt inside OpenCode:

```text
I want to set up OpenCode with isolated tool buckets.

Goal:
- One bucket for personal work.
- One bucket for professional/client work.
- Personal tools must not be available in work sessions.
- Work tools must not be available in personal sessions.
- Use separate OpenCode config files.
- Use separate env files for credentials.
- Use wrapper scripts named opencode-personal and opencode-work.

Please inspect this machine and help me implement the setup described in this Markdown file.

Important rules:
- Do not put secrets in Git.
- Do not mix work and personal MCP servers in the same config.
- Prefer environment variables for tokens.
- Ask before changing global OpenCode auth files.
- Make the setup easy to use from the terminal.
```
