window.__ModuleLoader__.load({
  id: 'dsh-ui-brand-cleanup',
  factory(require) {
    const React = require('react');
    const { useEffect, useLayoutEffect, useMemo, useRef, useState } = React;
    const h = React.createElement;

    const BOOT_VERSION = globalThis.__DSH_BOOT__?.release?.version;
    const VERSION = typeof BOOT_VERSION === 'string' && BOOT_VERSION !== ''
      ? BOOT_VERSION
      : '0.3.0-rc.3';

    const css = `
/* ============================================================
   Low-glare terminal theme — pine charcoal + muted ANSI accents
   Soft charcoal canvas, gentle sage accent, sand paths, aqua links,
   mauve status tags, coral errors. Desaturated colours keep dark
   surfaces readable without neon-like chroma. Monospace everywhere,
   sharp corners, flat surfaces, compact density.
   ============================================================ */
html body {
  --term-bg: #111513;
  --term-sidebar: #0f1412;
  --term-panel: #151c19;
  --term-raised: #1b2521;
  --term-border: #293832;
  --term-border-strong: #5b7768;
  --term-text: #d7dfda;
  --term-text-dim: #a8b5ae;
  --term-text-muted: #9caaa3;
  --term-text-faint: #8fa098;
  --term-accent: #9bc9ae;
  --term-accent-bright: #b0d8be;
  --term-accent-dim: #6f9d82;
  --term-accent-wash: rgba(155, 201, 174, 0.08);
  --term-yellow: #d8bf8b;
  --term-cyan: #8dc5c9;
  --term-magenta: #c2a6d3;
  --term-red: #e79c95;
  --term-mono: "JetBrains Mono", "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", "Courier New", "Microsoft YaHei UI", "PingFang SC", monospace;

  /* Palette overrides (dark terminal, also applied when a light theme is selected). */
  --dsw-alias-bg-base: #111513 !important;
  --dsw-alias-bg-document-preview: #111513 !important;
  --dsw-alias-bg-document-selection: rgba(155, 201, 174, 0.24) !important;
  --dsw-alias-bg-presentation-stage: #111513 !important;
  --dsw-alias-label-document-preview: #a8b5ae !important;
  --dsw-alias-bg-layer-1: #151c19 !important;
  --dsw-alias-bg-layer-2: #1b2521 !important;
  --dsw-alias-bg-layer-3: #212e28 !important;
  --dsw-alias-bg-mask-1: rgba(5, 10, 8, 0.64) !important;
  --dsw-alias-bg-mask-2: rgba(5, 10, 8, 0.34) !important;
  --dsw-alias-bg-mask-3: rgba(5, 10, 8, 0.56) !important;
  --dsw-alias-bg-mask-photo: rgba(5, 10, 8, 0.92) !important;
  --dsw-alias-bg-mask-drop: rgba(5, 10, 8, 0.82) !important;
  --dsw-alias-bg-module-platform: #151c19 !important;
  --dsw-alias-appearance-selected-fill: rgba(155, 201, 174, 0.10) !important;
  --dsw-alias-appearance-selected-border: #9bc9ae !important;
  --dsw-alias-bg-multi-select: #1b2521 !important;
  --dsw-alias-bg-overlay: #1b2521 !important;
  --dsw-alias-bg-skeleton: rgba(215, 223, 218, 0.06) !important;
  --dsw-alias-border-inverted2: rgba(215, 223, 218, 0.06) !important;
  --dsw-alias-border-inverted: transparent !important;
  --dsw-alias-border-l1: #26332e !important;
  --dsw-alias-border-l2-darkmode-thin: #2b3a34 !important;
  --dsw-alias-border-l2: #33443d !important;
  --dsw-alias-border-l3: #364840 !important;
  --dsw-alias-border-l4: #5b7768 !important;
  --dsw-alias-border-selected: #9bc9ae !important;
  --dsw-alias-brand-primary-invert: #d7dfda !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #9bc9ae !important;
  --dsw-alias-brand-primary: #9bc9ae !important;
  --dsw-alias-brand-text: #9bc9ae !important;
  --dsw-alias-button-contrast-fill: #9bc9ae !important;
  --dsw-alias-button-elevated-fill: #1b2521 !important;
  --dsw-alias-button-floating-fill: #151c19 !important;
  --dsw-alias-button-floating-hover: #212e28 !important;
  --dsw-alias-button-ghost-active-border: #4c6d5c !important;
  --dsw-alias-button-ghost-active-fill: rgba(155, 201, 174, 0.10) !important;
  --dsw-alias-button-ghost-active-hover: rgba(155, 201, 174, 0.16) !important;
  --dsw-alias-button-info-fill: #9bc9ae !important;
  --dsw-alias-button-info-hover: #b0d8be !important;
  --dsw-alias-button-primary-dimmed: #263a30 !important;
  --dsw-alias-button-primary-fill: #9bc9ae !important;
  --dsw-alias-button-primary-hover: #b0d8be !important;
  --dsw-alias-button-tool-bar-fill-invisible: rgba(5, 10, 8, 0.55) !important;
  --dsw-alias-button-tool-bar-fill: rgba(22, 32, 27, 0.85) !important;
  --dsw-alias-button-tool-bar-hover: rgba(31, 44, 38, 0.92) !important;
  --dsw-alias-card-fill: #151c19 !important;
  --dsw-alias-card-fill-hover: #1b2521 !important;
  --dsw-alias-card-tile-fill: rgba(215, 223, 218, 0.035) !important;
  --dsw-alias-chart-messages: #9bc9ae !important;
  --dsw-alias-chart-system: #6c9ea3 !important;
  --dsw-alias-chart-tools: #c9ae79 !important;
  --dsw-alias-hovercard-bg: #151c19 !important;
  --dsw-alias-hovercard-label-primary: #d7dfda !important;
  --dsw-alias-hovercard-label-secondary: #a8b5ae !important;
  --dsw-alias-hovercard-label-tertiary: #9caaa3 !important;
  --dsw-alias-hovercard-state-done: #c2a6d3 !important;
  --dsw-alias-hovercard-state-error: #e79c95 !important;
  --dsw-alias-interactive-bg-active: rgba(155, 201, 174, 0.14) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(155, 201, 174, 0.22) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(231, 156, 149, 0.14) !important;
  --dsw-alias-interactive-bg-hover-solid: #212e28 !important;
  --dsw-alias-interactive-bg-hover: rgba(155, 201, 174, 0.07) !important;
  --dsw-alias-json-tree-hover: rgba(155, 201, 174, 0.06) !important;
  --dsw-alias-json-tree-icon: #9caaa3 !important;
  --dsw-alias-json-tree-keyword: #9bc9ae !important;
  --dsw-alias-json-tree-number: #d8bf8b !important;
  --dsw-alias-json-tree-property: #8dc5c9 !important;
  --dsw-alias-json-tree-punctuation: #d7dfda !important;
  --dsw-alias-json-tree-string: #e7b4a4 !important;
  --dsw-alias-label-caption: #8fa098 !important;
  --dsw-alias-label-deep-diving: #9bc9ae !important;
  --dsw-alias-label-deep-diving-shimmer: #d2eadb !important;
  --dsw-alias-label-dimmed: #4f6259 !important;
  --dsw-alias-label-on-color: #111513 !important;
  --dsw-alias-label-primary-bluish: #d7dfda !important;
  --dsw-alias-label-primary-dimmed: #c3cec8 !important;
  --dsw-alias-label-primary-foreground: #111513 !important;
  --dsw-alias-label-primary-inverted: #111814 !important;
  --dsw-alias-label-primary: #d7dfda !important;
  --dsw-alias-label-secondary: #a8b5ae !important;
  --dsw-alias-label-shimmer: rgba(215, 223, 218, 0.35) !important;
  --dsw-alias-label-tertiary: #9caaa3 !important;
  --dsw-alias-menu-icon: #9caaa3 !important;
  --dsw-alias-link: #8dc5c9 !important;
  --dsw-alias-markdown-citation: #1e2823 !important;
  --dsw-alias-markdown-code-block-banner: #151c19 !important;
  --dsw-alias-markdown-code-block: #0d1311 !important;
  --dsw-alias-markdown-code-segment-selected: #26332e !important;
  --dsw-alias-markdown-code-segment-unselected: #0f1512 !important;
  --dsw-alias-markdown-inline-code: #1d2823 !important;
  --dsw-alias-markdown-placeholder: #111814 !important;
  --dsw-alias-markdown-tag: #1d2823 !important;
  --dsw-alias-scrollbar-bg-l1: #2b3a34 !important;
  --dsw-alias-scrollbar-bg-l2: #364840 !important;
  --dsw-alias-scrollbar-hover-l1: #4a5e55 !important;
  --dsw-alias-scrollbar-hover-l2: #4b5e56 !important;
  --dsw-alias-state-business-primary: #9bc9ae !important;
  --dsw-alias-state-business-tertiary: rgba(155, 201, 174, 0.12) !important;
  --dsw-alias-code-diff-added: rgba(155, 201, 174, 0.12) !important;
  --dsw-alias-code-diff-deleted: rgba(231, 156, 149, 0.12) !important;
  --dsw-alias-file-diff-added-bg: #19291f !important;
  --dsw-alias-file-diff-added-gutter: #15231b !important;
  --dsw-alias-file-diff-added-marker: #9bc9ae !important;
  --dsw-alias-file-diff-deleted-bg: #2a1d1b !important;
  --dsw-alias-file-diff-deleted-gutter: #211614 !important;
  --dsw-alias-file-diff-deleted-marker: #e79c95 !important;
  --dsw-alias-state-done-primary: #c2a6d3 !important;
  --dsw-alias-state-error-primary: #e79c95 !important;
  --dsw-alias-state-error-secondary: #e79c95 !important;
  --dsw-alias-state-idle-primary: #4f6259 !important;
  --dsw-alias-state-success-primary: #9bc9ae !important;
  --dsw-alias-state-success-secondary: #9bc9ae !important;
  --dsw-alias-state-success-tertiary: rgba(155, 201, 174, 0.12) !important;
  --dsw-alias-state-warn-label: #d8bf8b !important;
  --dsw-alias-state-warn-primary: #d8bf8b !important;
  --dsw-alias-state-warn-secondary: #e3d0a6 !important;
  --dsw-alias-state-warn-tertiary: rgba(216, 191, 139, 0.12) !important;
  --dsw-alias-switch-thumb: #9bc9ae !important;
  --dsw-alias-toast-action: #9bc9ae !important;
  --dsw-alias-toast-bg: #1e2823 !important;
  --dsw-alias-toast-label: #d7dfda !important;
  --dsw-alias-turn-trigger-bg: #1b2521 !important;
  --dsw-alias-turn-trigger-bg-hover: #212e28 !important;
  --dsw-alias-tooltip-bg: #151c19 !important;
  --dsw-alias-tooltip-key-bg: #2a3933 !important;
  --dsw-alias-tooltip-label: #d7dfda !important;
  --dsw-alias-trajectory-accent: #9bc9ae !important;
  --dsw-specific-bubble-highlight: #23372d !important;
  --dsw-specific-bubble: #1b2521 !important;
  --dsw-specific-file-upload-track: rgba(155, 201, 174, 0.12) !important;
  --dsw-specific-guide-hero: #151c19 !important;
  --dsw-specific-sidebar-right-flash: #3e6554 !important;
  --dsw-specific-input-major: #0f1512 !important;
  --dsw-specific-login-input: #0f1512 !important;
  --dsw-menu-surface-fill: #151c19 !important;
  --dsw-alias-menu-group-header-fill: #0f1512 !important;
  --dsw-specific-menu: #151c19 !important;
  --dsw-specific-selector: #1b2521 !important;
  --dsw-specific-sidebar-fill: #111513 !important;
  /* DSH 0.3.0-rc.4's macOS sidebar lets the system vibrancy material show
     through a translucent tint. The terminal theme stays dark even when the
     OS (and the selected DSH appearance) is light, so cover that material
     with an opaque sidebar fill and drop the blue/violet washes. */
  --dsw-specific-sidebar-tint: var(--dsw-specific-sidebar-fill) !important;
  --dsw-specific-sidebar-wash-top: transparent !important;
  --dsw-specific-sidebar-wash-top-clear: transparent !important;
  --dsw-specific-sidebar-wash-bottom: transparent !important;
  --dsw-specific-sidebar-wash-bottom-clear: transparent !important;
  --dsw-specific-sidebar-nav-item-active-accent: rgba(155, 201, 174, 0.16) !important;
  --dsw-specific-sidebar-nav-item-active: rgba(155, 201, 174, 0.10) !important;
  --dsw-specific-tip: #1b2521 !important;
  --dsw-alias-settings-card-fill: #151c19 !important;
  --dsw-alias-settings-card-stroke: #33443d !important;
  --dsw-focus-ring-color: #9bc9ae !important;
  --dsw-focus-ring-width: 1px !important;
  --dsw-mask-blur: none !important;
  --dsw-menu-backdrop-filter: none !important;
  --dsw-shadow-lv1: none !important;
  --dsw-shadow-lv1-blur: none !important;
  --dsw-shadow-lv2: none !important;
  --dsw-shadow-lv3: none !important;
  --dsw-elevation-panel: none !important;
  --dsw-elevation-prominent: none !important;
  --dsw-elevation-soft: none !important;
  --dsw-elevation-stroke: none !important;

  /* Type and density tokens. */
  --dsw-font-family: var(--term-mono) !important;
  --ds-font-family-code: var(--term-mono) !important;
  --dsw-font-family-brand: var(--term-mono) !important;
  --dsh-font-family-text: var(--term-mono) !important;
  --dsh-font-family-code: var(--term-mono) !important;
  --ds-font-family: var(--term-mono) !important;
  --dsh-content-font-size: 13px !important;
  --dsh-code-font-size: 12px !important;
  --dsh-terminal-font-size: 12px !important;
  --dsw-radius-xs: 0px !important;
  --dsw-radius-sm: 0px !important;
  --dsw-radius-md: 0px !important;
  --dsw-radius-lg: 0px !important;
  --dsw-radius-xl: 0px !important;
  --dsw-radius-panel: 0px !important;
  --dsh-sidebar-inline-padding: 6px;
  --dsh-sidebar-row-padding: 9px;
  --dsh-sidebar-label-gap: 6px;
  --dsh-sidebar-paint-inset: 0px;

  font-family: var(--term-mono) !important;
  font-size: 12px !important;
  font-variant-ligatures: none;
  letter-spacing: 0.005em;
  color-scheme: dark;
  accent-color: #9bc9ae;
}

/* Flat terminal geometry: no rounded corners, glows, elevation shadows or glass blur. */
html body *,
html body *::before,
html body *::after {
  border-radius: 0 !important;
  corner-shape: square !important;
  box-shadow: none !important;
  text-shadow: none !important;
  backdrop-filter: none !important;
}

/* StateDot's ongoing loader is a functional ring, not container chrome. Keep
   the circular geometry that the flat terminal reset above would square off. */
html body [data-state="ongoing"] [class*="_spinnerTrack"],
html body [data-state="ongoing"] [class*="_spinnerArc"],
html body [class*="_dot"][data-state]::after,
html body [class*="_step"][data-state] {
  border-radius: 50% !important;
  corner-shape: round !important;
}

html body button,
html body input,
html body select,
html body textarea,
html body [contenteditable],
html body [role="menu"],
html body [role="menuitem"],
html body [role="menuitemradio"],
html body [role="option"] {
  font-family: var(--term-mono) !important;
}
html body button {
  font-size: 12px !important;
}
html body [role="menuitem"],
html body [role="menuitemradio"],
html body [role="option"] {
  font-size: 12px !important;
}
html body :focus-visible {
  outline-color: #9bc9ae !important;
}

html body ::selection {
  background: rgba(155, 201, 174, 0.28) !important;
  color: #f0f6f2 !important;
}

/* Thin square scrollbars. */
html body ::-webkit-scrollbar {
  width: 6px !important;
  height: 6px !important;
}
html body ::-webkit-scrollbar-track {
  background: transparent !important;
}
html body ::-webkit-scrollbar-thumb {
  background: #364840 !important;
  border: 0 !important;
  border-radius: 0 !important;
}
html body ::-webkit-scrollbar-thumb:hover {
  background: #4f635a !important;
}

/* ------------------------------------------------------------
   Brand cleanup (kept from the earlier version of this plugin)
   ------------------------------------------------------------ */
/* Remove the empty expanded brand wrapper, which otherwise leaves an invisible focusable shortcut. */
[class*="_logoRow"] > [class*="_brand"] {
  display: none !important;
}
/* Removing the rail whale must not leave the collapsed expand control blank at rest. */
[data-sidebar-toggle] [class*="_panelIcon"] {
  display: inline !important;
}
/* The hero mark is also replaced through its slot; hide the wrapper so it adds no flex gap. */
[data-conversation-content] [class*="_headline"] > [class*="_fishHitbox"] {
  display: none !important;
}
/* Remove only the default blank-home headline paired with the preview badge; keep custom headlines. */
[data-conversation-content] [class*="_titleGroup"] > span:has(+ [class*="_previewBadge"]) {
  display: none !important;
}

/* ------------------------------------------------------------
   Sidebar: compact prompt palette and tighter rows
   ------------------------------------------------------------ */
html body [class*="_root"]:has(> [class*="_logoRow"]) {
  --dsh-sidebar-inline-padding: 6px !important;
  --dsh-sidebar-row-padding: 9px !important;
  --dsh-sidebar-label-gap: 6px !important;
  --dsh-sidebar-paint-inset: 0px !important;
}
html body [class*="_logoRow"] {
  height: 32px !important;
  padding: 2px 0 2px 6px !important;
}
html[data-windows-titlebar] body [class*="_logoRow"] {
  height: 30px !important;
  padding: 0 0 0 6px !important;
}
html body [class*="_root"][class*="_collapsed"] [class*="_logoRow"] {
  height: 36px !important;
  padding: 0 0 0 4px !important;
  margin-bottom: 8px !important;
}
html[data-windows-titlebar] body [class*="_root"][class*="_collapsed"] [class*="_logoRow"] {
  height: 0 !important;
  margin-bottom: 0 !important;
  padding: 0 !important;
}

html body [class*="_root"]:not([class*="_collapsed"]) [class*="_newSessionRow"] {
  margin: 0 0 4px !important;
}
html body [class*="_root"]:not([class*="_collapsed"]) :is([class$="_newSession"], [class*="_newSession "]) {
  height: 30px !important;
  padding: 4px 8px !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  line-height: 20px !important;
  background: #111814 !important;
  border: 1px solid var(--term-border-strong) !important;
  color: #d7dfda !important;
}
html body [class*="_root"]:not([class*="_collapsed"]) :is([class$="_newSession"], [class*="_newSession "]):hover {
  background: #1e2823 !important;
  border-color: #5b816d !important;
}

html body [class*="_root"]:not([class*="_collapsed"]) [class*="_panelList"] {
  gap: 0 !important;
  margin-bottom: 4px !important;
}
html body [class*="_root"]:not([class*="_collapsed"]) [class*="_panelRow"] {
  min-height: 26px !important;
  padding: 3px 9px !important;
  font-size: 12px !important;
  line-height: 18px !important;
  color: #b3c0b8 !important;
}
html body [class*="_root"]:not([class*="_collapsed"]) [class*="_panelRow"] svg {
  width: 14px !important;
  height: 14px !important;
}
html body [class*="_panelRow"]:hover {
  color: #e0e8e3 !important;
  background: rgba(155, 201, 174, 0.08) !important;
}

html body [class*="_root"]:has([class*="_sectionHeader"]) {
  --workspace-toolbar-height: 28px !important;
}
html body [class*="_root"]:has(> [class*="_logoRow"]) [class*="_sectionLabel"] {
  font-size: 10px !important;
  line-height: 16px !important;
  letter-spacing: 0.12em !important;
  color: #c9ae79 !important;
}
html body [class*="_projectRow"],
html body [class*="_sessionRow"] {
  height: 26px !important;
}
html body [class*="_projectRow"] [class*="_folder"],
html body [class*="_projectRow"] [class*="_chevron"] {
  color: var(--term-yellow) !important;
}
html body [class*="_projectRow"] [class*="_title"],
html body [class*="_sessionRow"] [class*="_title"],
html body [class*="_searchResultTitle"] {
  font-size: 12px !important;
  line-height: 18px !important;
}
html body [class*="_sessionRow"][class*="_selected"] {
  background: rgba(155, 201, 174, 0.10) !important;
}
html body [class*="_sessionRow"][class*="_selected"] [class*="_title"] {
  color: var(--term-cyan) !important;
}
html body [class*="_sessionRow"][class*="_selected"] [class*="_title"]::before {
  content: "> ";
  color: #9bc9ae !important;
  font-weight: 700;
}
html body [class*="_sessionRow"] [class*="_time"],
html body [class*="_sessionRow"] [class*="_meta"] {
  font-size: 10px !important;
  color: #8fa098 !important;
}
html body [class*="_root"]:has(> [class*="_logoRow"]) [class*="_sectionHeader"] [class*="_searchInput"] {
  font-size: 12px !important;
}
html body [class*="_root"]:has(> [class*="_logoRow"]) [class*="_footerActions"] [class*="_row"] {
  min-height: 26px !important;
  font-size: 12px !important;
}

/* ------------------------------------------------------------
   Conversation chrome and blank-home hero
   ------------------------------------------------------------ */
html body :is([class$="_header"], [class*="_header "]):has([class*="_headerCorner"]) {
  min-height: 46px !important;
  /* The corner seat pulls 16px back into the trailing padding. 22px leaves
     the right-sidebar opener a small, deliberate gap from the window edge. */
  padding: 4px 22px 4px 12px !important;
  border-bottom: 1px solid #293631 !important;
}
html body :is([class$="_header"], [class*="_header "]):has([class*="_headerCorner"])[class*="_headerBlank"] {
  min-height: 0 !important;
  padding-bottom: 0 !important;
  border-bottom-color: transparent !important;
}
html body :is([class$="_header"], [class*="_header "]):has([class*="_headerCorner"]) [class*="_titleRow"] {
  min-height: 22px !important;
}
html body :is([class$="_header"], [class*="_header "]):has([class*="_headerCorner"]) :is([class$="_crumb"], [class*="_crumb "]) {
  font-size: 12px !important;
  line-height: 18px !important;
  padding: 2px 6px !important;
}
html body :is([class$="_header"], [class*="_header "]):has([class*="_headerCorner"]) [class*="_crumbSep"] {
  font-size: 12px !important;
  line-height: 18px !important;
}
html body [class*="_crumbCurrent"] {
  color: var(--term-yellow) !important;
}
html body :is([class$="_tab"], [class*="_tab "]) {
  font-size: 12px !important;
}

/* Shared content axis: an 80-column style measure and flat composer card. */
html body [data-conversation-content] {
  --dsh-chat-content-width-resolved: min(calc(100% - 24px), 640px) !important;
  --dsh-chat-content-width: min(calc(100% - 24px), 640px) !important;
  --dsh-composer-card-max-width: min(calc(100% - 16px), 664px) !important;
  --dsh-composer-side-clearance: 8px !important;
  --dsh-composer-dock-inset: 8px !important;
}

html body [class*="_composerHero"] {
  gap: 6px !important;
  padding-bottom: 8px !important;
}
html body [class*="_composerHero"] [class*="_stack"] {
  gap: 8px !important;
}
html body [data-conversation-content] [class*="_headline"] {
  column-gap: 0 !important;
  row-gap: 0 !important;
}
html body [data-conversation-content] [class*="_previewBadge"] {
  align-self: center !important;
  margin-top: 0 !important;
  padding: 1px 6px 0 !important;
  border: 1px solid #4a3d52 !important;
  background: transparent !important;
  color: var(--term-magenta) !important;
  font-size: 11px !important;
  line-height: 16px !important;
  font-weight: 500 !important;
  letter-spacing: 0.04em !important;
}
html body [data-conversation-content] [class*="_previewBadge"]::before {
  content: "v";
  color: #a38caf !important;
}

/* Composer styles use stable data attributes and structural/suffix selectors,
   never the DSH CSS-module per-build hash prefix. */
html body [data-slot="conversation.composer.bar"] [data-composer-card] {
  gap: 4px !important;
  padding-top: 4px !important;
  border: 1px solid var(--term-border-strong) !important;
  background: #0f1512 !important;
  box-shadow: none !important;
  transition: border-color 120ms ease;
}
html body [data-slot="conversation.composer.bar"] [data-composer-card]:focus-within {
  border-color: var(--term-accent) !important;
}
html body [data-slot="conversation.composer.bar"] [data-composer-card]::before {
  content: ">";
  position: absolute;
  top: 7px;
  left: 12px;
  z-index: 2;
  color: #9bc9ae;
  font-size: 13px;
  line-height: 22px;
  font-weight: 700;
  pointer-events: none;
}
html body [data-slot="conversation.composer.bar"] [data-composer-card]:has([data-placeholder][aria-haspopup="menu"])::after {
  border-color: var(--term-border-strong) !important;
}
html body [data-slot="conversation.composer.bar"] [data-input-scroll] [data-placeholder] {
  padding: 4px 8px 0 26px !important;
  color: #d7dfda !important;
  caret-color: #9bc9ae !important;
}
html body [data-slot="conversation.composer.bar"] [data-composer-placeholder] {
  inset: 4px 8px auto 26px !important;
  color: #8fa098 !important;
  font-size: 12px !important;
}
/* Anchor the remaining composer controls structurally and by the CSS-module
   suffix instead of its per-build hash. The row follows the input scroll host;
   the add control is the bar's only listbox button; the two composer triggers
   are scoped to their slots. No random DSH module prefix remains below. */
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] {
  gap: 6px !important;
  padding: 1px 6px 4px !important;
}
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > [class$="_tools"],
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > [class$="_tools"] > [class$="_modes"],
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) {
  gap: 6px !important;
}
html body [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"],
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) button[class$="_primary"] {
  width: 24px !important;
  height: 24px !important;
}
/* The 24px controls are smaller than the shipped 32px size. Clear the
   browser's default button padding before centering their glyphs, otherwise
   the narrow padding box pushes the + and arrow/square off-centre. */
html body [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"],
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) button[class$="_primary"] {
  box-sizing: border-box !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 !important;
  padding: 0 !important;
  line-height: 0 !important;
}
html body [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"] > svg,
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) button[class$="_primary"] > svg {
  display: block !important;
  flex: none !important;
  margin: 0 !important;
}
html body [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"] {
  border: 1px solid var(--term-border-strong) !important;
  background: transparent !important;
  color: #a8b5ae !important;
}
html body [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"]:hover:not(:disabled) {
  border-color: #5b816d !important;
  background: rgba(155, 201, 174, 0.08) !important;
  color: #b0d8be !important;
}
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) button[class$="_primary"] {
  background: #9bc9ae !important;
  color: #111513 !important;
}
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) button[class$="_primary"]:hover:not(:disabled) {
  background: #b0d8be !important;
}
html body [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"] svg,
html body [data-slot="conversation.composer.bar"] [data-composer-card] > [data-input-scroll] + [class$="_row"] > :is([class$="_trailing"], [class*="_trailing "]) button[class$="_primary"] svg {
  width: 14px !important;
  height: 14px !important;
}
html body [data-slot="conversation.composer.bar"] [data-slot="conversation.input.permission"] [class$="_trigger"],
html body [data-slot="conversation.composer.bar"] [data-slot="conversation.input.model"] [class$="_trigger"] {
  height: 24px !important;
  font-size: 12px !important;
  color: #a8b5ae !important;
}
html body [data-slot="conversation.composer.bar"] [data-composer-dock] {
  font-size: 10px !important;
  color: #8fa098 !important;
}

html body [data-conversation-content] [class*="_heroWorkspaceRow"],
html body [data-conversation-content] [class*="_composerHero"] :is([class$="_workspace"], [class*="_workspace "]) {
  font-size: 12px !important;
}
html body [data-conversation-content] [class*="_composerHero"] :is([class$="_workspace"], [class*="_workspace "]) {
  min-height: 24px !important;
  padding: 0 6px !important;
}

/* ------------------------------------------------------------
   Messages: prompt-line user turns, plain terminal output
   ------------------------------------------------------------ */
html body [data-conversation-content] [class*="_userRow"] [class*="_bubble"] {
  max-width: 100% !important;
  padding: 6px 10px !important;
  border: 1px solid #2a3b33 !important;
  border-left: 2px solid var(--term-accent-dim) !important;
  border-radius: 0 !important;
  background: #17211c !important;
  color: #e0e8e3 !important;
}
html body [data-conversation-content] [class*="_userRow"] [class*="_bubble"]::before {
  content: "> ";
  color: #9bc9ae !important;
  font-weight: 700;
  white-space: pre;
}
html body [data-conversation-content] :where(pre, code) {
  font-family: var(--term-mono) !important;
}
html body [data-conversation-content] pre {
  border: 1px solid #2b3a34 !important;
  background: #0d1311 !important;
}
html body [data-conversation-content] blockquote {
  border-left: 2px solid #a89166 !important;
  color: #a8b5ae !important;
}
html body [data-conversation-content] hr {
  border-color: #2a3933 !important;
}

/* Menus and popovers use a solid terminal surface instead of translucent glass. */
html body [class*="_surface"][class*="_material"] {
  background: #151c19 !important;
  border: 1px solid var(--term-border-strong) !important;
}

/* ------------------------------------------------------------
   Header navigation: conversation switcher, workspace switcher
   and the new-workspace action, grouped for quick access.
   ------------------------------------------------------------ */
html body .ubc-bar {
  display: flex;
  flex: none;
  align-items: center;
  gap: 2px;
  min-width: 0;
  padding-right: 8px;
  font-family: var(--term-mono) !important;
  font-size: 11px;
  line-height: 1;
  -webkit-app-region: no-drag;
}
html body .ubc-bar::after {
  content: "";
  flex: none;
  width: 1px;
  height: 14px;
  margin-left: 6px;
  background: #2f4039;
}
html body .ubc-divider {
  flex: none;
  width: 1px;
  height: 14px;
  margin: 0 5px;
  background: #40544c;
}
html body .ubc-trigger,
html body .ubc-new {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  min-width: 0;
  max-width: 172px;
  padding: 0 7px;
  border: 1px solid transparent;
  border-radius: 0;
  background: transparent;
  color: #b3c0b8;
  font-family: var(--term-mono) !important;
  font-size: 11px !important;
  font-weight: 400;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
html body .ubc-trigger:hover,
html body .ubc-new:hover:not(:disabled) {
  border-color: var(--term-border-strong);
  background: rgba(155, 201, 174, 0.06);
  color: #e4ece7;
}
html body .ubc-trigger[aria-expanded="true"] {
  border-color: #4c6d5c;
  background: rgba(155, 201, 174, 0.09);
  color: #e4ece7;
}
html body .ubc-new {
  color: var(--term-accent);
}
html body .ubc-new:disabled {
  color: #5d6d65;
  cursor: default;
}
html body .ubc-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
}
html body .ubc-triggerWorkspace .ubc-icon { color: var(--term-yellow); }
html body .ubc-triggerConversation .ubc-icon { color: var(--term-cyan); }
html body .ubc-new .ubc-icon { color: var(--term-accent); }
html body .ubc-triggerText {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
html body .ubc-triggerWorkspace .ubc-triggerText { max-width: 106px; }
html body .ubc-chevron {
  display: inline-flex;
  flex: none;
  align-items: center;
  margin-left: 1px;
  color: #7f9088;
}
html body .ubc-trigger[aria-expanded="true"] .ubc-chevron { color: var(--term-accent); }

/* The popover is rendered into the document portal, so fixed positioning
   escapes the header's clipping and stacking contexts. */
html body .ubc-pop {
  position: fixed;
  z-index: 1150;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-width: 240px;
  overflow: hidden;
  border: 1px solid var(--term-border-strong);
  border-radius: 0;
  background: #151c19;
  color: #d7dfda;
  font-family: var(--term-mono) !important;
  font-size: 11.5px;
  line-height: 1.4;
  outline: none;
}
html body .ubc-pop::before {
  content: "";
  display: block;
  flex: none;
  height: 1px;
  background: #4c6d5c;
}
html body .ubc-popHead {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px 5px;
  border-bottom: 1px solid #25332d;
}
html body .ubc-popTitle {
  color: var(--term-yellow);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
html body .ubc-pop[data-kind="conversation"] .ubc-popTitle { color: var(--term-cyan); }
html body .ubc-popCount {
  color: #8fa098;
  font-size: 10px;
  white-space: nowrap;
}
html body .ubc-searchWrap {
  flex: none;
  padding: 6px 8px;
  border-bottom: 1px solid #26332e;
}
html body .ubc-search {
  display: block;
  width: 100%;
  height: 24px;
  box-sizing: border-box;
  padding: 0 7px;
  border: 1px solid var(--term-border-strong);
  border-radius: 0;
  background: #0d1311;
  color: #d7dfda;
  font-family: var(--term-mono) !important;
  font-size: 11px !important;
  outline: none;
}
html body .ubc-search:focus {
  border-color: var(--term-accent-dim);
  background: #0f1814;
}
html body .ubc-search::placeholder { color: #7f9088; }
html body .ubc-list {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 4px 0;
}
html body .ubc-group {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 6px 9px 3px;
  color: var(--term-yellow);
  font-size: 10px;
  line-height: 14px;
  letter-spacing: 0.08em;
}
html body .ubc-group:not(:first-child) {
  margin-top: 2px;
  padding-top: 8px;
}
html body .ubc-groupName {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html body .ubc-groupRule {
  flex: 1;
  min-width: 8px;
  height: 1px;
  background: #293631;
}
html body .ubc-groupCount {
  flex: none;
  color: #8fa098;
  font-size: 9.5px;
  letter-spacing: 0;
}
html body .ubc-row {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  min-height: 27px;
  box-sizing: border-box;
  padding: 4px 9px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: #c0ccc5;
  font-family: var(--term-mono) !important;
  font-size: 11.5px !important;
  font-weight: 400;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
}
html body .ubc-row:hover:not(:disabled) {
  background: rgba(155, 201, 174, 0.08);
  color: #e8f0eb;
}
html body .ubc-row[data-active="true"] {
  background: rgba(155, 201, 174, 0.10);
}
html body .ubc-row[data-active="true"] .ubc-rowTitle { color: var(--term-cyan); }
html body .ubc-row:disabled { cursor: default; opacity: 0.5; }
html body .ubc-rowMark {
  flex: none;
  width: 8px;
  color: #566a61;
  font-weight: 700;
}
html body .ubc-row[data-active="true"] .ubc-rowMark { color: var(--term-accent); }
html body .ubc-rowMain {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
}
html body .ubc-rowTitle {
  overflow: hidden;
  color: inherit;
  font-weight: inherit;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html body .ubc-rowSub {
  margin-top: 1px;
  overflow: hidden;
  color: #7f9088;
  font-size: 9.5px;
  line-height: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html body .ubc-rowMeta {
  flex: none;
  color: #7f9088;
  font-size: 9.5px;
  white-space: nowrap;
}
html body .ubc-row[data-active="true"] .ubc-rowMeta { color: #9caaa3; }
html body .ubc-more {
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 3px 9px 4px 24px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: #8fa098;
  font-family: var(--term-mono) !important;
  font-size: 10.5px !important;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
}
html body .ubc-more:hover {
  background: rgba(155, 201, 174, 0.08);
  color: #b0d8be;
}
html body .ubc-branch {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  gap: 4px;
  min-width: 0;
  max-width: 240px;
  height: 28px;
  padding: 0 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
  white-space: nowrap;
  cursor: text;
  -webkit-user-select: text;
  user-select: text;
}
html body .ubc-branchIcon {
  display: inline-flex;
  flex: none;
  color: inherit;
}
html body .ubc-branchName {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html body .ubc-running {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  color: var(--term-accent) !important;
}
html body .ubc-loader {
  display: block;
  flex: none;
  width: 13px;
  height: 13px;
  animation: ubc-loader-spin 1.5s linear infinite;
}
@keyframes ubc-loader-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  html body .ubc-loader { animation: none !important; }
}
html body .ubc-empty {
  padding: 18px 10px;
  color: #8fa098;
  font-size: 11px;
  text-align: center;
  white-space: pre-wrap;
}
html body .ubc-error {
  flex: none;
  margin: 6px 8px 0;
  padding: 6px 7px;
  border: 1px solid #5e3b37;
  background: rgba(231, 156, 149, 0.06);
  color: #efb0a9;
  font-size: 10.5px;
  line-height: 1.45;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
html body .ubc-errorMark {
  margin-right: 5px;
  color: #e79c95;
  font-weight: 700;
}
@media (max-width: 900px) {
  html body .ubc-new .ubc-buttonText,
  html body .ubc-triggerConversation .ubc-triggerText { display: none; }
  html body .ubc-bar::after { display: none; }
}

/* macOS Desktop hides the sidebar column entirely when it collapses and
   mounts its reopen / New Session seat in the frame's top-left band, measured
   by --dsh-frame-leading-clearance. The header nav shares that header, so
   move it past the band and drop the title row's own clearance pad (the pad
   would otherwise stack after our nav and squeeze the title out). The
   header's inline padding already supplies 12px of that distance; removing
   the bar's trailing divider and padding return the room that offset costs. */
/* DSH 0.4.1 moved conversation.header.leading into its own header grid column
   and resets --dsh-frame-leading-clearance on that column, so the frame's
   published clearance no longer reaches our nav. Restore inheritance on the
   stable data-conversation-header-leading seat so the margin below follows
   the frame's 160px band (84px in fullscreen) again. */
html[data-platform="darwin"] body [data-conversation-header-leading] {
  --dsh-frame-leading-clearance: inherit;
}
html[data-platform="darwin"] body .ubc-headerBar {
  margin-left: max(0px, calc(var(--dsh-frame-leading-clearance, 0px) - 12px));
  padding-right: 0;
}
html[data-platform="darwin"] body .ubc-headerBar::after { display: none; }
html[data-platform="darwin"] :is([class$="_header"], [class*="_header "]):has(.ubc-headerBar) [class*="_titleRow"] {
  padding-inline-start: 0 !important;
}

/* Use the same compact, icon-only navigation as Windows Desktop. macOS keeps
   the conversation-header seat because its traffic lights and shell.leading
   controls own the caption band, but the controls themselves match. They are
   also hidden while the sidebar is open, as on Windows. */
html[data-platform="darwin"] body .ubc-headerBar {
  gap: 8px;
  height: 28px;
}
html[data-platform="darwin"] body .ubc-headerBar .ubc-divider { margin: 0; }
html[data-platform="darwin"] body .ubc-headerBar .ubc-trigger,
html[data-platform="darwin"] body .ubc-headerBar .ubc-new {
  width: 28px;
  height: 28px;
  max-width: none;
  padding: 0;
  gap: 0;
  border: 0;
  justify-content: center;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px !important;
}
html[data-platform="darwin"] body .ubc-headerBar .ubc-trigger:hover,
html[data-platform="darwin"] body .ubc-headerBar .ubc-new:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
html[data-platform="darwin"] body .ubc-headerBar .ubc-trigger[aria-expanded="true"] {
  border-color: transparent;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
html[data-platform="darwin"] body .ubc-headerBar .ubc-new:disabled {
  background: transparent;
  color: #5d6d65;
}
html[data-platform="darwin"] body .ubc-headerBar .ubc-icon {
  width: 16px;
  height: 16px;
  color: inherit;
}
html[data-platform="darwin"]:not(:has([data-sidebar-collapsed='true'])) .ubc-headerBar {
  display: none !important;
}
/* DSH's macOS shell.leading seat sits at top 11 (28px controls, centre 25).
   The generic header padding is 4; restore the top inset so our borderless
   28px controls and the conversation title share that centre line. */
html[data-platform="darwin"] body :is([class$="_header"], [class*="_header "]):has(.ubc-headerBar) {
  padding-top: 11px !important;
}

/* Windows Desktop puts the sidebar toggle and New Session controls in the
   native caption row. The same navigation is mounted there through the
   frame-wide overlay layer, fixed beside those controls; the header copy is
   hidden. Other platforms keep the conversation-header seat. */
html[data-windows-titlebar] .ubc-headerBar { display: none !important; }
html:not([data-windows-titlebar]) .ubc-captionBar { display: none !important; }
html[data-windows-titlebar] .ubc-captionBar {
  position: fixed;
  top: calc((var(--dsh-windows-titlebar-height, 40px) - 28px) / 2);
  left: 84px;
  z-index: 31;
  height: 28px;
  gap: 8px;
  padding-right: 0;
  pointer-events: auto;
  -webkit-app-region: no-drag;
}
html[data-windows-titlebar] .ubc-captionBar::after { display: none; }
html[data-windows-titlebar] .ubc-captionBar .ubc-divider {
  margin: 0;
}
html[data-windows-titlebar] .ubc-captionBar .ubc-trigger,
html[data-windows-titlebar] .ubc-captionBar .ubc-new {
  width: 28px;
  height: 28px;
  max-width: none;
  padding: 0;
  gap: 0;
  border: 0;
  justify-content: center;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px !important;
}
html[data-windows-titlebar] .ubc-captionBar .ubc-trigger:hover,
html[data-windows-titlebar] .ubc-captionBar .ubc-new:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
html[data-windows-titlebar] .ubc-captionBar .ubc-trigger[aria-expanded="true"] {
  border-color: transparent;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
html[data-windows-titlebar] .ubc-captionBar .ubc-new:disabled {
  background: transparent;
  color: #5d6d65;
}
html[data-windows-titlebar] .ubc-captionBar .ubc-icon {
  width: 16px;
  height: 16px;
  color: inherit;
}
html[data-windows-titlebar]:not(:has([data-sidebar-collapsed='true'])) .ubc-captionBar {
  display: none !important;
}
/* DSH 0.4.1 assigns --dsh-windows-menu-start directly on the native menu
   host while the Windows sidebar column is collapsed
   (html[data-windows-sidebar-collapsed] [data-windows-menu]); that local
   84px value shadows the root value measured from our caption bar. Give
   the host its start back from the root so the native menu stays after
   our controls instead of overlapping them. */
html[data-windows-titlebar][data-windows-sidebar-collapsed] [data-windows-menu] {
  --dsh-windows-menu-start: inherit;
}

/* The two global panel shortcuts appended to the compact top bar. */
html body .ubc-panelButton[aria-current="page"] {
  border-color: #4c6d5c;
  background: rgba(155, 201, 174, 0.09);
  color: #e4ece7;
}
html[data-platform="darwin"] body .ubc-headerBar .ubc-panelButton[aria-current="page"],
html[data-windows-titlebar] .ubc-captionBar .ubc-panelButton[aria-current="page"] {
  border-color: transparent;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
`;

    function EmptyBrand() {
      return null;
    }

    // Header navigation is owned by this plugin, so it also owns its copy.
    const NAV_NS = 'ui-brand-cleanup';
    const NAV_ZH = {
      'workspace.defaultName': '默认工作区',
      'nav.navigation': '工作区、对话与面板导航',
      'nav.workspaces': '工作区',
      'nav.switchWorkspace': '切换工作区',
      'nav.conversations': '对话',
      'nav.switchConversation': '切换对话',
      'nav.newWorkspace': '新工作区',
      'nav.newWorkspace.label': '打开新工作区：选择文件夹',
      'nav.picking': '选择中…',
      'nav.opening': '打开中…',
      'nav.searchWorkspace': '搜索工作区…',
      'nav.searchConversation': '搜索对话…',
      'nav.emptyWorkspaces': '还没有工作区\n用顶部「新工作区」选择文件夹',
      'nav.emptyConversations': '还没有对话\n选一个工作区开始新对话',
      'nav.noResults': '没有匹配项',
      'nav.loading': '载入中…',
      'nav.loadFailed': '载入失败',
      'nav.ungrouped': '未分组',
      'nav.workspaceCount': '{count} 个工作区',
      'nav.conversationCount': '{count} 个对话',
      'nav.sessionCount': '{count} 个对话',
      'nav.expandConversations': '展开其余 {count} 个对话',
      'nav.collapseConversations': '收起',
      'nav.gitBranch': '当前 Git 分支',
      'nav.running': '正在运行',
      'nav.automation': '自动化任务',
      'nav.plugins': '插件',
      'nav.error': '操作失败：{message}',
      'nav.disabled': '当前权限不允许',
    };
    const NAV_EN = {
      'workspace.defaultName': 'Default Workspace',
      'nav.navigation': 'Workspace, conversation, and panel navigation',
      'nav.workspaces': 'Workspace',
      'nav.switchWorkspace': 'Switch workspace',
      'nav.conversations': 'Chats',
      'nav.switchConversation': 'Switch conversation',
      'nav.newWorkspace': 'New workspace',
      'nav.newWorkspace.label': 'Open a new workspace: choose a folder',
      'nav.picking': 'Choosing…',
      'nav.opening': 'Opening…',
      'nav.searchWorkspace': 'Search workspaces…',
      'nav.searchConversation': 'Search conversations…',
      'nav.emptyWorkspaces': 'No workspaces yet\nUse "New workspace" above to choose a folder',
      'nav.emptyConversations': 'No conversations yet\nPick a workspace to start a new chat',
      'nav.noResults': 'No matches',
      'nav.loading': 'Loading…',
      'nav.loadFailed': 'Failed to load',
      'nav.ungrouped': 'Ungrouped',
      'nav.workspaceCount': '{count} workspaces',
      'nav.conversationCount': '{count} conversations',
      'nav.sessionCount': '{count} chats',
      'nav.expandConversations': 'Show {count} more conversations',
      'nav.collapseConversations': 'Show less',
      'nav.gitBranch': 'Current Git branch',
      'nav.running': 'Running',
      'nav.automation': 'Automation tasks',
      'nav.plugins': 'Plugins',
      'nav.error': 'Action failed: {message}',
      'nav.disabled': 'Unavailable with the current access',
    };

    // DSH's right panel floor, and the room our conversation reading measure
    // (640px) plus its 24px side clearance needs in the centre column.
    const RIGHTBAR_MIN_WIDTH = 300;
    const RIGHTBAR_CONVERSATION_RESERVE = 664;

    function FolderGlyph({ size = 14 } = {}) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('path', {
          d: 'M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M3.63501 7.66614H12.3647',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
      );
    }

    function ChatGlyph({ size = 14 } = {}) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        strokeWidth: 1,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('path', {
          d: 'M5 6.75H11',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M5 9H8',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M2.37067 11.2497C1.5872 9.89252 1.32042 8.29798 1.61945 6.7597C1.91847 5.22141 2.76317 3.84293 3.99801 2.87809C5.23285 1.91325 6.7747 1.427 8.33964 1.50888C9.90458 1.59076 11.3873 2.23526 12.5147 3.32369C13.6422 4.41232 14.3384 5.8717 14.4751 7.43304C14.6118 8.99438 14.1797 10.5525 13.2585 11.8205C12.3372 13.0885 10.9889 13.9809 9.4617 14.3334C8.18666 14.6277 6.8587 14.529 5.64964 14.0601C5.17095 13.8745 4.76937 13.4929 4.26509 13.3963C3.67389 13.2832 2.95232 13.5595 2.0377 14.3334',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
      );
    }

    function ProjectAddGlyph({ size = 14 } = {}) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        strokeWidth: 1,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('path', {
          d: 'M5.54492 2.06738C5.91034 2.06754 6.26318 2.20149 6.53711 2.44336L7.94043 3.68164V4.7998C7.71462 4.74105 7.50367 4.63139 7.32617 4.47461L5.87598 3.19238C5.78477 3.11185 5.66658 3.06754 5.54492 3.06738H2.94922C2.67322 3.06738 2.44946 3.29145 2.44922 3.56738V12.4326C2.44927 12.7087 2.67311 12.9326 2.94922 12.9326H12.9326C13.2086 12.9325 13.4326 12.7086 13.4326 12.4326V8.53613H14.4326V12.4326C14.4326 13.2609 13.7609 13.9325 12.9326 13.9326H2.94922C2.12083 13.9326 1.44927 13.261 1.44922 12.4326V3.56738C1.44946 2.73916 2.12094 2.06738 2.94922 2.06738H5.54492Z',
          fill: 'currentColor',
        }),
        h('path', {
          d: 'M9.75977 4.50208H14.5509',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M12.1492 6.89758L12.1492 2.10642',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
      );
    }

    function ChevronGlyph() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 10,
        height: 10,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'square',
        strokeLinejoin: 'miter',
        'aria-hidden': true,
        focusable: 'false',
      },
        h('path', { d: 'M4.2 6.2L8 10l3.8-3.8' }),
      );
    }

    function AutomationGlyph({ size = 14 } = {}) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        strokeWidth: 1,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('circle', {
          cx: 8,
          cy: 8,
          r: 6.5,
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M8 4V8.5L11 10',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
      );
    }

    function PluginsGlyph({ size = 14 } = {}) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        strokeWidth: 1,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('path', {
          d: 'M7.84457 5.06199C11.6605 4.93876 14.7962 6.14848 14.8484 7.76397C14.8875 8.97461 13.1838 10.0696 10.7215 10.5942',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M5.12742 8.07731C5.00419 4.26138 6.21391 1.12568 7.8294 1.07351C9.04004 1.03441 10.135 2.73808 10.6596 5.20037',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M8.02457 10.6802C4.20865 10.8034 1.07294 9.5937 1.02077 7.97821C0.981678 6.76758 2.68535 5.67262 5.14763 5.14798',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
        h('path', {
          d: 'M10.7476 7.89535C10.8708 11.7113 9.66109 14.847 8.0456 14.8991C6.83496 14.9382 5.74 13.2346 5.21536 10.7723',
          stroke: 'currentColor',
          vectorEffect: 'non-scaling-stroke',
        }),
      );
    }

    function LoaderGlyph({ size = 13 } = {}) {
      return h('svg', {
        className: 'ubc-loader',
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        strokeWidth: 1.4,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('circle', {
          cx: 8,
          cy: 8,
          r: 6,
          stroke: 'currentColor',
          opacity: 0.25,
        }),
        h('path', {
          d: 'M8 2A6 6 0 0 1 14 8',
          stroke: 'currentColor',
        }),
      );
    }

    function errorText(reason) {
      if (reason instanceof Error && reason.message) return reason.message;
      return String(reason);
    }

    function folderBaseName(path) {
      const parts = String(path || '').split(/[\\/]+/).filter(Boolean);
      return parts.length > 0 ? parts[parts.length - 1] : '';
    }

    function workspaceLabel(workspace, t) {
      if (workspace.title === 'default-workspace') return t('workspace.defaultName');
      if (workspace.title) return workspace.title;
      return folderBaseName(workspace.path) || t('nav.workspaces');
    }

    function sessionLabel(summary) {
      return summary?.displayTitle || summary?.title || summary?.id || '';
    }

    // Mirror the expanded sidebar's per-Workspace conversation watermark:
    // show five non-blank chats by default and let the list's button reveal
    // the rest in five-row steps. Attention-bearing chats may raise the
    // default watermark automatically, just as they do in the sidebar.
    const CONVERSATION_WATERMARK_BASE = 5;
    const CONVERSATION_WATERMARK_AUTO_MAX = 50;

    /**
     * Top-bar navigation that does not depend on the sidebar:
     * workspace switcher, conversation switcher, and the new-workspace action.
     */
    function TopNav(props) {
      const {
        t, useSessions, useWorkspaces, useSessionStatus, useRemoteAccess, useDocumentPortal,
        useDocumentViewport, usePanelInfo, pickDirectory, createWorkspace, openWorkspace,
        openSession, selectPanel, placement = 'header',
      } = props;
      const sessions = useSessions(state => state);
      const workspaces = useWorkspaces(state => state);
      const sessionStatuses = useSessionStatus(state => state);
      const activePanelId = usePanelInfo(info => info.activePanelId);
      const viewport = useDocumentViewport();
      const Portal = useDocumentPortal();
      const canCreateWorkspace = useRemoteAccess('workspace/create');
      const canStartSession = useRemoteAccess('session/create');
      const [menu, setMenu] = useState(null);
      const [query, setQuery] = useState('');
      const [busy, setBusy] = useState(null);
      const [error, setError] = useState(null);
      const [position, setPosition] = useState({ top: 0, left: 8, width: 300, maxHeight: 360 });
      const [raisedConversations, setRaisedConversations] = useState({});
      const workspaceButtonRef = useRef(null);
      const conversationButtonRef = useRef(null);
      const newWorkspaceButtonRef = useRef(null);
      const barRef = useRef(null);
      const popRef = useRef(null);
      const searchRef = useRef(null);

      const byId = sessions.byId;
      const archived = useMemo(() => new Set(workspaces.archivedSessionIds), [workspaces.archivedSessionIds]);
      const pinned = useMemo(() => new Set(workspaces.pinnedSessionIds), [workspaces.pinnedSessionIds]);

      // The main view is identified by its retained Session, mirroring the
      // Workspace browser. Subagent/side views show their owning conversation.
      const currentSession = useMemo(() => {
        let row = Object.values(byId).find(candidate => (candidate.retainedBy?.mainView ?? 0) > 0);
        const seen = new Set();
        while (row && (row.origin === 'subagent' || row.origin === 'side') && row.parentId && !seen.has(row.id)) {
          seen.add(row.id);
          const parent = byId[row.parentId];
          if (!parent) break;
          row = parent;
        }
        return row;
      }, [byId]);
      const currentId = currentSession?.id;

      const activeWorkspace = useMemo(() => {
        if (currentId === undefined) return undefined;
        const direct = workspaces.items.find(workspace => workspace.sessionIds.includes(currentId));
        if (direct) return direct;
        const cwd = byId[currentId]?.cwd;
        return cwd ? workspaces.items.find(workspace => workspace.path === cwd) : undefined;
      }, [workspaces.items, currentId, byId]);

      const workspaceRows = useMemo(() => workspaces.items.map(workspace => ({
        id: workspace.workspaceId,
        title: workspaceLabel(workspace, t),
        path: workspace.path,
        count: workspace.sessionIds.length,
        active: workspace.workspaceId === activeWorkspace?.workspaceId,
      })), [workspaces.items, activeWorkspace, t]);

      const conversationGroups = useMemo(() => {
        const groups = [];
        const accounted = new Set();
        const compare = (left, right) => {
          const leftPinned = pinned.has(left) ? 0 : 1;
          const rightPinned = pinned.has(right) ? 0 : 1;
          if (leftPinned !== rightPinned) return leftPinned - rightPinned;
          const recency = (byId[right]?.updatedAt ?? 0) - (byId[left]?.updatedAt ?? 0);
          if (recency !== 0) return recency;
          return left < right ? -1 : left > right ? 1 : 0;
        };
        const visible = (id) => {
          const summary = byId[id];
          return summary !== undefined
            && summary.blank !== true
            && summary.origin !== 'subagent'
            && summary.origin !== 'side'
            && !archived.has(id);
        };
        for (const workspace of workspaces.items) {
          const ids = [];
          for (const id of workspace.sessionIds) {
            accounted.add(id);
            if (visible(id)) ids.push(id);
          }
          ids.sort(compare);
          if (ids.length > 0) {
            groups.push({
              key: workspace.workspaceId,
              title: workspaceLabel(workspace, t),
              path: workspace.path,
              sessions: ids,
            });
          }
        }
        const stray = sessions.ids.filter(id => !accounted.has(id) && visible(id));
        stray.sort(compare);
        if (stray.length > 0) {
          groups.push({ key: '__ungrouped', title: t('nav.ungrouped'), path: '', sessions: stray });
        }
        return groups;
      }, [workspaces.items, sessions.ids, byId, archived, pinned, t]);

      const totalConversations = useMemo(
        () => conversationGroups.reduce((total, group) => total + group.sessions.length, 0),
        [conversationGroups],
      );
      const filteredWorkspaces = useMemo(() => {
        const needle = query.trim().toLowerCase();
        if (needle === '') return workspaceRows;
        return workspaceRows.filter(row => `${row.title} ${row.path}`.toLowerCase().includes(needle));
      }, [workspaceRows, query]);
      const filteredGroups = useMemo(() => {
        const needle = query.trim().toLowerCase();
        if (needle === '') return conversationGroups;
        const result = [];
        for (const group of conversationGroups) {
          const groupMatches = `${group.title} ${group.path}`.toLowerCase().includes(needle);
          const ids = groupMatches
            ? group.sessions
            : group.sessions.filter((id) => {
              const summary = byId[id];
              return `${sessionLabel(summary)} ${summary?.cwd ?? ''} ${id}`.toLowerCase().includes(needle);
            });
          if (ids.length > 0) result.push({ ...group, sessions: ids });
        }
        return result;
      }, [conversationGroups, query, byId]);

      const conversationBaselines = useMemo(() => {
        const baselines = new Map();
        for (const group of conversationGroups) {
          let required = 0;
          let index = 0;
          for (const id of group.sessions) {
            index += 1;
            if (index > CONVERSATION_WATERMARK_AUTO_MAX) break;
            const summary = byId[id];
            const status = sessionStatuses.get(id);
            const pending = status?.pendingInteraction;
            const catalog = sessions.projectionsBySession?.[id]?.values?.subagentCatalog;
            const runningChild = Array.isArray(catalog) && catalog.some((child) => {
              const childState = sessionStatuses.get(child.id);
              return (childState?.running ?? byId[child.id]?.running) === true;
            });
            const attention = (status?.running ?? summary?.running) === true
              || runningChild
              || (pending !== undefined
                && (pending.kind === 'approval' || pending.kind === 'plan-review' || pending.kind === 'question'))
              || status?.completionUnread === true
              || id === currentId;
            if (attention) required = index;
          }
          baselines.set(group.key, Math.max(CONVERSATION_WATERMARK_BASE, required));
        }
        return baselines;
      }, [conversationGroups, sessionStatuses, byId, currentId, sessions.projectionsBySession]);

      const workspaceLoading = workspaces.phase !== 'ready' && workspaces.state !== 'error';
      const workspaceFailed = workspaces.phase !== 'ready' && workspaces.state === 'error';
      const conversationLoading = sessions.phase !== 'ready';
      const showSearch = menu === 'workspace'
        ? workspaceRows.length > 5
        : totalConversations > 5;

      useLayoutEffect(() => {
        if (menu === null) return undefined;
        const trigger = menu === 'workspace' ? workspaceButtonRef.current : conversationButtonRef.current;
        if (!trigger) return undefined;
        const measure = () => {
          const rect = trigger.getBoundingClientRect();
          const viewportWidth = viewport?.width || window.innerWidth;
          const viewportHeight = viewport?.height || window.innerHeight;
          const width = Math.max(240, Math.min(340, viewportWidth - 16));
          let left = rect.left;
          if (left + width > viewportWidth - 8) left = Math.max(8, viewportWidth - 8 - width);
          const top = rect.bottom + 6;
          const maxHeight = Math.max(120, Math.min(420, viewportHeight - top - 12));
          setPosition(current => (
            current.top === top
            && current.left === left
            && current.width === width
            && current.maxHeight === maxHeight
              ? current
              : { top, left, width, maxHeight }
          ));
        };
        measure();
        window.addEventListener('resize', measure);
        document.addEventListener('scroll', measure, true);
        return () => {
          window.removeEventListener('resize', measure);
          document.removeEventListener('scroll', measure, true);
        };
      }, [menu, viewport?.width, viewport?.height]);

      // The Windows Desktop caption appends its application menu at
      // --dsh-windows-menu-start. Measure this caption nav and move that
      // start past the controls so it follows the workspace/conversation
      // cluster instead of overlapping it.
      useLayoutEffect(() => {
        if (placement !== 'caption') return undefined;
        const root = document.documentElement;
        const bar = barRef.current;
        if (!bar || !root.hasAttribute('data-windows-titlebar')) return undefined;
        const previousStart = root.style.getPropertyValue('--dsh-windows-menu-start');
        let frame = 0;
        const restoreMenuStart = () => {
          if (previousStart === '') root.style.removeProperty('--dsh-windows-menu-start');
          else root.style.setProperty('--dsh-windows-menu-start', previousStart);
        };
        const applyMenuStart = () => {
          const rect = bar.getBoundingClientRect();
          // Hidden while the sidebar is open: let the Desktop's own
          // 48px caption-menu start apply again.
          if (rect.width <= 0) {
            restoreMenuStart();
            return;
          }
          root.style.setProperty('--dsh-windows-menu-start', `${Math.ceil(rect.right + 8)}px`);
        };
        const scheduleUpdate = () => {
          if (frame !== 0) return;
          frame = requestAnimationFrame(() => {
            frame = 0;
            applyMenuStart();
          });
        };
        applyMenuStart();
        const resizeObserver = new ResizeObserver(scheduleUpdate);
        resizeObserver.observe(bar);
        const frameElement = bar.closest('[data-shell-overlay]')?.parentElement ?? null;
        const mutationObserver = new MutationObserver(applyMenuStart);
        if (frameElement !== null) {
          mutationObserver.observe(frameElement, {
            attributes: true,
            attributeFilter: ['data-sidebar-collapsed'],
          });
        } else {
          mutationObserver.observe(document.body, {
            attributes: true,
            subtree: true,
            attributeFilter: ['data-sidebar-collapsed'],
          });
        }
        window.addEventListener('resize', scheduleUpdate);
        return () => {
          resizeObserver.disconnect();
          mutationObserver.disconnect();
          window.removeEventListener('resize', scheduleUpdate);
          if (frame !== 0) cancelAnimationFrame(frame);
          restoreMenuStart();
        };
      }, [placement]);

      useEffect(() => {
        if (menu === null) return undefined;
        const frame = requestAnimationFrame(() => {
          (searchRef.current || popRef.current)?.focus();
        });
        return () => cancelAnimationFrame(frame);
      }, [menu]);

      useEffect(() => {
        if (menu !== null) return;
        setRaisedConversations(previous => (Object.keys(previous).length === 0 ? previous : {}));
      }, [menu]);

      useEffect(() => {
        if (menu === null) return undefined;
        const onPointerDown = (event) => {
          const target = event.target;
          if (!(target instanceof Node)) return;
          if (popRef.current?.contains(target)) return;
          if (workspaceButtonRef.current?.contains(target) || conversationButtonRef.current?.contains(target)) return;
          setMenu(null);
          setQuery('');
          setError(null);
        };
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.defaultPrevented) return;
          event.preventDefault();
          event.stopPropagation();
          const trigger = menu === 'workspace' ? workspaceButtonRef.current : conversationButtonRef.current;
          setMenu(null);
          setQuery('');
          setError(null);
          trigger?.focus();
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown, true);
        };
      }, [menu]);

      const focusTrigger = (which) => {
        requestAnimationFrame(() => {
          const target = which === 'workspace'
            ? workspaceButtonRef
            : which === 'conversation'
              ? conversationButtonRef
              : newWorkspaceButtonRef;
          target.current?.focus();
        });
      };

      const toggleMenu = (next) => {
        if (busy !== null) return;
        if (menu === next) {
          setMenu(null);
          setQuery('');
          setError(null);
          return;
        }
        setQuery('');
        setError(null);
        setMenu(next);
      };

      const showMenuError = (reason) => {
        setQuery('');
        setError(t('nav.error', { message: errorText(reason) }));
        setMenu('workspace');
      };

      const chooseWorkspace = async (workspaceId) => {
        if (busy !== null || !canStartSession) return;
        setMenu(null);
        setQuery('');
        setError(null);
        setBusy('opening');
        focusTrigger('workspace');
        try {
          await openWorkspace(workspaceId);
        } catch (reason) {
          showMenuError(reason);
        } finally {
          setBusy(null);
        }
      };

      const addWorkspace = async () => {
        if (busy !== null || !canCreateWorkspace || !canStartSession) return;
        setMenu(null);
        setQuery('');
        setError(null);
        setBusy('picking');
        let failed = false;
        try {
          const path = await pickDirectory();
          if (path === null || path === '') return;
          setBusy('opening');
          const workspaceId = await createWorkspace(path);
          await openWorkspace(workspaceId);
        } catch (reason) {
          failed = true;
          showMenuError(reason);
        } finally {
          setBusy(null);
          if (!failed) focusTrigger('new');
        }
      };

      const selectConversation = (sessionId) => {
        setMenu(null);
        setQuery('');
        setError(null);
        focusTrigger('conversation');
        // A global panel (automation tasks, plugins) replaces the conversation
        // column without changing currentId, so the retained conversation must
        // still reopen when picked from the switcher.
        if (sessionId !== currentId || activePanelId !== null) openSession(sessionId);
      };

      const renderWorkspaceItems = () => {
        if (workspaceFailed) return h('div', { className: 'ubc-empty' }, t('nav.loadFailed'));
        if (workspaceLoading) return h('div', { className: 'ubc-empty' }, t('nav.loading'));
        if (workspaceRows.length === 0) return h('div', { className: 'ubc-empty' }, t('nav.emptyWorkspaces'));
        if (filteredWorkspaces.length === 0) return h('div', { className: 'ubc-empty' }, t('nav.noResults'));
        return filteredWorkspaces.map(row => h('button', {
          key: row.id,
          type: 'button',
          className: 'ubc-row',
          'data-active': row.active ? 'true' : 'false',
          title: row.path,
          disabled: busy !== null || !canStartSession,
          onClick: () => { void chooseWorkspace(row.id); },
        },
          h('span', { className: 'ubc-rowMark', 'aria-hidden': 'true' }, row.active ? '>' : ''),
          h('span', { className: 'ubc-rowMain' },
            h('span', { className: 'ubc-rowTitle' }, row.title),
            h('span', { className: 'ubc-rowSub' }, row.path),
          ),
          h('span', { className: 'ubc-rowMeta' }, t('nav.sessionCount', { count: row.count })),
        ));
      };

      const renderConversationItems = () => {
        if (workspaceFailed) return h('div', { className: 'ubc-empty' }, t('nav.loadFailed'));
        if (conversationLoading || workspaceLoading) return h('div', { className: 'ubc-empty' }, t('nav.loading'));
        if (totalConversations === 0) return h('div', { className: 'ubc-empty' }, t('nav.emptyConversations'));
        if (filteredGroups.length === 0) return h('div', { className: 'ubc-empty' }, t('nav.noResults'));
        const searching = query.trim() !== '';
        return filteredGroups.map((group) => {
          const baseline = conversationBaselines.get(group.key) ?? CONVERSATION_WATERMARK_BASE;
          const watermark = Math.max(baseline, raisedConversations[group.key] ?? 0);
          const visibleIds = searching ? group.sessions : group.sessions.slice(0, watermark);
          const hiddenCount = group.sessions.length - visibleIds.length;
          const expanded = hiddenCount === 0;
          const showOverflow = !searching && group.sessions.length > baseline;
          return h(React.Fragment, { key: group.key },
            h('div', { className: 'ubc-group', title: group.path || undefined },
              h('span', { className: 'ubc-groupName' }, group.title),
              h('span', { className: 'ubc-groupRule' }),
              h('span', { className: 'ubc-groupCount' }, String(group.sessions.length)),
            ),
            visibleIds.map((id) => {
            const summary = byId[id];
            const title = sessionLabel(summary);
            const active = id === currentId;
            const liveRunning = sessionStatuses.get(id)?.running;
            const running = liveRunning === undefined ? summary?.running === true : liveRunning;
            return h('button', {
              key: id,
              type: 'button',
              className: 'ubc-row',
              'data-active': active ? 'true' : 'false',
              title,
              onClick: () => { selectConversation(id); },
            },
              h('span', { className: 'ubc-rowMark', 'aria-hidden': 'true' }, active ? '>' : ''),
              h('span', { className: 'ubc-rowMain' },
                h('span', { className: 'ubc-rowTitle' }, title),
              ),
              running
                ? h('span', {
                  className: 'ubc-rowMeta ubc-running',
                  title: t('nav.running'),
                  role: 'img',
                  'aria-label': t('nav.running'),
                }, h(LoaderGlyph))
                : null,
            );
          }),
            showOverflow && h('button', {
              type: 'button',
              className: 'ubc-more',
              'aria-expanded': expanded ? 'true' : 'false',
              onClick: () => {
                if (expanded) {
                  setRaisedConversations((previous) => {
                    if (!(group.key in previous)) return previous;
                    const next = { ...previous };
                    delete next[group.key];
                    return next;
                  });
                  return;
                }
                setRaisedConversations(previous => ({
                  ...previous,
                  [group.key]: hiddenCount <= CONVERSATION_WATERMARK_BASE ? Infinity : watermark + CONVERSATION_WATERMARK_BASE,
                }));
              },
            }, expanded ? t('nav.collapseConversations') : t('nav.expandConversations', { count: hiddenCount })),
          );
        });
      };

      const activeWorkspaceTitle = activeWorkspace
        ? workspaceLabel(activeWorkspace, t)
        : t('nav.workspaces');
      const caption = placement === 'caption';
      const compact = caption || document.documentElement.dataset.platform === 'darwin';
      const iconSize = compact ? 16 : 14;
      const menuLabel = menu === 'workspace' ? t('nav.workspaces') : t('nav.conversations');
      const newWorkspaceLabel = busy === 'picking'
        ? t('nav.picking')
        : busy === 'opening'
          ? t('nav.opening')
          : t('nav.newWorkspace');
      const openPanel = (panelId) => {
        setMenu(null);
        setQuery('');
        setError(null);
        selectPanel(panelId);
      };

      return h(React.Fragment, null,
        h('div', {
          ref: barRef,
          className: placement === 'caption' ? 'ubc-bar ubc-captionBar' : 'ubc-bar ubc-headerBar',
          role: 'navigation',
          'aria-label': t('nav.navigation'),
        },
          h('button', {
            ref: conversationButtonRef,
            type: 'button',
            className: 'ubc-trigger ubc-triggerConversation',
            'aria-haspopup': 'dialog',
            'aria-expanded': menu === 'conversation' ? 'true' : 'false',
            'aria-label': t('nav.switchConversation'),
            title: t('nav.switchConversation'),
            onClick: () => { toggleMenu('conversation'); },
          },
            h('span', { className: 'ubc-icon' }, h(ChatGlyph, { size: iconSize })),
            !compact && h('span', { className: 'ubc-triggerText' }, t('nav.conversations')),
            !compact && h('span', { className: 'ubc-chevron' }, h(ChevronGlyph)),
          ),
          h('span', { className: 'ubc-divider', 'aria-hidden': 'true' }),
          h('button', {
            ref: workspaceButtonRef,
            type: 'button',
            className: 'ubc-trigger ubc-triggerWorkspace',
            'aria-haspopup': 'dialog',
            'aria-expanded': menu === 'workspace' ? 'true' : 'false',
            'aria-label': activeWorkspace
              ? `${t('nav.switchWorkspace')}: ${activeWorkspaceTitle}`
              : t('nav.switchWorkspace'),
            title: activeWorkspace
              ? `${t('nav.switchWorkspace')}: ${activeWorkspaceTitle}`
              : t('nav.switchWorkspace'),
            onClick: () => { toggleMenu('workspace'); },
          },
            h('span', { className: 'ubc-icon' }, h(FolderGlyph, { size: iconSize })),
            !compact && h('span', { className: 'ubc-triggerText' }, activeWorkspaceTitle),
            !compact && h('span', { className: 'ubc-chevron' }, h(ChevronGlyph)),
          ),
          h('button', {
            ref: newWorkspaceButtonRef,
            type: 'button',
            className: 'ubc-new',
            disabled: busy !== null || !canCreateWorkspace || !canStartSession,
            'aria-label': newWorkspaceLabel,
            title: !canCreateWorkspace || !canStartSession
              ? t('nav.disabled')
              : busy !== null
                ? newWorkspaceLabel
                : t('nav.newWorkspace.label'),
            onClick: () => { void addWorkspace(); },
          },
            h('span', { className: 'ubc-icon' }, h(ProjectAddGlyph, { size: iconSize })),
            !compact && h('span', { className: 'ubc-buttonText' }, newWorkspaceLabel),
          ),
          compact && h(React.Fragment, null,
            h('span', { className: 'ubc-divider ubc-panelDivider', 'aria-hidden': 'true' }),
            h('button', {
              type: 'button',
              className: 'ubc-trigger ubc-panelButton',
              'data-panel': 'schedules',
              'aria-label': t('nav.automation'),
              title: t('nav.automation'),
              'aria-current': activePanelId === 'schedules' ? 'page' : undefined,
              onClick: () => { openPanel('schedules'); },
            },
              h('span', { className: 'ubc-icon' }, h(AutomationGlyph, { size: iconSize })),
            ),
            h('button', {
              type: 'button',
              className: 'ubc-trigger ubc-panelButton',
              'data-panel': 'plugins',
              'aria-label': t('nav.plugins'),
              title: t('nav.plugins'),
              'aria-current': activePanelId === 'plugins' ? 'page' : undefined,
              onClick: () => { openPanel('plugins'); },
            },
              h('span', { className: 'ubc-icon' }, h(PluginsGlyph, { size: iconSize })),
            ),
          ),
        ),
        menu !== null && h(Portal, null,
          h('div', {
            ref: popRef,
            className: 'ubc-pop',
            'data-kind': menu,
            role: 'dialog',
            'aria-label': menuLabel,
            tabIndex: -1,
            style: {
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.width}px`,
              maxHeight: `${position.maxHeight}px`,
            },
          },
            h('div', { className: 'ubc-popHead' },
              h('span', { className: 'ubc-popTitle' }, menuLabel),
              h('span', { className: 'ubc-popCount' }, menu === 'workspace'
                ? t('nav.workspaceCount', { count: workspaceRows.length })
                : t('nav.conversationCount', { count: totalConversations })),
            ),
            showSearch && h('div', { className: 'ubc-searchWrap' },
              h('input', {
                ref: searchRef,
                className: 'ubc-search',
                type: 'text',
                value: query,
                placeholder: menu === 'workspace' ? t('nav.searchWorkspace') : t('nav.searchConversation'),
                'aria-label': menu === 'workspace' ? t('nav.searchWorkspace') : t('nav.searchConversation'),
                spellCheck: false,
                autoComplete: 'off',
                onChange: event => { setQuery(event.target.value); },
              }),
            ),
            error !== null && menu === 'workspace' && h('div', { className: 'ubc-error', role: 'alert' },
              h('span', { className: 'ubc-errorMark' }, '!'),
              error,
            ),
            h('div', { className: 'ubc-list' },
              menu === 'workspace' ? renderWorkspaceItems() : renderConversationItems(),
            ),
          ),
        ),
      );
    }

    function HeaderNav(props) {
      return h(TopNav, { ...props, placement: 'header' });
    }

    function CaptionNav(props) {
      return h(TopNav, { ...props, placement: 'caption' });
    }

    const GIT_BRANCH_ROUTE = 'ui-brand-cleanup/git-branch';
    const GIT_BRANCH_REFRESH_MS = 15000;

    function GitBranchGlyph() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 14,
        height: 14,
        fill: 'currentColor',
        'aria-hidden': true,
        focusable: 'false',
      },
        h('path', {
          d: 'M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z',
        }),
      );
    }

    /**
     * Passive Git branch label beside the composer modes. It reads the current
     * session directory (including the workingDirectory projection after a
     * worktree move), then asks the Host for the branch. The span is not a
     * button: its text stays selectable and its mousedown never reaches the
     * composer handler that redirects a click back to the editor.
     */
    function GitBranchChip(props) {
      const { sessionId, useSessions, t } = props;
      const cwd = useSessions((state) => {
        if (sessionId === undefined) return undefined;
        const live = state.projectionsBySession?.[sessionId]?.values?.workingDirectory;
        if (typeof live === 'string' && live !== '') return live;
        const listed = state.byId[sessionId]?.projectionValues?.workingDirectory;
        if (typeof listed === 'string' && listed !== '') return listed;
        const header = state.byId[sessionId]?.cwd;
        return typeof header === 'string' ? header : undefined;
      });
      const [branch, setBranch] = useState(null);

      useEffect(() => {
        if (typeof cwd !== 'string' || cwd === '') {
          setBranch(null);
          return undefined;
        }
        let stopped = false;
        let controller = null;
        let latestRequest = 0;
        const read = () => {
          controller?.abort();
          controller = typeof AbortController === 'function' ? new AbortController() : null;
          const request = ++latestRequest;
          const url = GIT_BRANCH_ROUTE + '?cwd=' + encodeURIComponent(cwd);
          fetch(url, {
            headers: { accept: 'application/json' },
            credentials: 'same-origin',
            ...(controller === null ? {} : { signal: controller.signal }),
          }).then((response) => (response.ok ? response.json() : null))
            .then((payload) => {
              if (stopped || request !== latestRequest) return;
              setBranch(payload !== null && typeof payload?.branch === 'string' && payload.branch !== ''
                ? payload.branch
                : null);
            })
            .catch(() => {
              if (!stopped && request === latestRequest) setBranch(null);
            });
        };
        setBranch(null);
        read();
        const timer = setInterval(() => {
          if (document.visibilityState !== 'hidden') read();
        }, GIT_BRANCH_REFRESH_MS);
        const onFocus = () => {
          if (document.visibilityState !== 'hidden') read();
        };
        window.addEventListener('focus', onFocus);
        return () => {
          stopped = true;
          clearInterval(timer);
          window.removeEventListener('focus', onFocus);
          controller?.abort();
        };
      }, [cwd]);

      if (branch === null) return null;
      return h('span', {
        className: 'ubc-branch',
        title: t('nav.gitBranch'),
        'aria-label': t('nav.gitBranch') + ': ' + branch,
        onMouseDown: (event) => event.stopPropagation(),
      },
        h('span', { className: 'ubc-branchIcon', 'aria-hidden': true }, h(GitBranchGlyph)),
        h('span', { className: 'ubc-branchName' }, branch),
      );
    }

    // Running indicator: show a compact terminal "Working <duration>" label
    // while keeping the shipped icon and animation untouched.
    const WORKING_PREFIX = 'Working ';
    const WORKING_SUFFIX = ' ···';
    const WORKING_INITIAL = `${WORKING_PREFIX}···`;
    const DURATION_UNIT_RE = /(\d+)\s*(小时|時間|时|h|ч|分钟|分|m|м|秒|s|с)/giu;
    const WORKING_LABEL_RE = /^Working (?:(\d+)小时)?(?:(\d+)分)?(\d+)秒(?: ···)?$/u;

    function isWorkingLabel(value) {
      return value === WORKING_INITIAL || value === 'Working...' || WORKING_LABEL_RE.test(value);
    }

    function formatWorkingSeconds(totalSeconds) {
      const total = Math.max(0, Math.floor(totalSeconds));
      const hours = Math.floor(total / 3600);
      const minutes = Math.floor(total / 60) % 60;
      const seconds = total % 60;
      let label = WORKING_PREFIX;
      if (hours > 0) label += `${hours}小时`;
      if (minutes > 0) label += `${minutes}分`;
      label += `${seconds}秒`;
      return `${label}${WORKING_SUFFIX}`;
    }

    function toWorkingLabel(label) {
      if (isWorkingLabel(label)) return label;
      let hours = 0;
      let minutes = 0;
      let seconds = 0;
      let matched = false;
      for (const match of label.matchAll(DURATION_UNIT_RE)) {
        const value = Number(match[1]);
        const unit = match[2].toLowerCase();
        if (unit === '小时' || unit === '時間' || unit === '时' || unit === 'h' || unit === 'ч') hours = value;
        else if (unit === '分钟' || unit === '分' || unit === 'm' || unit === 'м') minutes = value;
        else seconds = value;
        matched = true;
      }
      // The initial "deep diving" label has no elapsed duration yet.
      if (!matched) return WORKING_INITIAL;
      return formatWorkingSeconds(hours * 3600 + minutes * 60 + seconds);
    }

    // DSH Desktop opens at 1280 x 820. Request the compact default once per
    // window through the renderer APIs Electron maps to BrowserWindow: the same
    // code resizes on Windows and macOS and leaves the minimum-size constraint
    // in place. `data-platform` is written by the Desktop preload only, so an
    // ordinary browser session is left alone.
    //
    // This shell treats resizeTo() in content-area terms and moveTo() grows the
    // window by its frame, so work in frame-adjusted sizes and resize after
    // moving. That still leaves the outer window at the old 960 x 608 bounds.
    const COMPACT_WINDOW_WIDTH = 960;
    const COMPACT_WINDOW_HEIGHT = 608;
    const COMPACT_WINDOW_KEY = 'ui-brand-cleanup: window sized';
    let compactWindowHandled = false;

    function applyCompactWindowSize() {
      if (compactWindowHandled) return;
      compactWindowHandled = true;

      const root = document.documentElement;
      const platform = root.dataset.platform;
      if (platform !== 'win32' && platform !== 'darwin') return;
      if (root.dataset.fullscreen === 'true' || document.fullscreenElement) return;

      try {
        if (window.sessionStorage.getItem(COMPACT_WINDOW_KEY) === '1') return;
      } catch {
        // Storage may be unavailable; the in-memory guard still applies for
        // this module instance, and the page still works without the resize.
      }

      const frameWidth = Math.max(0, window.outerWidth - window.innerWidth);
      const frameHeight = Math.max(0, window.outerHeight - window.innerHeight);
      const contentWidth = Math.max(1, COMPACT_WINDOW_WIDTH - frameWidth);
      const contentHeight = Math.max(1, COMPACT_WINDOW_HEIGHT - frameHeight);
      const area = window.screen;
      if (Number.isFinite(area.availLeft) && Number.isFinite(area.availTop)) {
        window.moveTo(
          Math.round(area.availLeft + (area.availWidth - COMPACT_WINDOW_WIDTH) / 2 + frameWidth),
          Math.round(area.availTop + (area.availHeight - COMPACT_WINDOW_HEIGHT) / 2),
        );
      }
      window.resizeTo(contentWidth, contentHeight);
      try {
        window.sessionStorage.setItem(COMPACT_WINDOW_KEY, '1');
      } catch {
        // The resize itself is already done; remembering it is best effort.
      }
    }

    const BRAND_SLOTS = [
      'sidebar.brand.mark',
      'sidebar.brand.name',
      'conversation.hero.brand.mark',
    ];

    return {
      inject: ['slots', 'locale', 'layout', 'uiWorkspace', 'workspaces'],
      apply(ctx) {
        try {
          applyCompactWindowSize();
        } catch (error) {
          console.warn('ui-brand-cleanup: could not size the desktop window', error);
        }

        ctx.effect(
          () => ctx.locale.register(NAV_NS, { zh: NAV_ZH, en: NAV_EN }),
          'ui-brand-cleanup: navigation dictionaries',
        );

        // The shipped right panel defaults to 45% of the frame, which on this
        // compact window squeezes the conversation well below its 640px reading
        // measure. Keep the push layout, but cap the right panel so the centre
        // keeps that room (never below DSH's own 300px right-panel floor).
        ctx.effect(() => {
          const layout = ctx.layout;
          if (!layout || typeof layout.openRightbar !== 'function') return undefined;
          const panels = layout.panels;
          const originalOpenRightbar = layout.openRightbar;
          const patchedOpenRightbar = function (track, fullscreen) {
            let cappedWidth = null;
            if (track && !fullscreen) {
              const frame = document.querySelector('[data-shell-overlay]')?.parentElement ?? null;
              const sidebarTrack = frame ? Number.parseFloat(frame.style.gridTemplateColumns) : 0;
              const sidebarWidth = Number.isFinite(sidebarTrack) ? sidebarTrack : 0;
              const panel = document.querySelector(
                '[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]',
              );
              const rawWidth = panel?.style.getPropertyValue('--dsh-sidebar-right-panel-width') ?? '';
              const currentWidth = Number.parseFloat(rawWidth);
              const available = window.innerWidth - sidebarWidth;
              const fallbackWidth = Math.round(window.innerWidth * 0.45);
              const warmWidth = Number.isFinite(currentWidth) ? currentWidth : fallbackWidth;
              const targetWidth = Math.max(
                RIGHTBAR_MIN_WIDTH,
                Math.min(warmWidth, available - RIGHTBAR_CONVERSATION_RESERVE),
              );
              if (!Number.isFinite(currentWidth) || targetWidth < currentWidth) {
                cappedWidth = targetWidth;
              }
            }
            const result = originalOpenRightbar.call(this, track, fullscreen);
            if (cappedWidth !== null && panels && typeof panels.setRightbar === 'function') {
              panels.setRightbar(cappedWidth);
              cappedWidth = null;
            }
            return result;
          };
          try {
            layout.openRightbar = patchedOpenRightbar;
          } catch (error) {
            console.warn('ui-brand-cleanup: could not adapt the right panel width', error);
            return undefined;
          }
          if (layout.openRightbar !== patchedOpenRightbar) return undefined;
          return () => {
            if (layout.openRightbar === patchedOpenRightbar) layout.openRightbar = originalOpenRightbar;
          };
        }, 'ui-brand-cleanup: right panel width');

        // Own the stylesheet directly in the document head so the theme is present
        // from the first render of a cold start, without depending on slot render order.
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-ui-brand-cleanup', '');
          style.textContent = css;
          document.head.appendChild(style);
          return () => { style.remove(); };
        }, 'ui-brand-cleanup: terminal stylesheet');


        // Replace only the real text node of the preview badge and keep it in sync.
        ctx.effect(() => {
          const badgeSelector = '[data-conversation-content] [class*="_previewBadge"]';
          const replacedTexts = new Map();
          const replaceBadgeText = () => {
            for (const badge of document.querySelectorAll(badgeSelector)) {
              const walker = document.createTreeWalker(badge, NodeFilter.SHOW_TEXT);
              let node = walker.nextNode();
              while (node !== null) {
                if (node.nodeValue !== VERSION) {
                  if (!replacedTexts.has(node)) replacedTexts.set(node, node.nodeValue);
                  node.nodeValue = VERSION;
                }
                node = walker.nextNode();
              }
            }
          };
          const restoreBadgeText = () => {
            for (const [node, text] of replacedTexts) {
              if (node.nodeValue === VERSION) node.nodeValue = text;
            }
            replacedTexts.clear();
          };
          const affectsBadge = (record) => {
            if (record.type === 'characterData') {
              const parent = record.target.parentElement;
              return parent !== null && parent.closest(badgeSelector) !== null;
            }
            if (record.target.nodeType === 1 && record.target.closest(badgeSelector) !== null) {
              return true;
            }
            for (const node of record.addedNodes) {
              if (node.nodeType === 1
                && (node.matches(badgeSelector) || node.querySelector(badgeSelector) !== null)) {
                return true;
              }
            }
            return false;
          };
          replaceBadgeText();
          const root = document.body || document.documentElement;
          const observer = new MutationObserver((records) => {
            if (records.some(affectsBadge)) replaceBadgeText();
          });
          observer.observe(root, {
            childList: true,
            subtree: true,
            characterData: true,
          });
          return () => {
            observer.disconnect();
            restoreBadgeText();
          };
        }, 'ui-brand-cleanup: version badge text');

        // Rewrite the live running indicator's visible label; the icon stays a sibling.
        ctx.effect(() => {
          const runningTextSelector = '[data-chat-running] [class*="_runningText"]';
          const originalTexts = new Map();
          const originalShimmerAttrs = new Map();
          const rewriteRunningLabels = (scope) => {
            const elements = [];
            if (scope && scope.nodeType === 1) {
              if (scope.matches(runningTextSelector)) elements.push(scope);
              elements.push(...scope.querySelectorAll(runningTextSelector));
            } else {
              elements.push(...document.querySelectorAll(runningTextSelector));
            }
            for (const el of elements) {
              const baseCopy = Array.from(el.children).find(child => child.getAttribute('aria-hidden') !== 'true');
              if (!baseCopy) continue;
              const walker = document.createTreeWalker(baseCopy, NodeFilter.SHOW_TEXT);
              const textNode = walker.nextNode();
              if (!textNode) continue;
              const raw = textNode.nodeValue ?? '';
              let label;
              if (isWorkingLabel(raw)) {
                label = raw;
              } else {
                label = toWorkingLabel(raw);
                if (label !== raw) {
                  originalTexts.set(textNode, raw);
                  textNode.nodeValue = label;
                }
              }
              for (const deco of el.querySelectorAll('[data-shimmer-text]')) {
                const current = deco.getAttribute('data-shimmer-text');
                if (current === null || current === label) continue;
                if (!isWorkingLabel(current)) originalShimmerAttrs.set(deco, current);
                deco.setAttribute('data-shimmer-text', label);
              }
            }
          };
          rewriteRunningLabels(null);
          const root = document.body || document.documentElement;
          const observer = new MutationObserver((records) => {
            const affected = new Set();
            let scanAll = false;
            for (const record of records) {
              if (record.type === 'attributes') {
                const target = record.target;
                if (target.nodeType === 1 && target.closest && target.closest('[data-chat-running]')) {
                  scanAll = true;
                }
                continue;
              }
              if (record.type === 'characterData') {
                const parent = record.target.parentElement;
                if (parent && parent.closest(runningTextSelector)) scanAll = true;
                continue;
              }
              const target = record.target;
              if (target.nodeType === 1 && target.closest(runningTextSelector)) scanAll = true;
              for (const node of record.addedNodes) {
                if (node.nodeType !== 1) continue;
                if (node.matches(runningTextSelector) || node.querySelector(runningTextSelector)) {
                  const match = node.matches(runningTextSelector) ? node : node.querySelector(runningTextSelector);
                  affected.add(match);
                }
              }
            }
            if (scanAll) rewriteRunningLabels(null);
            else for (const el of affected) rewriteRunningLabels(el);
          });
          observer.observe(root, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['data-shimmer-text'],
          });
          return () => {
            observer.disconnect();
            for (const [node, original] of originalTexts) {
              if (isWorkingLabel(node.nodeValue ?? '')) node.nodeValue = original;
            }
            for (const [deco, original] of originalShimmerAttrs) {
              if (isWorkingLabel(deco.getAttribute('data-shimmer-text') ?? '')) {
                deco.setAttribute('data-shimmer-text', original);
              }
            }
            originalTexts.clear();
            originalShimmerAttrs.clear();
          };
        }, 'ui-brand-cleanup: running status label');

        for (const name of BRAND_SLOTS) {
          ctx.slots.inject(name, () => ctx.slots.register({
            name,
            priority: -100,
          }, EmptyBrand));
        }

        // Sidebar-free navigation. Windows Desktop mounts it in the native
        // caption row beside the sidebar toggle and New Session controls;
        // other platforms keep it before the conversation title.
        const navInjected = () => ({
          pickDirectory: () => ctx.uiWorkspace.pickDirectory(),
          createWorkspace: async (path) => (await ctx.workspaces.create({ path })).workspaceId,
          openWorkspace: workspaceId => ctx.uiWorkspace.openWorkspace(workspaceId),
          openSession: (sessionId) => { ctx.uiWorkspace.openSession(sessionId); },
          selectPanel: (panelId) => { ctx.layout.selectPanel(panelId); },
        });
        ctx.slots.inject('conversation.header.leading', () => ctx.slots.register({
          name: 'conversation.header.leading',
          locale: NAV_NS,
          inject: navInjected,
        }, HeaderNav));
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'ui-brand-cleanup-caption-nav',
          order: 10,
          locale: NAV_NS,
          inject: navInjected,
        }, CaptionNav));
        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'ui-brand-cleanup-git-branch',
          order: 10,
          locale: NAV_NS,
        }, GitBranchChip));
      },
    };
  },
});
