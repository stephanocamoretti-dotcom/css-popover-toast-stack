<p align="right">
  <a href="./README.es.md">🇪🇸 Leer en Español</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="CSS Popover Toast Stack Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-TypeScript-3178C6?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/HTML-Popover_Manual-38BDF8?style=for-the-badge&logo=html5&logoColor=white" alt="Popover API" />
  <img src="https://img.shields.io/badge/CSS-Anchor_Positioning-34D399?style=for-the-badge&logo=css3&logoColor=white" alt="CSS Anchor Positioning" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License" />
</p>

# css-popover-toast-stack

A zero-library **Top-Layer Toast Stack & Contextual Popover Kit** in **React 19 + TypeScript**. It uses **`popover="manual"`** (`showPopover()`) to stack simultaneous non-dismissing alerts above all modals and layouts, **CSS Anchor Positioning** (`anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks: flip-block`) for declarative tooltips, and **`@starting-style` + `allow-discrete`** for smooth entry/exit animations.

---

## Why Native Popover + CSS Anchor Positioning

<p align="center">
  <img src="./assets/popover-anchor-architecture.svg" alt="Legacy Portals vs Native Popover and CSS Anchor Positioning" width="100%" />
</p>

---

## Top-Layer & Anchor Flow

```mermaid
flowchart LR
    Action["User Action or Telemetry"] -->|"showPopover"| Manual["popover manual in Top Layer"]
    Manual -->|"@starting-style"| Stack["Stacked Toast Slot --toast-index"]
    Trigger["Button anchor-name"] -->|"popovertarget"| Auto["popover auto Contextual Box"]
    Auto -->|"position-area + flip-block"| Placed["Auto-Flipped Tooltip"]
```

---

## Quick Start

```bash
git clone https://github.com/stephanocamoretti-dotcom/css-popover-toast-stack.git
cd css-popover-toast-stack
npm install
npm run dev
```

---

## Scaling Ideas for Production

1. **WebSocket Telemetry Alerts**: Wire `pushToast()` directly to `aureum-voice-ai` or `ad-spend-anomaly-guard` WebSocket events so critical ROAS or call-drop alerts appear cleanly above any open `<dialog>` modal.
2. **Swipe-to-Dismiss Gestures**: Combine CSS scroll-snap or pointer events on `.toast-popover` for mobile-native swipe dismissal.
3. **Interest Invokers (`interestfor`)**: Pair `popover="hint"` with HTML `interestfor` attributes for zero-JS hover tooltips.

---

## References

- [MDN Web Docs — Popover API Overview](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
- [MDN Web Docs — `popover` Global HTML Attribute (`manual`, `auto`, `hint`)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover)
- [MDN Web Docs — Using CSS Anchor Positioning (`position-area`, `anchor-name`)](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning/Using)
