# Design Brief — OptiTest

**Purpose & Tone:** Refined minimalism for AI-driven test optimization. Trustworthy, calm, data-focused. Every pixel serves information architecture or functional affordance.

**Differentiation:** Layered depth through intentional structural zones. Sidebar acts as visual anchor with controlled color. Card clusters use light shadows (never glows). Motion has choreography: spring easing on hover, fade on load, slide for modals.

## Palette (OKLCH L C H)

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary (Blue) | 0.65 0.18 264 | 0.72 0.16 264 | Trust, CTAs, active states |
| Secondary (Purple) | 0.58 0.15 302 | 0.65 0.14 302 | AI/intelligence insight |
| Accent (Teal) | 0.68 0.13 186 | 0.75 0.12 186 | Highlight, emphasis |
| Success (Green) | 0.72 0.14 142 | 0.78 0.13 142 | Optimization wins |
| Destructive (Coral) | 0.58 0.15 22 | 0.68 0.14 22 | Errors, warnings (muted) |
| Background | 0.98 0.02 0 | 0.14 0.01 0 | Page background |
| Card | 1.0 0.01 0 | 0.2 0.01 0 | Content surfaces |
| Border | 0.94 0.01 0 | 0.32 0.01 0 | Dividers, inputs |

## Typography

| Layer | Font | Size | Weight | Usage |
|-------|------|------|--------|-------|
| Display | Plus Jakarta Sans | 32–48px | 600 | Page titles, section headers |
| Body | Inter | 14–16px | 400–500 | Content, labels, descriptions |
| Mono | JetBrains Mono | 12–13px | 400 | Test IDs, code, technical output |

## Structural Zones

| Zone | Treatment | Notes |
|------|-----------|-------|
| Header | `bg-card` + `border-b` light border | Subtle elevation, fixed height 64px |
| Sidebar | `bg-sidebar` with `--sidebar-primary` accent on active nav | Logo top, nav items middle, settings bottom |
| Main Content | `bg-background` with `bg-card` for sections | Card-based layout, 16px gaps, max-width 1400px |
| KPI Cards | `bg-card` + `shadow-card` + `gradient-primary-subtle` on hover | 4-column grid on desktop, 2x2 on tablet |
| Charts | `bg-card` + `shadow-card` | 60% width on desktop, stacked on tablet |
| Upload Panel | `border-2 dashed border-border` + `bg-muted/30` on hover | Rounded 8px, padding 32px |
| Modal | `bg-card` + `shadow-elevated` + fade-in animation | Center-aligned, dark overlay `bg-black/50` |

## Spacing & Rhythm

- Grid: 8px base (rem: 0.5rem)
- Container padding: 24px (desktop), 16px (tablet), 12px (mobile)
- Card padding: 20px
- Section gaps: 16px horizontal, 24px vertical
- Typography line-height: 1.5 (body), 1.2 (headings)

## Component Patterns

- **Buttons**: Primary (blue), Secondary (grey), Destructive (coral). States: default, hover (brightness +8%), active (opacity 90%), disabled (opacity 40%).
- **Inputs**: Rounded 4px, border-input, focus ring-2 ring-primary, placeholder opacity 50%.
- **Cards**: Rounded 8px, shadow-card, hover: shadow-elevated + gradient-primary-subtle (spring easing).
- **Nav Item**: Rounded 6px, hover bg-muted, active: bg-primary text-primary-foreground.
- **Tooltips**: Dark bg-card text-foreground, rounded 4px, fade-in on hover.
- **Loading**: pulse-gentle animation on skeleton elements, spinner blue primary.

## Motion & Micro-interactions

| Interaction | Animation | Duration | Easing |
|-------------|-----------|----------|--------|
| Hover (buttons, cards) | Brightness + spring scale | 200ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Load (cards, charts) | fade-in | 400ms | ease-out |
| Modal open | fade-in + scale-in | 300ms | ease-out |
| Sidebar toggle | slide-in-from-left | 300ms | spring |
| Data refresh | pulse-gentle | 2s loop | ease-in-out |
| Validation error | shake + text-red | 200ms | ease-in-out |

## Constraints & Anti-patterns

- No glows, no blur effects, no excessive gradients
- No hover states on disabled elements
- No custom cursors unless game-like affordance
- Favor transparency + color over layered shadows for depth
- Minimal decoration; functional clarity first
- Chart colors from palette; never use default recharts palette

## Signature Detail

**Layered card clusters with micro-shadows**: Each KPI card casts a precise `shadow-card` (0 2px 8px). On interactive zones (charts, clustering viz), elevated cards use `shadow-elevated` (0 4px 16px). This creates visual hierarchy without plastic depth — a refined touch that differentiates from flat design while avoiding skeuomorphism.

