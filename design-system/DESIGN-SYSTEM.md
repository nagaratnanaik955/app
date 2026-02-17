# KodNest Premium Build System

A premium SaaS design system for B2C product. Calm, intentional, coherent, confident. One mind designed it—no visual drift.

---

## Design philosophy

- **Calm, Intentional, Coherent, Confident**
- Not flashy, not loud, not playful, not hackathon-style
- No gradients, no glassmorphism, no neon colors, no animation noise

---

## Color system (4 colors max)

| Token | Value | Use |
|-------|--------|-----|
| `--kn-background` | `#F7F6F3` | Off-white background |
| `--kn-text-primary` | `#111111` | Primary text |
| `--kn-accent` | `#8B0000` | Deep red — primary actions, focus |
| `--kn-success` | `#4A5D4A` | Muted green — success, shipped |
| `--kn-warning` | `#8B7355` | Muted amber — in progress, warning |

Borders and subtle UI use `rgba(17, 17, 17, …)` derived from primary text. No extra hues.

---

## Typography

- **Headings:** Serif (`Georgia` / `Times New Roman`), large, confident, generous spacing
- **Body:** Sans-serif (`Segoe UI` / system-ui), 16–18px, line-height 1.6–1.8
- **Text blocks:** Max width `720px` (`.kn-text-block`)
- No decorative fonts, no random sizes

---

## Spacing scale (strict)

Use only: **8px, 16px, 24px, 40px, 64px**

- `--kn-space-1` = 8px  
- `--kn-space-2` = 16px  
- `--kn-space-3` = 24px  
- `--kn-space-4` = 40px  
- `--kn-space-5` = 64px  

Never use 13px, 27px, etc. Whitespace is part of the design.

---

## Global layout structure

Every page follows this order:

1. **Top Bar** — Left: project name · Center: Step X / Y · Right: status badge
2. **Context Header** — Large serif headline, one-line subtext, clear purpose
3. **Primary Workspace (70%)** — Main product interaction; clean cards, no crowding
4. **Secondary Panel (30%)** — Step explanation, copyable prompt, actions (Copy, Build in Lovable, It Worked, Error, Add Screenshot)
5. **Proof Footer** — Checklist: □ UI Built □ Logic Working □ Test Passed □ Deployed

Classes: `.kn-app`, `.kn-top-bar`, `.kn-context-header`, `.kn-main`, `.kn-workspace`, `.kn-panel`, `.kn-proof-footer`.

---

## Components

| Component | Rules |
|-----------|--------|
| **Primary button** | `.kn-btn.kn-btn-primary` — solid deep red |
| **Secondary button** | `.kn-btn.kn-btn-secondary` — outlined |
| **Inputs / Textarea** | `.kn-input`, `.kn-textarea` — clean border, clear focus (accent border) |
| **Cards** | `.kn-card` — subtle border, no drop shadow, balanced padding |
| **Badge** | `.kn-badge`, `.kn-badge--not-started`, `--in-progress`, `--shipped` |
| **Prompt box** | `.kn-prompt-box` — copyable content, calm styling |
| **Error state** | `.kn-error-state` — what went wrong + how to fix, never blame user |
| **Empty state** | `.kn-empty-state` — next action, never feel dead |
| **Proof checkbox** | `.kn-proof-checkbox` — footer checklist items |

Same border radius (`--kn-radius`: 6px) and hover/transition behavior everywhere.

---

## Interaction rules

- **Transitions:** 150–200ms, ease-in-out (`--kn-transition`, `--kn-transition-slow`)
- No bounce, no parallax

---

## Error & empty states

- **Errors:** Explain what went wrong and how to fix it. Never blame the user.
- **Empty:** Provide the next action. Never feel dead.

---

## File structure

```
design-system/
  index.css       ← Import this (loads tokens, base, components, layout)
  tokens.css      ← Colors, typography, spacing, layout constants
  base.css        ← Reset, body, headings, text block
  components.css  ← Buttons, inputs, cards, badges, prompt box, error/empty, proof checkbox
  layout.css      ← Top bar, context header, workspace, panel, proof footer
  layout-shell.html  ← Reference HTML structure (no product logic)
  DESIGN-SYSTEM.md   ← This document
```

---

## Usage

Link the design system in your app:

```html
<link rel="stylesheet" href="design-system/index.css" />
```

Or in CSS:

```css
@import url("./design-system/index.css");
```

Use the class names and structure from `layout-shell.html` as the canonical page shell. Do not introduce new colors, spacing values, or decorative effects—keep one coherent system.
