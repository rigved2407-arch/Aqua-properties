# Aqua Properties premium redesign

## Scope and architecture
Static responsive homepage prototype in semantic HTML, CSS, and vanilla JavaScript. No server or database is required. The design retains the Aqua Properties identity, property-discovery intent, and official contact details, while using locally authored layout and motion. Custom property visuals are served from the project's reserved Manus image URLs.

## Approved visual direction
- **Design movement:** Dubai luxury-property editorial, with cinematic architectural photography and crisp magazine typography.
- **Core principles:** aspirational but trustworthy; property search stays immediate; depth is purposeful rather than ornamental; layouts remain calm, accessible, and responsive.
- **Color philosophy:** Aqua's deep teal anchors the brand. Warm ivory, limestone, and muted brass make the experience feel tactile and residential rather than flashy.
- **Layout paradigm:** generous editorial split compositions with a wide immersive hero, compact layered search console, and image-led discovery modules.
- **Signature elements:** fine brass rules and eyebrow labels; scroll-revealed floating image panels; a layered, softly lit search surface.
- **Interaction philosophy:** cinematic, scroll-reactive depth balanced with clear click/focus feedback; pointer lighting is limited to fine pointers, and motion always yields to accessibility preferences.
- **Animation:** deepen the visual choreography with a hero image drifting on scroll, heading/search layers moving at distinct depths, large property imagery parallaxing inside perspective cards, soft pointer-following light, and a quiet brass reading-progress rail. Use one-shot perspective reveals rather than continuous spinning; no motion is required to understand content. Keep updates requestAnimationFrame-batched, avoid layout-triggering properties, and disable non-essential transforms for `prefers-reduced-motion`.
- **Typography:** DM Sans for interface/body, Cormorant Garamond for editorial display; responsive `clamp()` hierarchy and high legibility.
- **Brand essence:** a Dubai real-estate partner connecting people to considered property opportunities; assured, discerning, welcoming.
- **Brand voice:** warm, direct, knowledgeable. Examples: “Find a place that feels like yours.” / “A considered way to move in Dubai.”
- **Wordmark & logo:** exact Aqua Properties vector wordmark path data sourced from the official homepage's published logo component and saved as a referenced SVG asset; paired only with official brand name text where necessary.
- **Signature brand color:** deep Aqua teal, sampled from official site navigation (`#002a32`).

## Existing-site preservation record
- **Preserve:** recognizable Aqua logo, Dubai focus, Buy / Off Plan / Rent discovery labels, property search concept, WhatsApp/call/email contact paths, company address and ORN.
- **Improve:** hierarchy, cinematic property photography, responsive search presentation, tactile details, and accessible 3D-inspired interactions.
- **Remove:** no known dead controls or compliance copy are rewritten; no unsupported listing prices or performance claims are introduced.
- **Protected contracts:** brand identity, main journey labels, current company contact details, existing address and ORN.
- **Highest-risk change:** excessive perspective or animation could hurt readability/performance; keep effects subtle and provide static/reduced-motion fallbacks.
- **Fallback:** clean flat card rendering and native scroll if pointer/scroll motion is unavailable.
