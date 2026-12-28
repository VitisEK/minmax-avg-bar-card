---
name: home-assistant-card-ux
description: Design and verify accessible native Home Assistant Lovelace card and editor UI across themes and viewports.
---

# Home Assistant card UX

1. Inspect the card and editor as native Lovelace Lit components. Check how labels, values, units, editor controls, and saved configuration reach the UI.
2. When the `home-assistant-addon-ui-ux` plugin is available, use `ha-frontend-lit`, `ha-frontend-components`, and `ha-frontend-styling` for implementation. Use `ha-frontend-user-facing-text` for localization and `ha-frontend-browser-checks` and `ha-frontend-review` for verification.
3. Reuse Home Assistant components and theme variables with appropriate fallbacks. Check keyboard focus, touch targets, contrast, long entity names, Czech and English labels, and missing or unavailable readings. Preserve configuration and existing interactions.
4. Verify the card and editor in narrow and wide layouts, light and dark themes, and relevant loading and error states. Use a Home Assistant session or fixtures as available. Report which workflows were exercised.
