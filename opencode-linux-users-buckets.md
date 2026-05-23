# OpenCode Buckets with Separate Linux Users

This document describes how to isolate OpenCode environments by using separate Linux users instead of only using Nix dev shells.

The goal is to prevent personal and work tools, credentials, configs, projects, and auth state from mixing.

## Core Idea

Use one main desktop user and separate OpenCode users:

```text
fedex
  main desktop user
  Emacs, browser, normal daily work

opencode-personal
  owns personal projects
  has personal OpenCode config
  has personal GitHub / ClickUp / MCP credentials

opencode-work
  owns work projects
  has work OpenCode config
  has work GitHub / ClickUp / MCP credentials

opencode-shared group
  only for shared docs, helper scripts, prompts, templates, etc.
```

This gives a stronger boundary than Nix dev shells.

Nix dev shells separate environment.

Linux users separate:

- home directories
- OpenCode config
- OpenCode auth data
- Git config
- SSH keys
- API tokens
- cache directories
- shell history
- project directories
- MCP server configuration

## Why This Is Cleaner

With separate users, each OpenCode bucket can mostly use default paths.

For example:

```text
/home/opencode-personal/.config/opencode
/home/opencode-personal/.local/share/opencode

/home/opencode-work/.config/opencode
/home/opencode-work/.local/share/opencode
```

That means you usually do not need tricks like:

```bash
OPENCODE_CONFIG=...
OPENCODE_CONFIG_DIR=...
XDG_DATA_HOME=...
```

You can still use those later, but separate users make the default behavior already useful.

## Recommended Shape

```text
fedex
  - main desktop session
  - Emacs
  - browser
  - terminal
  - may access shared docs/tools

opencode-personal
  - personal projects only
  - personal OpenCode login/config
  - personal GitHub token
  - personal ClickUp token
  - personal SSH keys

opencode-work
  - work projects only
  - work OpenCode login/config
  - work GitHub token
  - work ClickUp token
  - work SSH keys

/srv/opencode/shared
  - shared docs
  - shared prompts
  - shared templates
  - shared non-secret helper scripts
```

## NixOS Configuration

Example NixOS user and group setup:

```nix
{
  users.groups.opencode-shared = {};

  users.users.opencode-personal = {
    isNormalUser = true;
    description = "OpenCode Personal";
    home = "/home/opencode-personal";
    createHome = true;
    homeMode = "700";
    extraGroups = [ "opencode-shared" ];
  };

  users.users.opencode-work = {
    isNormalUser = true;
    description = "OpenCode Work";
    home = "/home/opencode-work";
    createHome = true;
    homeMode = "700";
    extraGroups = [ "opencode-shared" ];
  };

  users.users.fedex.extraGroups = [
    "opencode-shared"
  ];
}
```

## Why `homeMode = "700"`

`homeMode = "700"` means:

```text
owner can read/write/enter
group cannot access
others cannot access
```

So:

```text
/home/opencode-personal
```

is private to `opencode-personal`.

And:

```text
/home/opencode-work
```

is private to `opencode-work`.

This helps avoid accidental cross-reading of credentials and config files.

## Shared Directory

Use a shared directory outside every user's home.

Recommended:

```text
/srv/opencode/shared
```

Create it:

```bash
sudo mkdir -p /srv/opencode/shared
sudo chgrp opencode-shared /srv/opencode/shared
sudo chmod 2770 /srv/opencode/shared
```

## Why `2770`

```text
2    -> setgid bit
770  -> owner and group can read/write/enter; others get nothing
```

The setgid bit means new files and directories created inside `/srv/opencode/shared` inherit the `opencode-shared` group.

This helps avoid permission problems.

## Suggested Shared Directory Layout

```text
/srv/opencode/shared/
  docs/
  prompts/
  scripts/
  templates/
  notes/
```

Use this shared directory for things like:

- reusable prompts
- OpenCode instructions
- documentation
- non-secret helper scripts
- templates
- notes

Do not put secrets there.

Avoid putting these in the shared directory:

- GitHub tokens
- ClickUp tokens
- API keys
- SSH private keys
- work project files
- personal project files
- client data
- private `.env` files

## Project Ownership

If you do not want to share projects, keep them inside each OpenCode user's home.

Example:

```text
/home/opencode-personal/projects/my-side-project
/home/opencode-personal/projects/pixeldeck
/home/opencode-personal/projects/ruby-experiments

/home/opencode-work/projects/client-app
/home/opencode-work/projects/company-project
```

This is cleaner than shared project directories.

The main desktop user can still interact with generated docs or scripts through:

```text
/srv/opencode/shared
```

## Running OpenCode as Another User

From your main desktop user:

```bash
sudo -iu opencode-personal
cd ~/projects/my-personal-project
opencode
```

For work:

```bash
sudo -iu opencode-work
cd ~/projects/my-work-project
opencode
```

One-shot version:

```bash
sudo -iu opencode-personal -- bash -lc 'cd ~/projects/my-personal-project && opencode'
```

```bash
sudo -iu opencode-work -- bash -lc 'cd ~/projects/my-work-project && opencode'
```

## Wrapper Scripts

You can create wrapper scripts from your main user.

Example:

```bash
# ~/.local/bin/opencode-personal
#!/usr/bin/env bash
exec sudo -iu opencode-personal -- bash -lc 'cd ~/projects && opencode "$@"' bash "$@"
```

Example:

```bash
# ~/.local/bin/opencode-work
#!/usr/bin/env bash
exec sudo -iu opencode-work -- bash -lc 'cd ~/projects && opencode "$@"' bash "$@"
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

## Git Configuration Per User

Each OpenCode user gets its own Git config.

Personal:

```bash
sudo -iu opencode-personal
git config --global user.name "Federico Iachetti"
git config --global user.email "personal@example.com"
```

Work:

```bash
sudo -iu opencode-work
git config --global user.name "Federico Iachetti"
git config --global user.email "work@example.com"
```

Each user also gets its own:

```text
~/.ssh
~/.gitconfig
~/.config/gh
```

That is useful if you use GitHub CLI or SSH-based Git remotes.

## SSH Keys Per User

Create personal key:

```bash
sudo -iu opencode-personal
ssh-keygen -t ed25519 -C "personal-opencode"
```

Create work key:

```bash
sudo -iu opencode-work
ssh-keygen -t ed25519 -C "work-opencode"
```

This keeps SSH access separate.

## OpenCode Config Per User

Because each user has a separate home directory, each gets independent OpenCode config:

```text
/home/opencode-personal/.config/opencode
/home/opencode-work/.config/opencode
```

Each also gets independent OpenCode auth/cache data:

```text
/home/opencode-personal/.local/share/opencode
/home/opencode-work/.local/share/opencode
```

That means personal and work OpenCode auth do not mix by default.

## ClickUp / GitHub / MCP Accounts

Each user can connect to different external accounts.

Personal user:

```text
opencode-personal
  -> personal GitHub
  -> personal ClickUp
  -> personal MCP tools
```

Work user:

```text
opencode-work
  -> work GitHub
  -> work ClickUp
  -> work MCP tools
```

This avoids needing to remember which account is active inside one shared user.

## Emacs Consideration

If your Emacs is running as your main desktop user, and OpenCode runs as `opencode-work` or `opencode-personal`, then Emacs will not automatically have access to those users' private project directories.

That is actually good for isolation.

Possible workflows:

### Option 1: Do not use Emacs for those projects

Run OpenCode in that user's terminal session and use terminal-based tools.

### Option 2: Use Emacs only for shared docs/tools

Keep Emacs as your main user and use it to edit files in:

```text
/srv/opencode/shared
```

### Option 3: Run separate Emacs daemons per OpenCode user

Example:

```bash
sudo -iu opencode-work -- emacs --daemon=opencode-work
sudo -iu opencode-work -- emacsclient -s opencode-work -c
```

Personal:

```bash
sudo -iu opencode-personal -- emacs --daemon=opencode-personal
sudo -iu opencode-personal -- emacsclient -s opencode-personal -c
```

This can work, but GUI apps as another user from your main desktop session may require extra display permissions.

### Option 4: Share specific project directories with groups

Only do this if you actually want your main desktop user to edit those projects.

Since the stated goal is not sharing projects, this is not the preferred default.

## Important Warning About Powerful Groups

Be careful adding OpenCode users to powerful groups.

Avoid casually adding them to:

```text
wheel
docker
networkmanager
libvirtd
```

Especially:

```text
docker
```

Membership in the Docker group is often effectively root-equivalent.

If an OpenCode bucket needs containers, consider:

```text
rootless Docker per OpenCode user
```

or avoid Docker-based MCP servers/tools when possible.

## Security Model

This setup protects against accidental mixing.

It helps prevent:

- personal OpenCode reading work OpenCode config
- work OpenCode reading personal OpenCode config
- personal and work auth files mixing
- using the wrong GitHub token
- using the wrong ClickUp account
- sharing `.env` files accidentally
- sharing SSH keys accidentally

It does not protect against:

- a user with `sudo` access intentionally reading everything
- root access
- manually copying secrets between users
- putting secrets in `/srv/opencode/shared`
- adding both users to overly powerful groups

## Isolation Levels

```text
Level 1: Nix dev shells
  Good environment separation.
  Not strong filesystem isolation.

Level 2: Separate Linux users
  Good config, credential, and filesystem separation.
  Recommended here.

Level 3: Separate Linux users + no shared projects
  Better.
  Only shared bridge is /srv/opencode/shared.

Level 4: Containers
  Stronger process/filesystem boundary.
  More setup.

Level 5: VMs
  Strongest practical isolation.
  More overhead.
```

## Recommended Setup

Use:

```text
1. Main desktop user: fedex
2. OpenCode personal user: opencode-personal
3. OpenCode work user: opencode-work
4. Shared group: opencode-shared
5. Shared directory: /srv/opencode/shared
6. Private homes with mode 700
7. Separate SSH keys and Git config per OpenCode user
8. No shared project directories by default
```

## Suggested First Steps

1. Add the users and group to NixOS.
2. Rebuild.
3. Create `/srv/opencode/shared`.
4. Log into each OpenCode user.
5. Configure Git for each user.
6. Configure SSH or GitHub CLI for each user.
7. Configure OpenCode separately for each user.
8. Connect personal tools from `opencode-personal`.
9. Connect work tools from `opencode-work`.
10. Keep secrets out of `/srv/opencode/shared`.

## Prompt for OpenCode

Use this prompt inside OpenCode to help implement the setup:

```text
I want to isolate OpenCode by using separate Linux users on NixOS.

I want this setup:

- fedex: my main desktop user
- opencode-personal: user for personal OpenCode projects/tools/credentials
- opencode-work: user for work OpenCode projects/tools/credentials
- opencode-shared: group for shared docs, prompts, templates, and non-secret helper scripts
- /srv/opencode/shared: shared directory owned by the shared group

Constraints:
- Do not share project directories by default.
- Each OpenCode user should have a private home directory.
- Home directories should use mode 700.
- Shared files should go in /srv/opencode/shared.
- Shared directory should use group permissions and setgid.
- Do not put secrets in the shared directory.
- Avoid adding OpenCode users to powerful groups like wheel or docker unless absolutely necessary.
- Keep the setup boring, explicit, and easy to debug.

Please help me implement this in my NixOS configuration.

I want:
- NixOS user/group declarations
- commands to create/fix /srv/opencode/shared
- optional wrapper scripts from my main user
- notes for Git config per user
- notes for SSH keys per user
- notes for OpenCode config per user
```

## Final Take

Using separate users is a strong and simple design.

If projects are not shared, this is better than dev shells for your goal.

The recommended architecture is:

```text
Separate Linux users
+ private homes
+ no shared project dirs
+ one shared directory for non-secret docs/tools
+ Linux group only for that shared directory
+ optional wrapper scripts
```
