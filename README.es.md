<p align="right">
  <a href="./README.md">🇺🇸 Read in English</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Banner de CSS Popover Toast Stack" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-TypeScript-3178C6?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/HTML-Popover_Manual-38BDF8?style=for-the-badge&logo=html5&logoColor=white" alt="Popover API" />
  <img src="https://img.shields.io/badge/CSS-Anchor_Positioning-34D399?style=for-the-badge&logo=css3&logoColor=white" alt="CSS Anchor Positioning" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="Licencia MIT" />
</p>

# css-popover-toast-stack

Kit de **notificaciones Toast apiladas en Top-Layer y Popovers anclados** en **React 19 + TypeScript** sin librerías externas. Usa **`popover="manual"`** (`showPopover()`) para apilar múltiples alertas sobre cualquier modal sin conflictos de `z-index`, **CSS Anchor Positioning** (`anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks: flip-block`) para tooltips declarativos y **`@starting-style` + `allow-discrete`** para animar entrada y salida.

---

## Por qué usar Popover Nativo + CSS Anchor Positioning

<p align="center">
  <img src="./assets/popover-anchor-architecture.svg" alt="Portales JS vs Popover Nativo y CSS Anchor Positioning" width="100%" />
</p>

---

## Flujo Top-Layer y Anclaje

```mermaid
flowchart LR
    Action["Acción de Usuario o Telemetría"] -->|"showPopover"| Manual["popover manual en Top Layer"]
    Manual -->|"@starting-style"| Stack["Toast Apilado --toast-index"]
    Trigger["Botón anchor-name"] -->|"popovertarget"| Auto["popover auto Contextual"]
    Auto -->|"position-area + flip-block"| Placed["Tooltip Auto-Reposicionado"]
```

---

## Inicio rápido

```bash
git clone https://github.com/stephanocamoretti-dotcom/css-popover-toast-stack.git
cd css-popover-toast-stack
npm install
npm run dev
```

---

## Ideas de escalado para producción

1. **Alertas de Telemetría por WebSocket**: Conecta `pushToast()` a los eventos WebSocket de `aureum-voice-ai` o `ad-spend-anomaly-guard` para mostrar alertas críticas incluso encima de cualquier `<dialog>` abierto.
2. **Descarte táctil (*Swipe-to-Dismiss*)**: Combina eventos de puntero en `.toast-popover` para deslizar y cerrar notificaciones en móvil.
3. **Interest Invokers (`interestfor`)**: Usa `popover="hint"` junto con el atributo HTML `interestfor` para tooltips al pasar el cursor sin JavaScript.

---

## Referencias

- [MDN Web Docs — Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
- [MDN Web Docs — Atributo global `popover` (`manual`, `auto`, `hint`)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover)
- [MDN Web Docs — Guía de CSS Anchor Positioning (`position-area`, `anchor-name`)](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning/Using)
