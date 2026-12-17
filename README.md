# UI CLI theme

A local DeepSeek Harness bundle that gives the Desktop Web UI a minimal command-line look and a smaller default window.

## Presentation

- **Git Bash terminal palette**: pure-black canvas and flat dark greys, with the Git Bash prompt ANSI accents on black — green `user@host` accent for active controls, prompts and the composer focus line; magenta for the version/environment tag and finished states; yellow for the sidebar section label, workspace folder icons and the current path crumb; cyan for the selected session title, links and tool highlights; red only for errors. The palette applies even if the app's stored theme preference is light.
- **Monospace and compact**: the whole interface uses the `JetBrains Mono` stack (then `Cascadia Mono` / `Consolas`) with CJK fallbacks, 12px chrome, 13px conversation text, 12px/19px fenced code blocks and an 80-column-style 640px reading measure. Sidebar rows, header rows and composer toolbar controls are tightened. `JetBrains Mono` is expected to be installed locally; if it is missing the stack falls back silently to Cascadia Mono/Consolas.
- **Flat geometry**: square corners, no drop shadows, no glass blur, thin square scrollbars. Panels are separated by 1px lines instead of elevation.
- **CLI details**: the composer gets a green `>` prompt and green focus line; user turns stay right-aligned in the shipped user-row layout, styled as compact terminal prompt bubbles (`>` plus a green rule, dark fill and 1px terminal border); the selected sidebar session is marked with a green `>` and cyan title; the version badge is a tiny magenta `v<version>` terminal tag; the live running indicator reads `Working <duration> ···` (for example `Working 12秒 ···`, `Working 1分5秒 ···`, `Working 2小时3分4秒 ···`), omitting hours/minutes when they are zero, keeping the trailing `···` and the shipped icon and shimmer animation.
- **Brand cleanup** (kept): the sidebar whale mark, DeepSeek Harness wordmark, home whale mark and “探索未至之境” headline are hidden. The badge text shows the running DSH version read from the page boot release instead of “预览版”. The collapsed rail keeps its panel expand icon visible and the empty expanded brand shortcut is removed.

## Top navigation without the sidebar

On Windows Desktop the workspace and conversation actions sit in the native caption row, immediately to the right of the sidebar toggle and New Session controls, so the sidebar can stay closed. They use the same 28px icon-only control shape and 1px outline artwork as those neighbors: folder for workspaces, chat bubble for conversations, and folder-plus for a new workspace, with tooltips and accessible names instead of visible labels. Like New Session, this cluster is shown while the sidebar is collapsed and hidden when the sidebar opens; the Desktop application-menu start (`--dsh-windows-menu-start`) follows it while visible and returns to its own default while hidden. The caption copy is mounted through the frame-wide `shell.overlay` seat and fixed into the 40px caption. Other platforms keep the labeled selector controls in the conversation header's leading seat (`conversation.header.leading`).

- **Workspace switcher**: shows the current workspace beside the yellow folder glyph. Its popover lists every workspace with its path, session count, active marker (`>`) and a search field when there are more than five. Picking a workspace opens (or reuses) that workspace's blank New Session.
- **Conversation switcher**: opens the cyan chat glyph menu, grouped by workspace (plus an Ungrouped section if needed) and sorted by pin and recency. It hides blank placeholders, archived Sessions, subagent children and side conversations, marks the current conversation with `>` and a cyan title, shows running conversations with a green `···`, and offers search when there are more than five.
- **New workspace**: the green `+ 新工作区` button opens the Host directory picker, adopts the chosen folder as a workspace and opens a New Session in it. Folder-picker cancellation leaves everything unchanged; failures reopen the workspace popover with an inline error.

The popovers are rendered through the renderer's document portal, support click-outside and `Escape` dismissal, focus the search field (or the popover) on open, and respect `workspace/create` / `session/create` access. All labels are registered in the plugin's own `ui-brand-cleanup` locale namespace (Chinese and English; other languages fall back to English). Nothing in the feature opens or modifies the sidebar.

All presentation lives in `client.js`: the stylesheet is appended to `document.head` from an owned `ctx.effect` when the Client plugin activates (so it is in place from the first render of a cold start and is removed on disable/HMR), next to the version-badge text replacement, running-status rewrite and top navigation. Turning the plugin off restores the shipped UI, including the Desktop menu start. It adds no model requests.

## Right sidebar width

DSH opens the right panel at 45% of the frame width. On the compact window used by this theme that leaves the conversation less than its 640px reading measure. The Client plugin wraps `ctx.layout.openRightbar` so a normal (non-fullscreen) right panel is kept in the push layout but its width is capped to leave 664px for the conversation (640px reading measure plus side clearance), never below DSH's 300px right-panel floor. At the 960px default window the right panel therefore opens at 300px and the conversation keeps about 644px instead of about 519px. Fullscreen right-panel mode is untouched, and the normal panel remains resizable through its drag handle. The cap uses `layout.panels.setRightbar` and restores the original method when the plugin is disabled.

## Window size

On Windows Desktop, the Host half (`index.js` + `resize-window.ps1`) resizes the product window once when the plugin activates:

- Outer size: **960 x 608**, using the app's minimum allowed height (`BrowserWindow` `minHeight` 600 plus the 8px window chrome) without bypassing the limit.
- On a 1920 x 1080 screen that is about **28.15% of the screen area** (583,680 / 2,073,600 px²).
- The window is centered in the monitor work area without being activated, restored or reordered. The helper waits up to 90 seconds for the main window to become visible and resizable during startup, and skips it if it is minimized or maximized.
- Edit `WINDOW_WIDTH` / `WINDOW_HEIGHT` in `index.js` to change the default. Manual resizing during a session is still possible; the next app launch applies the default again via the plugin. On non-Windows platforms this step is skipped.
- Activation attempts are appended to `window-resize.log` beside the plugin for troubleshooting.

## Compatibility

The bundle declares no DSH version requirement, so future DSH updates do not disable it on version mismatch. The stylesheet targets shipped Slot names, `data-*` markers and CSS-module class name suffixes from DSH 0.3.0-rc.3, and the navigation targets the `shell.overlay` and `conversation.header.leading` Slots, the Windows caption marker and `--dsh-windows-menu-start` variable, the global `useWorkspaces`/`useSessions` hooks and the `uiWorkspace`/`workspaces` services. The right-panel cap wraps `ctx.layout.openRightbar` and uses its bound `setRightbar` action. If a future release renames those slots, markers, variables, hooks, services, methods or class suffixes, the related selectors or actions may need updating.
