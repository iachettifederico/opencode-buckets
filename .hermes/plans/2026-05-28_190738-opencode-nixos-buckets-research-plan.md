# OpenCode NixOS Buckets Research + Planning Session

> Planning only. Do not implement changes in `myNixOS` until each framework/approach has been reviewed independently and Fede chooses a target architecture.

## Goal

Build a comprehensive understanding of `/root/ai/opencode-buckets`, research the moving parts, and turn it into an implementation plan for `https://github.com/iachettifederico/myNixOS`.

The documentation repo remains a documentation hub. The implementation target is `myNixOS`.

## Current Context

### Documentation hub

Path: `/root/ai/opencode-buckets`

Repo guidance:
- Docs-only repository.
- Root docs are currently source of truth:
  - `opencode-tool-buckets.md`
  - `opencode-nix-buckets.md`
  - `opencode-emacs-bridge.md`
- Additional important doc:
  - `opencode-linux-users-buckets.md`
- Keep terminology aligned for:
  - `OPENCODE_CONFIG`
  - `OPENCODE_CONFIG_DIR`
  - `XDG_DATA_HOME`
  - `EMACS_SOCKET_NAME`
  - env files
  - wrapper scripts
- Prefer allowlisted wrappers over arbitrary `emacsclient --eval`.

### Implementation repo

URL: `https://github.com/iachettifederico/myNixOS`

Read-only clone inspected at: `/tmp/myNixOS-readonly`

Current relevant shape:
- Thin flake using `flake-parts` + `import-tree`.
- Reusable modules exported under `flake.nixosModules.*`.
- Current OpenCode module is minimal:
  - `modules/features/ai/opencode.nix`
  - Installs `pkgs-master.opencode` only.
- Active hosts import `self.nixosModules.opencode`:
  - `modules/hosts/my-machine/configuration.nix`
  - `modules/hosts/toph/configuration.nix`
- Existing user pattern includes `fedex` and a separate `ke` user workflow with wrappers/sudo/X display handling. That is useful precedent for OpenCode bucket users.

## What We Need To Understand Independently

### 1. Bucket concept / threat model

Docs:
- `opencode-tool-buckets.md`
- `ai-reasearch/synthesis/opencode-bucket-workflow.md`
- `ai-reasearch/synthesis/recommendations.md`

Questions:
- Are buckets mainly convenience profiles, practical safety boundaries, or strong isolation boundaries?
- Which buckets are needed first: personal/work only, or more granular buckets later?
- What is the acceptable tradeoff between friction and isolation?

Likely conclusion to validate:
- Buckets are context + permission profiles.
- Strong isolation requires OS/container/VM boundaries.
- Do not load the wrong MCP server and trust the model not to use it. Just do not load it.

### 2. Nix devShell bucket approach

Docs:
- `opencode-nix-buckets.md`

Research topics:
- Current OpenCode config/env behavior.
- Whether `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, and `XDG_DATA_HOME` are still correct/current.
- Whether `OPENCODE_TUI_CONFIG` matters.
- Best NixOS shape: devShells, wrapper scripts, NixOS module options, or some combination.

Implementation questions for `myNixOS`:
- Should `modules/features/ai/opencode.nix` only install OpenCode, or also define wrappers/config directories/users?
- Should bucket devShells live in `perSystem` outputs rather than NixOS modules?
- Should host-specific settings live in hosts, or reusable settings in a feature module?

### 3. Separate Linux users approach

Docs:
- `opencode-linux-users-buckets.md`

Research topics:
- NixOS user/group declarations.
- Home permissions (`homeMode = "700"`).
- Shared directory strategy under `/srv/opencode/shared`.
- Sudo wrapper ergonomics and security.
- Whether OpenCode users need GUI/editor access or should stay terminal-only.

Implementation questions for `myNixOS`:
- Add reusable module for `opencode-personal`, `opencode-work`, and `opencode-shared`?
- Follow the existing `ke` user wrapper pattern, or keep OpenCode users non-GUI?
- Avoid adding OpenCode users to powerful groups like `wheel`, `docker`, `networkmanager`, `libvirtd`.

Likely high-leverage default to discuss:
- Separate Linux users for strong-ish practical isolation.
- Private project dirs under each OpenCode user home.
- Shared non-secret docs/tools in `/srv/opencode/shared`.

### 4. OpenCode config, permissions, agents, commands, skills

Docs:
- `ai-reasearch/executive-summary.md`
- `ai-reasearch/synthesis/agent-architecture.md`
- `ai-reasearch/synthesis/developer-workflow.md`
- `ai-reasearch/implementation/proposed-repo-changes.md`
- `ai-reasearch/implementation/checklist.md`

Research topics:
- Current OpenCode directory conventions: `.opencode/agents`, `.opencode/commands`, `.opencode/skills`, `.opencode/tools`, `.opencode/plugins`.
- Current permission syntax. Existing docs say replace deprecated `tools` booleans with `permission` rules.
- How custom tools are exposed and permissioned.
- What belongs in docs hub vs implemented in `myNixOS`.

Implementation questions:
- Should `myNixOS` generate example OpenCode config files declaratively?
- Should `.opencode/` examples stay in documentation only until proven?
- Which agents/commands/skills are actually useful versus framework cosplay? Beware ceremonial YAML confetti.

### 5. Emacs bridge

Docs:
- `opencode-emacs-bridge.md`

Research topics:
- Safe `emacsclient` patterns.
- Named daemon/socket workflows via `EMACS_SOCKET_NAME`.
- How this interacts with separate Linux users.
- Whether GUI cross-user support is worth the complexity.

Implementation questions:
- Start with Emacs auto-revert + Magit only?
- Add allowlisted wrappers like `opencode-emacs-open`, `opencode-emacs-compile`, `opencode-emacs-magit`?
- Should wrappers be generated by NixOS system packages, user packages, or kept as docs examples?
- Avoid generic `emacs_eval` unless deliberately accepted later.

### 6. Multi-repo / workspace management

Docs:
- `mani-multirepo-workspaces.md`

Research topics:
- Whether `mani` helps manage personal/work/multi-repo OpenCode sessions.
- Whether this is needed now or should stay optional.

Likely default:
- Defer until bucket isolation and wrappers work. Nice tool, not foundation.

### 7. Source material / research notes

Docs:
- `will-clark-video-discussion/*`
- `ai-reasearch/source-summaries/*`
- `will-clark-video-discussion/references.md`

Research topics:
- Verify stale/low-confidence links and assumptions.
- Extract only portable concepts.
- Avoid blindly importing Claude Code/Codex patterns into OpenCode.

## Proposed Session Flow

### Phase 1: Inventory and map the docs

Deliverable:
- A concise map of every relevant file and what decision area it informs.

Validation:
- No important markdown doc unclassified.

### Phase 2: External/current research

For each area, verify against current sources:
- OpenCode config/env vars/permission syntax/directory conventions.
- NixOS user/group/home/service/wrapper patterns.
- OpenCode package availability in nixpkgs/master if needed.
- Emacs daemon/socket and cross-user caveats.
- Secret management options: simple env files now, sops-nix/agenix later.

Deliverable:
- Research notes grouped by topic, with confidence levels and links/commands used.

### Phase 3: Discuss each framework independently

Order:
1. Bucket model / threat model.
2. Nix devShell buckets.
3. Separate Linux users.
4. OpenCode config/permissions/agents/commands/skills.
5. Emacs bridge.
6. Multi-repo workspaces.
7. Secret management.

For each:
- What problem it solves.
- Required complexity.
- Fit with Fede's workflow.
- Fit with current `myNixOS` architecture.
- Risks and failure modes.
- Keep / defer / reject decision.

### Phase 4: Choose architecture for first implementation slice

Possible target architectures:

#### Option A: Practical devShell buckets
- Fastest.
- Good config separation.
- Not hard isolation.
- Uses bucket-specific `OPENCODE_CONFIG`, `OPENCODE_CONFIG_DIR`, `XDG_DATA_HOME`, env files, wrappers.

#### Option B: Separate Linux users
- Stronger and cleaner for credential/auth separation.
- More friction.
- Fits NixOS declarative users well.
- Main open question: editor/GUI ergonomics.

#### Option C: Hybrid
- Separate Linux users for personal/work boundary.
- Nix/devShell/wrappers inside each user for project-specific ergonomics.
- Probably best long-term, but implement in small slices.

Recommended initial bias before discussion:
- Option C as direction.
- Implement only the smallest useful slice first:
  1. NixOS users/groups/shared dir.
  2. OpenCode installed for those users.
  3. Basic wrappers.
  4. No Emacs bridge yet beyond documenting constraints.

### Phase 5: Write implementation plan for `myNixOS`

Only after decisions above.

Plan should include:
- Exact files to change.
- Proposed module boundaries.
- Nix snippets.
- Verification commands.
- Rollback plan.
- No secrets committed.
- No broad groups granted casually.

Likely files:
- `modules/features/ai/opencode.nix`
- maybe new `modules/features/ai/opencode-buckets.nix`
- maybe new user modules under `modules/users/opencode-personal/default.nix` and `modules/users/opencode-work/default.nix`
- host imports in `modules/hosts/my-machine/configuration.nix` and/or `modules/hosts/toph/configuration.nix`
- docs under `docs/` if implementation needs project-local explanation

## Open Questions For Fede

1. Do you want separate personal/work users from day one, or start with devShell/wrapper buckets?
2. Should OpenCode bucket users own their own project directories, or should they operate on projects owned by `fedex`?
3. Do you want GUI/editor integration for those users now, or keep them terminal-only first?
4. Which buckets are real today: personal and work, or also experiments/client-specific buckets?
5. Are secrets currently managed manually, or do you want this plan to introduce sops-nix/agenix later?
6. Is `my-machine` the first implementation host, with `toph` later, or should both get the module immediately?

## Non-Goals For This Session

- No implementation in `myNixOS`.
- No secrets handling beyond research/planning.
- No broad OpenCode autonomous framework until the isolation model is chosen.
- No arbitrary Emacs eval bridge.
- No public publishing polish until the architecture is correct.
