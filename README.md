# UI CLI Theme for DeepSeek Harness

A low-glare, terminal-inspired theme for the DeepSeek Harness desktop Web UI. It swaps the default bright chrome for a calm pine-charcoal palette, keeps text contrast readable, adds sidebar-free workspace and conversation navigation, and starts the Desktop window at a compact **960 × 608**.

**Contents** · [Highlights](#highlights) · [Install](#install) · [Using the plugin](#using-the-plugin) · [Palette and design notes](#palette-and-design-notes) · [Window and panel sizing](#window-and-panel-sizing) · [Compatibility and limits](#compatibility-and-limits) · [Development and checks](#development-and-checks) · [Troubleshooting](#troubleshooting) · [License](#license)

## Highlights

- **Low-glare charcoal palette.** A soft, green-tinted charcoal canvas replaces pure black. Layers are separated by small lightness steps and hairline borders rather than shadows or blur.
- **Muted, semantic accents.** Sage marks active controls and focus, sand marks workspace paths, aqua marks links and selected titles, mauve marks versions and completed states, and coral marks errors. Accents are desaturated so they stay readable without neon-like glare against dark surfaces.
- **Verified text contrast.** Core foreground tokens stay at **≥ 4.79:1** on every tested reading surface, and the plugin's custom focus indicators and control outlines stay at **≥ 3:1**. See [Palette and design notes](#palette-and-design-notes).
- **Terminal typography and geometry.** JetBrains Mono, Cascadia Mono and Consolas form the font stack with CJK fallbacks. Chrome text is 12px, conversation text is 13px, code is 12px/19px, and the reading measure is 640px. Corners are square, surfaces are flat, scrollbars are thin, and controls are compact.
- **Terminal details.** The composer has a green `>` prompt and active line, user turns read as compact prompt bubbles, and the running state uses the shipped icon and shimmer while relabelling its duration. The version badge shows the **running DSH version** instead of “预览版”.
- **Brand cleanup.** The sidebar whale mark, wordmark, empty brand shortcut, home whale mark and default “探索未至之境” headline are hidden. The collapsed rail keeps its expand icon.
- **Navigation without the sidebar.** Workspace, conversation and new-workspace actions live in the Windows caption row when the sidebar is collapsed, and in the conversation header elsewhere. The sidebar does not need to be open to switch context.
- **Right-panel discipline.** The push-layout right panel is capped so the conversation keeps its reading measure, without going below DSH's 300px panel floor. Fullscreen right-panel mode is untouched.
- **Compact default window.** On Windows Desktop the plugin sizes the product window once to 960 × 608 without activating, restoring or reordering it. It skips minimized or maximized windows.

## Install

### Requirements

- DeepSeek Harness Desktop with the Web UI. This release was built and tested against **DSH 0.3.0-rc.3**.
- **Windows Desktop** is required for automatic window sizing and the native caption-row navigation. Other platforms keep the header navigation and skip window sizing.
- *JetBrains Mono* is optional. If it is not installed, the stack falls back to Cascadia Mono, Cascadia Code, Consolas and the other listed fallbacks.
- No npm runtime dependencies and no build step are required.

### Add the bundle

1. Clone this repository to a permanent location:

   ```powershell
   git clone https://github.com/xwOvO/dsh-ui-brand-cleanup.git
   ```

2. In DeepSeek Harness, open **Plugins → Add plugin** and select the cloned `dsh-ui-brand-cleanup` folder (the folder containing this README).
3. Enable the bundle if DSH does not enable it automatically. The theme is active as soon as the bundle is loaded. If needed, reload the Desktop window once.

This is a local DSH bundle, not an npm-published package. Do not run `npm install`; there are no dependencies to install.

## Using the plugin

- **Workspace switcher.** The folder icon shows the current workspace and opens a list of every workspace with its full path and session count. The active row is marked with `>`. When there are more than five workspaces, a search box filters by title or path. Selecting a workspace opens or reuses that workspace's blank New Session.
- **Conversation switcher.** The chat icon opens conversations grouped by workspace, sorted with pinned items first and then by recency. Blank placeholders, archived sessions, subagent children and side conversations are hidden. The current conversation is marked with `>`; running conversations show a green `···`. When there are more than five visible conversations, a search box filters titles and paths.
- **New workspace.** The folder-plus button opens the Host directory picker. Confirming a folder registers it as a workspace and opens a New Session there. Cancelling the picker changes nothing; a failure is shown inline in the workspace popover.
- **Access-aware controls.** Workspace creation requires `workspace/create` and starting a session requires `session/create`. The controls reflect the current peer's access instead of failing after a click.
- **Windows title bar.** When the sidebar is collapsed on Windows Desktop, the same three navigation actions are mounted in the native caption row through `shell.overlay`. The application menu start follows them and returns to its normal position when the sidebar opens. On other platforms the labelled controls sit in `conversation.header.leading`.
- **Right panel.** In normal push mode the right panel is capped to keep 664px for the centre column (640px reading measure plus side clearance). At the 960px default window it opens at 300px and remains resizable. Fullscreen right-panel mode is unchanged.
- **Window size.** Edit `WINDOW_WIDTH` / `WINDOW_HEIGHT` in `index.js` to change the default. Manual resizing during a session works; the next launch applies the default again. On a 1920 × 1080 display, 960 × 608 covers about 28.15% of screen area and uses the app's minimum allowed height.

## Palette and design notes

The palette keeps the terminal identity while reducing the glare of saturated ANSI colours on pure black. The canvas is `#111513`; the sidebar, panels, raised layers and highest layer step through `#0f1412`, `#151c19`, `#1b2521` and `#212e28`. Strong outlines use `#5b7768`.

| Role | Hex | Worst contrast* | Used for |
| --- | --- | ---: | --- |
| Primary text | `#d7dfda` | 9.69:1 | Body copy, primary labels |
| Secondary text | `#a8b5ae` | 6.20:1 | Secondary labels and icons |
| Muted text | `#9caaa3` | 5.45:1 | Tertiary labels |
| Faint text | `#8fa098` | 4.79:1 | Captions, hints, placeholders |
| Sage | `#9bc9ae` | 7.12:1 | Active controls, focus, interactive accent |
| Sand | `#d8bf8b` | 7.36:1 | Workspace paths and headings |
| Aqua | `#8dc5c9` | 6.87:1 | Links, selected titles, highlights |
| Mauve | `#c2a6d3` | 6.07:1 | Version badge, completed state |
| Coral | `#e79c95` | 6.01:1 | Errors |

\* Minimum WCAG contrast ratio for that foreground against six surfaces: canvas, sidebar, panel, raised layer, highest layer and the lightest selected-code/hover surface (`#26332e`). `npm run check` re-computes 54 foreground/surface pairs and seven additional UI checks, including 3:1 control boundaries and focus indicators.

### Why these choices

- **Dark grey, not pure black.** Material Design's dark-theme guidance recommends a dark grey surface such as `#121212` rather than `#000000`, with less saturated accent colours. The charcoal canvas, lifted layers and muted accents follow that direction while retaining the terminal feel.
- **Readability is luminance-driven.** WCAG 2.2 asks for at least 4.5:1 for normal text and 3:1 for non-text controls and focus indicators. The palette uses soft neutral-green text at several deliberate contrast levels instead of pure white at maximum intensity.
- **Colour is semantic, not decorative.** Sage, sand, aqua, mauve and coral each have a consistent meaning, so the palette remains useful without relying on hue alone: active rows also carry a `>` mark, controls have text labels, and errors have their own label plus an error mark.
- **Comfort is broader than colour.** The American Academy of Ophthalmology notes that screen discomfort is not caused by blue light; blinking less, glare, brightness/contrast and viewing habits matter. Use sensible screen brightness, take breaks and look into the distance. A dark palette is a readability and preference choice, not a medical treatment.

References: [Material Design dark-theme guidance](https://m3.material.io/blog/android-dark-theme-tutorial) · [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG 2.2 non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [AAO: Digital Devices and Your Eyes](https://www.aao.org/eye-health/tips-prevention/digital-devices-your-eyes)

## Window and panel sizing

On Windows Desktop, `index.js` launches `resize-window.ps1` for the parent product process. The helper:

- waits up to 90 seconds for the main product window to become visible and resizable during startup;
- ignores minimized, maximized and small helper windows;
- centers the window in the monitor work area and resizes it without activating, restoring or reordering it;
- records diagnostics to `window-resize.log` beside the plugin (ignored by Git and kept small by rotation).

On non-Windows platforms window sizing is skipped and a diagnostic is appended instead. The helper is tracked as a plugin effect so disabling the plugin can cancel a pending wait.

## Compatibility and limits

- Built and tested against **DeepSeek Harness 0.3.0-rc.3**. The bundle intentionally declares no `engines.dsh` range so a future DSH release is not disabled solely by a version mismatch.
- The stylesheet targets shipped Slot names, `data-*` markers, CSS-module class-name suffixes and CSS custom properties from DSH 0.3.0-rc.3. The navigation also uses the global `useWorkspaces` / `useSessions` hooks and the `uiWorkspace` / `workspaces` services. A DSH update that renames those internals may require selector or action updates.
- The palette is always dark while the plugin is enabled, even if DSH's stored theme preference is light.
- Window sizing is best-effort and Windows-only. The right-panel width cap leaves fullscreen right-panel mode untouched.
- This is a community plugin, not an official DeepSeek Harness component.

## Development and checks

There is no bundler or build step. DSH loads `client.js` and `index.js` directly. After editing `client.js`, reload the Desktop window if your build does not hot-reload local plugin modules.

```powershell
# Verify JavaScript syntax and the palette's contrast checks
npm run check
```

No `npm install` is needed for the check: the script only uses Node.js built-ins.

| Path | Purpose |
| --- | --- |
| `client.js` | Theme CSS, compact typography, brand cleanup, header navigation, running indicator and right-panel cap |
| `index.js` | Host half: Windows window sizing on plugin activation |
| `resize-window.ps1` | Best-effort Win32 window resize helper |
| `cordis.patch.yml` | Bundle entry inserted into the DSH composition |
| `package.json` | Bundle manifest, exports and local repository metadata |
| `locale/en.json`, `locale/zh.json` | Plugin catalogue title and description |
| `icon.svg` | Muted sage outline icon |
| `scripts/check-contrast.mjs` | No-dependency WCAG contrast verification used by `npm run check` |

Runtime diagnostics such as `window-resize.log`, dependencies and OS metadata are ignored by `.gitignore` and should not be committed.

## Troubleshooting

- **The theme did not change after editing a file.** Reload the Desktop window or disable and re-enable the bundle. The plugin is loaded from the cloned folder, so make sure you edited that checkout.
- **The window did not resize.** The helper skips minimized or maximized startup windows and gives up after 90 seconds. Check `window-resize.log` in the plugin folder; the log is intentionally not tracked by Git.
- **New workspace is unavailable or disabled.** The current peer needs `workspace/create` and `session/create` access. Folder-picker cancellation is ignored by design.
- **A DSH update changed the layout.** Compare the updated Slot names, class-name suffixes, CSS variables and workspace hooks with those listed under [Compatibility and limits](#compatibility-and-limits), then update the selectors in `client.js` or the palette overrides as needed.
- **Reporting an issue.** Open an issue in the [GitHub issue tracker](https://github.com/xwOvO/dsh-ui-brand-cleanup/issues) with the DSH version, Windows version and a short description of what changed. Do not attach session logs, workspace paths or screenshots that contain private conversation content.

## License

No license has been declared for this repository. `package.json` is marked `UNLICENSED`, so all rights are reserved by the repository owner. If you want to reuse the code, contact the owner first.
