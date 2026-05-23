# OpenCode Buckets with Nix Dev Shells

This document describes how to use Nix to create isolated OpenCode “buckets” for different contexts, such as personal projects and work projects.

The goal is to avoid mixing credentials, tools, MCP servers, and configuration between contexts.

## Goal

We want this kind of separation:

```text
OpenCode personal bucket
  -> personal OpenCode config
  -> personal GitHub token
  -> personal ClickUp token
  -> personal MCP servers
  -> personal OpenCode auth data

OpenCode work bucket
  -> work OpenCode config
  -> work GitHub token
  -> work ClickUp token
  -> work MCP servers
  -> work OpenCode auth data
```

The main idea is to use **Nix dev shells** to define separate OpenCode environments.

Each shell should set:

- `OPENCODE_CONFIG`
- `OPENCODE_CONFIG_DIR`
- `XDG_DATA_HOME`
- bucket-specific API tokens
- bucket-specific package/tool availability

## Why Nix Dev Shells Help

A Nix dev shell can provide:

- A reproducible environment
- A clear boundary between personal and work tooling
- Different environment variables per bucket
- Different OpenCode config files per bucket
- Different MCP tool configurations per bucket
- Optional integration with `direnv` so the right bucket loads automatically per repo

Important: a Nix dev shell is **not a security sandbox**. It separates environment/configuration, but processes inside the shell can still read normal files available to the user.

For stronger isolation, use separate Linux users, containers, or VMs.

## Recommended Layers

Use three layers:

```text
Layer 1: Nix devShell
  Sets packages, OPENCODE_CONFIG, OPENCODE_CONFIG_DIR, XDG_DATA_HOME

Layer 2: OpenCode config
  Enables only the MCP servers/tools for that bucket

Layer 3: Secret management
  Provides the correct GitHub/ClickUp/API tokens
```

## Directory Structure

Suggested structure:

```text
~/.config/opencode/
  buckets/
    personal/
      opencode.jsonc
    work/
      opencode.jsonc

~/.local/share/
  opencode-buckets/
    personal/
    work/

~/.secrets/
  opencode/
    personal.env
    work.env
```

If you use `sops-nix` or `agenix`, the secrets may live somewhere else. The structure above is just a simple starting point.

## Environment Files

Example personal environment file:

```bash
# ~/.secrets/opencode/personal.env

export GITHUB_PERSONAL_TOKEN="..."
export CLICKUP_PERSONAL_TOKEN="..."
```

Example work environment file:

```bash
# ~/.secrets/opencode/work.env

export GITHUB_WORK_TOKEN="..."
export CLICKUP_WORK_TOKEN="..."
```

Set restrictive permissions:

```bash
chmod 600 ~/.secrets/opencode/personal.env
chmod 600 ~/.secrets/opencode/work.env
```

## Example Flake

Here is a possible `flake.nix` with two OpenCode dev shells.

```nix
{
  description = "OpenCode bucket environments";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      system = "x86_64-linux";
      pkgs = import nixpkgs { inherit system; };
    in
    {
      devShells.${system}.opencode-personal = pkgs.mkShell {
        packages = with pkgs; [
          opencode
          nodejs
          git
          jq
        ];

        shellHook = ''
          export OPENCODE_BUCKET=personal

          export OPENCODE_CONFIG="$HOME/.config/opencode/buckets/personal/opencode.jsonc"
          export OPENCODE_CONFIG_DIR="$HOME/.config/opencode/buckets/personal"

          # Important: keeps OpenCode auth data separate per bucket.
          export XDG_DATA_HOME="$HOME/.local/share/opencode-buckets/personal"

          if [ -f "$HOME/.secrets/opencode/personal.env" ]; then
            set -a
            source "$HOME/.secrets/opencode/personal.env"
            set +a
          fi

          echo "OpenCode bucket: personal"
          echo "Config: $OPENCODE_CONFIG"
          echo "Data: $XDG_DATA_HOME"
          echo "Run: opencode"
        '';
      };

      devShells.${system}.opencode-work = pkgs.mkShell {
        packages = with pkgs; [
          opencode
          nodejs
          git
          jq
        ];

        shellHook = ''
          export OPENCODE_BUCKET=work

          export OPENCODE_CONFIG="$HOME/.config/opencode/buckets/work/opencode.jsonc"
          export OPENCODE_CONFIG_DIR="$HOME/.config/opencode/buckets/work"

          # Important: keeps OpenCode auth data separate per bucket.
          export XDG_DATA_HOME="$HOME/.local/share/opencode-buckets/work"

          if [ -f "$HOME/.secrets/opencode/work.env" ]; then
            set -a
            source "$HOME/.secrets/opencode/work.env"
            set +a
          fi

          echo "OpenCode bucket: work"
          echo "Config: $OPENCODE_CONFIG"
          echo "Data: $XDG_DATA_HOME"
          echo "Run: opencode"
        '';
      };
    };
}
```

Run either environment with:

```bash
nix develop .#opencode-personal
```

or:

```bash
nix develop .#opencode-work
```

## Why `XDG_DATA_HOME` Matters

OpenCode may store auth/session data under the user data directory.

If all buckets use the same default data directory, they may accidentally share auth state.

So this:

```bash
export XDG_DATA_HOME="$HOME/.local/share/opencode-buckets/personal"
```

and this:

```bash
export XDG_DATA_HOME="$HOME/.local/share/opencode-buckets/work"
```

help keep the stored auth state separate.

This does not make it a full sandbox, but it reduces accidental cross-contamination.

## Example OpenCode Personal Config

```jsonc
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

## Example OpenCode Work Config

```jsonc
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

## Optional Wrapper Scripts

Instead of typing `nix develop` manually, create wrappers.

```bash
# ~/.local/bin/opencode-personal
#!/usr/bin/env bash
exec nix develop ~/path/to/opencode-buckets-flake#opencode-personal -c opencode "$@"
```

```bash
# ~/.local/bin/opencode-work
#!/usr/bin/env bash
exec nix develop ~/path/to/opencode-buckets-flake#opencode-work -c opencode "$@"
```

Make them executable:

```bash
chmod +x ~/.local/bin/opencode-personal
chmod +x ~/.local/bin/opencode-work
```

Then run:

```bash
opencode-personal
```

or:

```bash
opencode-work
```

## Optional Direnv Integration

If you want the right bucket to activate automatically when entering a project, use `direnv` with `nix-direnv`.

For a personal repo:

```bash
echo 'use flake ~/path/to/opencode-buckets-flake#opencode-personal' > .envrc
direnv allow
```

For a work repo:

```bash
echo 'use flake ~/path/to/opencode-buckets-flake#opencode-work' > .envrc
direnv allow
```

Now when you `cd` into the repo, the matching OpenCode bucket activates automatically.

## Secret Management Options

Do not put tokens directly in your flake.

Possible options:

### Simple local env files

Good enough for a quick start:

```text
~/.secrets/opencode/personal.env
~/.secrets/opencode/work.env
```

Pros:

- Simple
- Easy to understand
- Works immediately

Cons:

- Not declarative
- Not encrypted by Nix
- Needs careful permissions

### sops-nix

Good if you already use NixOS and want encrypted secrets managed declaratively.

Use it to decrypt tokens into files with restrictive permissions, then load those files from the dev shell.

### agenix

Another good encrypted-secret option for NixOS.

Same idea: keep encrypted secrets in your Nix config and decrypt them on the target machine.

## Isolation Levels

```text
Level 1: Nix dev shells
  Good for config separation.
  Good for preventing accidental mixing.
  Not a security sandbox.

Level 2: Nix dev shells + separate XDG_DATA_HOME + separate secrets
  Better.
  Recommended starting point.

Level 3: Separate Linux users
  Stronger.
  Good if work and personal data must never mix.

Level 4: Containers
  Stronger filesystem/process boundary.
  More setup work.

Level 5: VMs
  Strongest practical boundary.
  Best when client/work isolation is critical.
```

## Recommended Starting Point

Start with this:

```bash
nix develop .#opencode-personal
nix develop .#opencode-work
```

Then add:

```text
1. Separate OpenCode config files
2. Separate XDG_DATA_HOME per bucket
3. Separate token files
4. Separate MCP servers per bucket
5. direnv per repo
```

That gives you a clean, practical setup without overengineering.

## Prompt for OpenCode

Use this prompt inside OpenCode to help implement the setup:

```text
I want to create isolated OpenCode buckets using Nix dev shells.

I need two buckets:

1. personal
2. work

Each bucket should have:
- its own OpenCode config
- its own OPENCODE_CONFIG
- its own OPENCODE_CONFIG_DIR
- its own XDG_DATA_HOME
- its own GitHub token env var
- its own ClickUp token env var
- its own MCP server config
- no accidental access to the other bucket's credentials or tools

Please inspect this repository and help me implement:
- a flake.nix with devShells for opencode-personal and opencode-work
- optional wrapper scripts
- optional direnv integration
- safe loading of secrets from local env files
- example OpenCode config files for both buckets

Important:
- Do not put secrets directly into Nix files.
- Keep personal and work configs separate.
- Prefer boring, explicit, easy-to-debug setup over clever abstractions.
```

## Final Notes

The best practical setup is:

```text
Nix devShell
+ separate OpenCode config
+ separate XDG_DATA_HOME
+ separate secrets
+ direnv per repo
```

Use separate Linux users, containers, or VMs only if you need stronger security guarantees.
