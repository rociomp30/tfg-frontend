# Design System Specification: The Digital Curator

## 1. Overview & Creative North Star
The North Star for this system is **"The Digital Curator."** In the complex field of genomic analysis, our role is not to simply display data, but to organize it with clinical precision and editorial elegance. We move away from the "medical clutter" of legacy software—characterized by dense grids and harsh borders—and toward an experience that feels like a premium digital publication.

This system breaks the "template" look through **Tonal Architecture**. We achieve structure through intentional asymmetry, massive breathing room (whitespace), and overlapping surfaces. By treating data as a curated exhibit rather than a spreadsheet, we foster a sense of calm authority and absolute trust.

---

## 2. Colors: Tonal Architecture
The palette is rooted in a sophisticated range of cool whites and deep, intellectual purples. We do not use color to "decorate"; we use it to direct the eye and define hierarchy.

### The "No-Line" Rule
**Explicit Instruction:** Traditional 1px solid borders are prohibited for sectioning. Boundaries must be defined solely through background color shifts or subtle tonal transitions.
*   **Method:** A `surface-container-low` (#eff4ff) section should sit directly on a `background` (#f8f9ff) to define a region. If a hard stop is needed, use a change in surface tier, never a line.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper or frosted glass.
*   **Base:** `surface` (#f8f9ff)
*   **Deepest Level:** `surface-container-lowest` (#ffffff) for primary content cards to make them "pop" against the background.
*   **Structural Layers:** Use `surface-container` (#e5eeff) and `surface-container-high` (#dce9ff) for sidebars or utility panels to create a natural, receding depth.

### The "Glass & Gradient" Rule
To elevate the "Digital Curator" feel, floating elements (modals, popovers) should utilize **Glassmorphism**:
*   **Token:** `surface-container-lowest` at 80% opacity with a `24px` backdrop-blur.
*   **Signature Textures:** For high-impact CTAs or Hero sections, apply a subtle linear gradient (45°) from `primary` (#5300b7) to `primary-container` (#6d28d9). This adds "soul" and prevents the interface from feeling sterile.

---

## 3. Typography: Editorial Authority
We utilize a dual-font strategy to balance character with readability.

*   **Display & Headlines (Plus Jakarta Sans):** These are our "editorial" voices. Use `display-lg` (3.5rem) and `headline-md` (1.75rem) with tighter letter-spacing (-0.02em) to create an authoritative, modern look.
*   **Body & Labels (Inter):** Inter provides clinical clarity. `body-md` (0.875rem) is the workhorse for genomic data. Use `label-md` (0.75rem) in all-caps with increased letter-spacing (+0.05em) for category tags to enhance the "curated" feel.

The hierarchy communicates that the platform is both a scientific tool and a high-end intelligence service. Large headlines create a sense of scale, while precise body text ensures no detail is lost.

---

## 4. Elevation & Depth: Tonal Layering
We reject traditional drop shadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-lowest` card placed on a `surface-container-low` background creates a "soft lift."
*   **Ambient Shadows:** If a floating effect is required (e.g., a genomic sequence tooltip), use an extra-diffused shadow:
    *   `box-shadow: 0 12px 32px -4px rgba(11, 28, 48, 0.08);`
    *   The shadow uses a tinted `on-surface` color, mimicking natural ambient light.
*   **The "Ghost Border" Fallback:** If a border is essential for accessibility, it must be a **Ghost Border**: Use `outline-variant` (#ccc3d7) at **15% opacity**. 100% opaque borders are strictly forbidden.

---

## 5. Components: Precision Primitives

### Buttons
*   **Primary:** Background: `primary` (#5300b7); Text: `on-primary` (#ffffff); Radius: `lg` (0.5rem). Use the signature gradient on hover.
*   **Secondary:** Background: `secondary-fixed` (#e8ddff); Text: `on-secondary-fixed` (#21005e). No border.
*   **Tertiary:** No background. Text: `primary`. Subtle underline on hover.

### Input Fields
*   **Style:** Filled style using `surface-container-highest` (#d3e4fe) with a `2px` bottom-only highlight in `primary` on focus. Forgo the four-sided box to keep the "editorial" cleanliness.
*   **Error State:** Use `error` (#ba1a1a) for text and a `surface-container-lowest` background with an `error_container` ghost border.

### Cards & Lists
*   **The "No-Divider" Rule:** Never use horizontal lines to separate list items. Use vertical white space (16px–24px) or a alternating subtle background shift (`surface` to `surface-container-low`).
*   **Genomic Chips:** Use `secondary-container` (#ab8ffe) for neutral data points and `primary-fixed` (#ebddff) for active selections. Radius: `full`.

### Specialist Component: The Data Sheet
Instead of a standard table, use **"The Data Sheet"**: A series of `surface-container-lowest` horizontal strips with `lg` (0.5rem) corner radius, separated by 8px of whitespace. This allows each row of genomic data to feel like a distinct, curated object.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts (e.g., a wide left column for data and a narrow, floating right column for curation notes).
*   **Do** embrace "uncomfortable" amounts of whitespace to reduce cognitive load.
*   **Do** use `ROUND_EIGHT` (0.5rem) consistently across all primary containers.
*   **Do** use `surface-tint` for subtle highlights in iconography.

### Don't
*   **Don't** use 100% black text. Always use `on-surface` (#0b1c30) for better optical comfort.
*   **Don't** use standard "Material" shadows. If it looks like a default shadow, it’s too heavy.
*   **Don't** clutter the screen with icons. Use typography to lead, and icons only to support.
*   **Don't** use "Alert Red" for everything—reserve `error` (#ba1a1a) for critical genomic mismatches only.