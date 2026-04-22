# Design Brief

## Direction
Italian minimalist editorial aesthetic — premium curated buying assistant, not a marketplace. Clean grid, typography-first hierarchy, generous whitespace, warm neutral palette with burnished terracotta accents. Serif headings (Fraunces), sans-serif body (DM Sans). Light mode. Micro-interactions: smooth transitions, subtle hover elevation, soft shadows.

## Palette (OKLCH)
| Role | Light | Dark |
|------|-------|------|
| Background | 0.98 0.01 70 | 0.15 0.01 50 |
| Foreground | 0.16 0.02 40 | 0.92 0.01 60 |
| Card | 0.99 0.01 60 | 0.18 0.01 50 |
| Accent (CTA) | 0.58 0.12 30 | 0.65 0.11 32 |
| Muted | 0.92 0.02 50 | 0.22 0.01 50 |
| Border | 0.88 0.01 60 | 0.28 0.01 50 |

## Typography
| Role | Font | Scale | Weight |
|------|------|-------|--------|
| Display (H1–H2) | Fraunces | 2.25rem–3.5rem | 600–700 |
| Body | DM Sans | 1rem | 400–500 |
| Mono (code/table) | Geist Mono | 0.875rem | 400 |

## Structural Zones
| Zone | Treatment |
|------|-----------|
| Header | Minimal, no border, soft light bg, generous padding |
| Hero | Full-width, editorial layout, centered search bar, deep charcoal text on warm off-white |
| Cards | Soft shadows (shadow-subtle), warm white bg, subtle borders, medium radius, hover-lift animation |
| Footer | Muted background (--muted), refined type, light borders |
| Sidebar (filters/admin) | Warm off-white, subtle borders, compact hierarchy |

## Component Patterns
- **CTAs**: Warm terracotta bg (--accent), white text, smooth transitions, hover with subtle lift
- **Input fields**: Light muted borders, soft focus ring (--accent color), generous padding
- **Tables**: Light striped rows, soft borders, readable data type scale, sticky headers
- **Cards**: Warm white background, soft shadows, medium radius (0.625rem), smooth hover animations
- **Filters**: Sidebar layout, vertical stack, soft selections, no heavy styling

## Motion & Micro-interactions
- **Default transition**: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Card hover**: fade-in + shadow-elevated + -translate-y-1 (lift effect)
- **Button hover**: smooth background shift + soft shadow
- **Page entry**: slide-up 0.3s animation for major sections
- **No bouncy, flashy, or heavy animations** — refinement through subtlety

## Shadows
- **shadow-subtle**: 0 2px 8px oklch(0 0 0 / 0.05) — cards, input focus
- **shadow-elevated**: 0 8px 16px oklch(0 0 0 / 0.08) — modals, hover states

## Tone & Differentiation
Premium editorial experience — users feel guided by a knowledgeable curator, not pushed by commerce. Warm terracotta accents signal trustworthy CTAs. Generous whitespace and serif typography reinforce editorial confidence. Mobile-first responsive layout (sm/md/lg breakpoints). Light mode optimized; dark mode available for accessibility.

## Constraints
- Never use bright colors or heavy gradients — maintain refinement
- No rounded corners >0.625rem except full (buttons, pills)
- Serif display font only in headings; body always sans-serif
- All color tokens must be OKLCH values — no hex or named colors
- Shadows always use oklch(0 0 0 / alpha) — never rgb/hex black

