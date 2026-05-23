# Driving Emacs from OpenCode

This document describes ways to make OpenCode interact with a running Emacs instance.

The goal is to use Emacs as the live development UI while OpenCode acts as an AI pair programmer that can inspect, edit, run commands, and optionally trigger useful Emacs workflows.

## Core Idea

The simplest mental model is:

```text
OpenCode edits files and runs commands
Emacs displays the project, reloads changed files, runs LSP, shows diffs, and handles navigation
```

A more advanced model is:

```text
OpenCode
  -> custom tool / shell script / MCP server
  -> emacsclient
  -> running Emacs instance
```

The safest bridge is usually `emacsclient`.

## Recommended Progression

Start simple and add more power gradually.

```text
Level 1:
  OpenCode edits files.
  Emacs auto-reverts changed buffers.

Level 2:
  OpenCode can call small allowlisted emacsclient wrapper scripts.

Level 3:
  OpenCode custom tools call those wrapper scripts.

Level 4:
  OpenCode talks to an Emacs MCP server.

Level 5:
  OpenCode can evaluate arbitrary Elisp.
  This is powerful but risky.
```

The recommended starting point is **Level 1 + Level 2**.

## Level 1: Let Emacs Follow File Changes

This is the safest setup.

OpenCode edits files normally. Emacs notices the files changed and reloads them.

In Emacs:

```elisp
(global-auto-revert-mode 1)
(setq global-auto-revert-non-file-buffers t)
```

This works well with:

- `magit`
- `eglot`
- `ruby-lsp`
- `rspec-mode`
- `project.el`
- `consult`
- `vterm`
- `eat`
- `compilation-mode`

Typical workflow:

```text
1. Open the project in Emacs.
2. Run OpenCode in a terminal, vterm, eat, or external terminal.
3. Let OpenCode modify files.
4. Emacs auto-reverts changed buffers.
5. Use Magit to review changes.
6. Use RSpec/compilation-mode to run tests.
```

## Level 2: Use emacsclient as a Bridge

`emacsclient` can send commands to a running Emacs server.

First, make sure the Emacs server is running.

In Emacs:

```elisp
(require 'server)
(unless (server-running-p)
  (server-start))
```

Or if using a daemon:

```bash
emacs --daemon
```

Then you can call:

```bash
emacsclient -n path/to/file.rb
```

Open a file at a specific line:

```bash
emacsclient -n +42 app/models/user.rb
```

Evaluate a small Emacs Lisp expression:

```bash
emacsclient --eval '(message "Hello from OpenCode")'
```

## Important Safety Rule

Avoid giving OpenCode unrestricted access to this:

```bash
emacsclient --eval "$ANYTHING_THE_MODEL_GENERATES"
```

That effectively lets the agent execute arbitrary Emacs Lisp inside your editor.

Prefer small allowlisted scripts like:

```text
emacs-open-file
emacs-run-rspec
emacs-magit-status
emacs-project-find-file
emacs-message
```

This gives OpenCode useful capabilities without handing it a raw Elisp execution socket.

## Suggested Wrapper Scripts

Put scripts somewhere like:

```text
~/.local/bin/opencode-emacs-open
~/.local/bin/opencode-emacs-rspec
~/.local/bin/opencode-emacs-compile
~/.local/bin/opencode-emacs-magit
~/.local/bin/opencode-emacs-message
```

Make them executable:

```bash
chmod +x ~/.local/bin/opencode-emacs-*
```

## Script: Open a File

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-open

set -euo pipefail

file="${1:?file required}"
line="${2:-1}"

emacsclient -n +"$line" "$file"
```

Usage:

```bash
opencode-emacs-open app/models/user.rb 42
```

## Script: Run RSpec in Emacs Compilation Mode

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-rspec

set -euo pipefail

target="${1:-spec}"

escaped_target="$(printf '%s' "$target" | sed 's/"/\"/g')"

emacsclient --eval "(compile "bundle exec rspec ${escaped_target}")"
```

Usage:

```bash
opencode-emacs-rspec spec/models/user_spec.rb
```

## Script: Run Any Compile Command

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-compile

set -euo pipefail

command="${*:?command required}"

escaped_command="$(printf '%s' "$command" | sed 's/"/\"/g')"

emacsclient --eval "(compile "${escaped_command}")"
```

Usage:

```bash
opencode-emacs-compile bundle exec rspec
```

## Script: Open Magit Status

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-magit

set -euo pipefail

directory="${1:-$(pwd)}"

escaped_directory="$(printf '%s' "$directory" | sed 's/"/\"/g')"

emacsclient --eval "(magit-status "${escaped_directory}")"
```

Usage:

```bash
opencode-emacs-magit
```

## Script: Send a Message to Emacs

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-message

set -euo pipefail

message="${*:?message required}"

escaped_message="$(printf '%s' "$message" | sed 's/"/\"/g')"

emacsclient --eval "(message "OpenCode: ${escaped_message}")"
```

Usage:

```bash
opencode-emacs-message "Finished editing the service object"
```

## Script: Revert All Buffers

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-revert

set -euo pipefail

emacsclient --eval '(global-auto-revert-mode 1)'
emacsclient --eval '(auto-revert-buffers)'
```

Usage:

```bash
opencode-emacs-revert
```

## Safer Alternative: Define Elisp Functions First

Instead of putting complex Elisp directly inside shell scripts, define a small Emacs package with safe functions.

Example:

```elisp
;;; opencode-bridge.el --- Small bridge for OpenCode -*- lexical-binding: t; -*-

(defun opencode-bridge-open-file (file &optional line)
  "Open FILE at LINE."
  (find-file file)
  (when line
    (goto-char (point-min))
    (forward-line (1- line))))

(defun opencode-bridge-run-rspec (target)
  "Run RSpec TARGET using compilation-mode."
  (compile (format "bundle exec rspec %s" target)))

(defun opencode-bridge-magit-status (&optional directory)
  "Open Magit status for DIRECTORY."
  (magit-status (or directory default-directory)))

(defun opencode-bridge-message (message)
  "Show MESSAGE from OpenCode."
  (message "OpenCode: %s" message))

(provide 'opencode-bridge)
```

Then wrappers can call these specific functions:

```bash
emacsclient --eval '(opencode-bridge-message "hello")'
```

This is cleaner than generating arbitrary Elisp from shell scripts.

## Level 3: Expose Scripts as OpenCode Custom Tools

Once the scripts work, expose them to OpenCode as custom tools.

Conceptually:

```text
OpenCode custom tool
  -> calls shell script
  -> shell script calls emacsclient
  -> running Emacs reacts
```

Useful custom tools:

```text
emacs_open_file(file, line)
emacs_run_rspec(target)
emacs_compile(command)
emacs_magit_status(directory)
emacs_message(message)
```

Keep them small and explicit.

Avoid a generic tool like:

```text
emacs_eval(elisp)
```

unless you trust the full chain and understand the risk.

## Level 4: Use an Emacs MCP Server

There are Emacs MCP server projects that expose Emacs functionality to AI tools.

This can provide deeper integration, like:

- reading buffers
- modifying buffers
- running Elisp
- interacting with Emacs state
- navigating open projects

This is powerful, but it is also easier to over-permission.

Recommended approach:

```text
Start with wrapper scripts.
Only move to MCP if the simple bridge is not enough.
```

## Bucket Integration with Nix

This fits nicely with OpenCode buckets.

Example buckets:

```text
personal OpenCode bucket
  -> personal OpenCode config
  -> personal MCP/tools
  -> personal Emacs bridge

work OpenCode bucket
  -> work OpenCode config
  -> work MCP/tools
  -> work Emacs bridge
```

You can use the same wrapper scripts in both buckets, or create bucket-specific scripts.

## Separate Emacs Servers Per Bucket

For stronger separation, run separate Emacs server sockets.

Example:

```bash
export EMACS_SOCKET_NAME=opencode-personal
```

or:

```bash
export EMACS_SOCKET_NAME=opencode-work
```

Then wrappers can use:

```bash
emacsclient -s "$EMACS_SOCKET_NAME" -n +"$line" "$file"
```

Example updated open script:

```bash
#!/usr/bin/env bash
# ~/.local/bin/opencode-emacs-open

set -euo pipefail

file="${1:?file required}"
line="${2:-1}"
socket="${EMACS_SOCKET_NAME:-server}"

emacsclient -s "$socket" -n +"$line" "$file"
```

This allows:

```text
personal OpenCode -> personal Emacs server
work OpenCode     -> work Emacs server
```

## Nix Dev Shell Example

A dev shell can set the Emacs socket name per bucket.

```nix
devShells.x86_64-linux.opencode-personal = pkgs.mkShell {
  packages = with pkgs; [
    opencode
    emacs
    git
  ];

  shellHook = ''
    export OPENCODE_BUCKET=personal
    export EMACS_SOCKET_NAME=opencode-personal

    export OPENCODE_CONFIG="$HOME/.config/opencode/buckets/personal/opencode.jsonc"
    export OPENCODE_CONFIG_DIR="$HOME/.config/opencode/buckets/personal"
    export XDG_DATA_HOME="$HOME/.local/share/opencode-buckets/personal"

    echo "OpenCode bucket: personal"
    echo "Emacs socket: $EMACS_SOCKET_NAME"
  '';
};
```

Work bucket:

```nix
devShells.x86_64-linux.opencode-work = pkgs.mkShell {
  packages = with pkgs; [
    opencode
    emacs
    git
  ];

  shellHook = ''
    export OPENCODE_BUCKET=work
    export EMACS_SOCKET_NAME=opencode-work

    export OPENCODE_CONFIG="$HOME/.config/opencode/buckets/work/opencode.jsonc"
    export OPENCODE_CONFIG_DIR="$HOME/.config/opencode/buckets/work"
    export XDG_DATA_HOME="$HOME/.local/share/opencode-buckets/work"

    echo "OpenCode bucket: work"
    echo "Emacs socket: $EMACS_SOCKET_NAME"
  '';
};
```

## Starting Named Emacs Servers

You can start named Emacs daemons like this:

```bash
emacs --daemon=opencode-personal
```

```bash
emacs --daemon=opencode-work
```

Then connect:

```bash
emacsclient -s opencode-personal -c
```

```bash
emacsclient -s opencode-work -c
```

## Suggested Initial Setup

Start with this:

```text
1. Enable global-auto-revert-mode in Emacs.
2. Run OpenCode normally in a project.
3. Review changes in Magit.
4. Add emacsclient wrapper scripts.
5. Let OpenCode call those scripts.
6. Later, expose them as OpenCode custom tools.
7. Only then consider a full Emacs MCP server.
```

## Good First Scripts

Implement these first:

```text
opencode-emacs-open
opencode-emacs-rspec
opencode-emacs-compile
opencode-emacs-magit
opencode-emacs-message
```

Avoid this at first:

```text
opencode-emacs-eval
```

## Prompt for OpenCode

Use this prompt inside OpenCode:

```text
I want to let OpenCode interact with my running Emacs instance safely.

Please help me implement a small emacsclient bridge.

Goals:
- OpenCode should be able to open files in Emacs.
- OpenCode should be able to open a file at a specific line.
- OpenCode should be able to run RSpec through Emacs compilation-mode.
- OpenCode should be able to run a generic compile command through Emacs compilation-mode.
- OpenCode should be able to open Magit status.
- OpenCode should be able to send a status message to Emacs.

Constraints:
- Do not give OpenCode unrestricted arbitrary Elisp eval.
- Prefer small allowlisted shell scripts.
- Scripts should use emacsclient.
- Scripts should support EMACS_SOCKET_NAME when present.
- Scripts should fail clearly when required args are missing.
- Keep the implementation boring and easy to debug.

Please create:
- shell scripts under scripts/opencode-emacs/
- an optional Emacs Lisp file defining safe bridge functions
- documentation explaining how to use the scripts
- examples for personal/work buckets using different EMACS_SOCKET_NAME values
```

## Security Notes

Be careful with this:

```bash
emacsclient --eval
```

It is useful, but also powerful.

Recommended:

```text
Safe-ish:
  emacsclient opens known files
  emacsclient calls known functions
  emacsclient runs known compile commands

Riskier:
  OpenCode generates arbitrary Elisp and sends it to emacsclient
```

A good rule:

```text
OpenCode can request actions.
Your bridge decides which actions are allowed.
```

## Final Recommendation

Use this path:

```text
OpenCode edits files
+ Emacs auto-revert
+ Magit review
+ small emacsclient wrappers
+ optional OpenCode custom tools
```

Do not start with full arbitrary Elisp access.

A tiny bridge will probably give most of the value with much less risk.
